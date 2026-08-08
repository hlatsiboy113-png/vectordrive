/**
 * api.js
 * -----
 * Production-grade data layer.
 * Primary: FIPE API (free, no auth) — Brazilian manufacturers
 * Images: Clearbit logos (free) with brand-domain mapping + fallbacks
 * Premium: CarVector API (bearer auth) — real vehicle images & specs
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

/* ===== Brand Logo Helpers ===== */

/** Normalize FIPE brand names to likely company domains for Clearbit */
const BRAND_DOMAIN_MAP = {
  'acura': 'acura.com',
  'alfa romeo': 'alfaromeo.com',
  'aston martin': 'astonmartin.com',
  'audi': 'audi.com',
  'bmw': 'bmw.com',
  'byd': 'byd.com',
  'cadillac': 'cadillac.com',
  'caoa chery': 'chery.com',
  'caoa chery/chery': 'chery.com',
  'chery': 'chery.com',
  'chevrolet': 'chevrolet.com',
  'gm - chevrolet': 'chevrolet.com',
  'chrysler': 'chrysler.com',
  'citroën': 'citroen.com',
  'citroen': 'citroen.com',
  'dodge': 'dodge.com',
  'ferrari': 'ferrari.com',
  'fiat': 'fiat.com',
  'ford': 'ford.com',
  'geely': 'geely.com',
  'great wall': 'gwm.com',
  'gwm': 'gwm.com',
  'honda': 'honda.com',
  'hyundai': 'hyundai.com',
  'isuzu': 'isuzu.com',
  'iveco': 'iveco.com',
  'jac': 'jacmotors.com',
  'jaguar': 'jaguar.com',
  'jeep': 'jeep.com',
  'kia motors': 'kia.com',
  'kia': 'kia.com',
  'lamborghini': 'lamborghini.com',
  'land rover': 'landrover.com',
  'lexus': 'lexus.com',
  'lifan': 'lifan.com',
  'lotus': 'lotuscars.com',
  'maserati': 'maserati.com',
  'mazda': 'mazda.com',
  'mclaren': 'mclaren.com',
  'mercedes-benz': 'mercedes-benz.com',
  'mercedes': 'mercedes-benz.com',
  'mg': 'mg.co.uk',
  'mini': 'mini.com',
  'mitsubishi': 'mitsubishi-motors.com',
  'nissan': 'nissan.com',
  'peugeot': 'peugeot.com',
  'porsche': 'porsche.com',
  'ram': 'ramtrucks.com',
  'renault': 'renault.com',
  'rolls-royce': 'rolls-roycemotorcars.com',
  'saab': 'saab.com',
  'seat': 'seat.com',
  'smart': 'smart.com',
  'ssangyong': 'ssangyong.com',
  'subaru': 'subaru.com',
  'suzuki': 'suzuki.com',
  'toyota': 'toyota.com',
  'volvo': 'volvo.com',
  'vw - volkswagen': 'vw.com',
  'volkswagen': 'vw.com',
  'vw': 'vw.com',
  'zeekr': 'zeekr.com',
};

/**
 * Resolve a manufacturer name to a domain suitable for logo services.
 */
function resolveBrandDomain(name) {
  if (!name) return null;
  const normalized = name
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim();

  // Exact / partial match against known brands
  if (BRAND_DOMAIN_MAP[normalized]) {
    return BRAND_DOMAIN_MAP[normalized];
  }

  // Try first significant word (e.g. "GM - Chevrolet" → already mapped,
  // "ASTON MARTIN" → "aston martin")
  for (const [key, domain] of Object.entries(BRAND_DOMAIN_MAP)) {
    if (normalized.includes(key) || key.includes(normalized)) {
      return domain;
    }
  }

  // Last-resort heuristic: strip common prefixes and append .com
  const cleaned = normalized
    .replace(/^(gm\s*-\s*|vw\s*-\s*|caoa\s+)/i, '')
    .replace(/[^a-z0-9\s]/g, '')
    .split(/\s+/)[0];

  return cleaned ? `${cleaned}.com` : null;
}

/**
 * Primary free logo source – Clearbit Logo API (no key required).
 * Returns null when we cannot derive a sensible domain.
 */
export function getBrandLogoUrl(manufacturerName, codigo) {
  const domain = resolveBrandDomain(manufacturerName);
  if (domain) {
    // Clearbit returns a square logo; size param is supported
    return `https://logo.clearbit.com/${domain}?size=256`;
  }

  // Fallback: deterministic placeholder that is still car-related-ish
  // (kept only as last resort – most FIPE brands will hit Clearbit)
  const seed = codigo || manufacturerName || 'car';
  return `https://ui-avatars.com/api/?name=${encodeURIComponent(manufacturerName || 'Car')}&background=1a1a2e&color=e94560&size=256&bold=true&format=png`;
}

/**
 * @deprecated Use getBrandLogoUrl instead. Kept for any residual imports.
 */
export function getCarImageUrl(seed, width = 400, height = 250) {
  return `https://picsum.photos/seed/${seed}/${width}/${height}`;
}

/* ===== Provider Detection ===== */
export function detectProvider(apiKey) {
  if (apiKey && apiKey.startsWith('cv_')) return 'carvector';
  return 'fipe';
}
