import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildGoogleMapsEmbedUrl,
  buildGoogleMapsSearchUrl,
  sanitizeExternalUrl,
} from './location';

test('buildGoogleMapsEmbedUrl encodes custom destinations cleanly', () => {
  const url = buildGoogleMapsEmbedUrl('Olive Garden Restaurant, Park Street, Kolkata');
  assert.ok(url.includes('output=embed'));
  assert.ok(url.includes(encodeURIComponent('Olive Garden Restaurant, Park Street, Kolkata')));
});

test('buildGoogleMapsSearchUrl falls back when destination is blank', () => {
  const url = buildGoogleMapsSearchUrl('   ');
  assert.ok(url.includes(encodeURIComponent('Olive Garden Restaurant, India')));
});

test('sanitizeExternalUrl normalizes valid domains and rejects unsafe protocols', () => {
  assert.equal(sanitizeExternalUrl('instagram.com/olivegarden'), 'https://instagram.com/olivegarden');
  assert.equal(sanitizeExternalUrl('https://wa.me/917872216829'), 'https://wa.me/917872216829');
  assert.equal(sanitizeExternalUrl('javascript:alert(1)'), null);
  assert.equal(sanitizeExternalUrl(''), null);
});
