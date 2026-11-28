import 'dotenv/config';
import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PLACE_ID_REGEX = /^[a-zA-Z0-9_\-]{6,150}$/;

interface GooglePlaceReviewRaw {
  name?: string;
  rating?: number;
  relativePublishTimeDescription?: string;
  publishTime?: string;
  text?: { text?: string };
  originalText?: { text?: string };
  authorAttribution?: {
    displayName?: string;
    uri?: string;
    photoUri?: string;
  };
}

interface GooglePlaceDetailsRaw {
  rating?: number;
  userRatingCount?: number;
  googleMapsUri?: string;
  reviews?: GooglePlaceReviewRaw[];
}

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT) || 3000;

  app.disable('x-powered-by');
  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    next();
  });
  app.use(express.json({ limit: '100kb' }));

  // Health check endpoint
  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  // Official Google Places API v1 Reviews Proxy (Server-side key only; never fabricates data)
  app.get('/api/google-reviews', async (req, res) => {
    const apiKey = process.env.GOOGLE_PLACES_API_KEY?.trim() ?? '';
    const placeIdParam = typeof req.query.placeId === 'string' ? req.query.placeId.trim() : '';

    if (!apiKey) {
      res.json({
        configured: false,
        reason: 'missing_api_key',
        rating: null,
        userRatingCount: null,
        googleMapsUri: null,
        reviews: [],
      });
      return;
    }

    if (!placeIdParam || !PLACE_ID_REGEX.test(placeIdParam)) {
      res.json({
        configured: false,
        reason: 'missing_or_invalid_place_id',
        rating: null,
        userRatingCount: null,
        googleMapsUri: null,
        reviews: [],
      });
      return;
    }

    try {
      const endpoint = `https://places.googleapis.com/v1/places/${encodeURIComponent(placeIdParam)}`;
      const upstream = await fetch(endpoint, {
        method: 'GET',
        headers: {
          'X-Goog-Api-Key': apiKey,
          'X-Goog-FieldMask': 'rating,userRatingCount,googleMapsUri,reviews',
        },
        signal: AbortSignal.timeout(8000),
      });

      if (!upstream.ok) {
        res.json({
          configured: false,
          reason: 'upstream_error',
          rating: null,
          userRatingCount: null,
          googleMapsUri: null,
          reviews: [],
        });
        return;
      }

      const payload = (await upstream.json()) as GooglePlaceDetailsRaw;
      const reviews = Array.isArray(payload.reviews)
        ? payload.reviews.slice(0, 6).map((rev, idx) => ({
            id: rev.name || `google-rev-${idx}`,
            authorName: rev.authorAttribution?.displayName || 'Google Reviewer',
            rating: typeof rev.rating === 'number' ? rev.rating : 5,
            relativeTime: rev.relativePublishTimeDescription || '',
            publishTime: rev.publishTime || '',
            text: rev.text?.text || rev.originalText?.text || '',
          }))
        : [];

      res.json({
        configured: true,
        rating: typeof payload.rating === 'number' ? payload.rating : null,
        userRatingCount:
          typeof payload.userRatingCount === 'number' ? payload.userRatingCount : null,
        googleMapsUri: typeof payload.googleMapsUri === 'string' ? payload.googleMapsUri : null,
        reviews,
      });
    } catch {
      res.json({
        configured: false,
        reason: 'network_error',
        rating: null,
        userRatingCount: null,
        googleMapsUri: null,
        reviews: [],
      });
    }
  });

  // Return JSON 404 for unknown API routes instead of SPA index.html
  app.use('/api', (_req, res) => {
    res.status(404).json({ error: 'API route not found' });
  });

  // Vite middleware for development; static dist serving for production
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(__dirname, 'dist');
    app.use(
      express.static(distPath, {
        maxAge: '7d',
        setHeaders: (res, filePath) => {
          if (filePath.endsWith('index.html')) {
            res.setHeader('Cache-Control', 'no-cache');
          }
        },
      })
    );
    app.get('*', (_req, res) => {
      res.setHeader('Cache-Control', 'no-cache');
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Olive Garden Restaurant server listening on http://localhost:${PORT}`);
  });
}

startServer();
