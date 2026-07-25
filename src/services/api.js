/**
 * api.js
 * -----
 * Production-grade data layer.
 * Primary: FIPE API (free, no auth) — Brazilian manufacturers
 * Images: picsum.photos (free, no auth, CORS-friendly)
 * Premium: CarVector API (bearer auth)
 */

const FIPE_BASE = 'https://parallelum.com.br/fipe/api/v1/carros/marcas';
const CV_BASE = 'https://api.carvector.io/v1';

/**
 * Production fetch with timeout and error normalization.
 */
export async function fetchJson(url, options = {}) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 15000);

  try {
    const response = await fetch(url, {
      signal: controller.signal,
      headers: {
        'Accept': 'application/json',
        ...options.headers,
      },
      ...options,
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      const errorText = await response.text().catch(() => response.statusText);
      throw new Error(`HTTP ${response.status}: ${errorText}`);
    }

    return await response.json();
  } catch (error) {
    clearTimeout(timeoutId);
    if (error.name === 'AbortError') {
      throw new Error('Request timed out after 15s. Please try again.');
    }
    throw error;
  }
}

/* ===== FIPE API ===== */
export function getManufacturersUrl() {
  return FIPE_BASE;
}
export function getSearchUrl() {
  return FIPE_BASE;
}

/* ===== CarVector API ===== */
export function getCvSearchUrl(query) {
  const params = new URLSearchParams();
  if (query) params.append('search', query);
  return `${CV_BASE}/vehicles?${params.toString()}`;
}

export function getCvAuthHeaders(apiKey) {
  if (!apiKey || !apiKey.startsWith('cv_')) return null;
  return { 'Authorization': `Bearer ${apiKey}` };
}

/* ===== Image URL Generator ===== */
export function getCarImageUrl(seed, width = 400, height = 250) {
  // Use picsum.photos with seed for deterministic images
  // This gives us real photos that are CORS-friendly
  return `https://picsum.photos/seed/${seed}/${width}/${height}`;
}

/* ===== Provider Detection ===== */
export function detectProvider(apiKey) {
  if (apiKey && apiKey.startsWith('cv_')) return 'carvector';
  return 'fipe';
}
