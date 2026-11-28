const FALLBACK_MAP_QUERY = 'Olive Garden Restaurant, India';

export function buildGoogleMapsEmbedUrl(destination: string): string {
  const query = destination.trim() || FALLBACK_MAP_QUERY;
  return `https://maps.google.com/maps?q=${encodeURIComponent(query)}&t=&z=15&ie=UTF8&iwloc=&output=embed`;
}

export function buildGoogleMapsSearchUrl(destination: string): string {
  const query = destination.trim() || FALLBACK_MAP_QUERY;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

export function sanitizeExternalUrl(rawUrl: string): string | null {
  const trimmed = rawUrl.trim();
  if (!trimmed) {
    return null;
  }

  const candidate = /^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(trimmed)
    ? trimmed
    : `https://${trimmed}`;

  try {
    const parsed = new URL(candidate);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}
