/**
 * Single source of truth for HTTP security headers.
 *
 * `npm run headers` (also runs automatically before `build`) writes these into
 * vercel.json. vite.config.js applies the same set to `vite preview`, so the
 * production CSP is exercised locally before anything is deployed.
 *
 * Third-party origins allowed, and why:
 *   https://fonts.googleapis.com  Google Fonts stylesheet (Space Grotesk, Inter)
 *   https://fonts.gstatic.com     Google Fonts font files
 *   https://api.web3forms.com     Contact form submission (fetch POST)
 *
 * No 'unsafe-inline' / 'unsafe-eval' anywhere. Animation libraries write styles
 * through the CSSOM (element.style), which CSP does not block.
 */

const CSP_DIRECTIVES = {
  'default-src': ["'self'"],
  'script-src': ["'self'"],
  'style-src': ["'self'", 'https://fonts.googleapis.com'],
  'font-src': ["'self'", 'https://fonts.gstatic.com'],
  'img-src': ["'self'", 'data:'],
  'media-src': ["'self'"],
  'connect-src': ["'self'", 'https://api.web3forms.com'],
  'form-action': ["'self'", 'https://api.web3forms.com'],
  'frame-src': ["'none'"],
  'frame-ancestors': ["'none'"],
  'object-src': ["'none'"],
  'base-uri': ["'self'"],
  'manifest-src': ["'self'"],
  'worker-src': ["'self'"],
};

function buildCsp({ local }) {
  const parts = Object.entries(CSP_DIRECTIVES).map(([k, v]) => `${k} ${v.join(' ')}`);
  // Upgrading requests would break plain-http localhost previews.
  if (!local) parts.push('upgrade-insecure-requests');
  return parts.join('; ');
}

/** @param {{ local?: boolean }} [opts] */
export function securityHeaders({ local = false } = {}) {
  const headers = {
    'Content-Security-Policy': buildCsp({ local }),
    'X-Frame-Options': 'DENY',
    'X-Content-Type-Options': 'nosniff',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), payment=(), usb=()',
    'Cross-Origin-Opener-Policy': 'same-origin',
    'Cross-Origin-Resource-Policy': 'same-origin',
  };
  if (!local) headers['Strict-Transport-Security'] = 'max-age=31536000';
  return headers;
}

/** Long-lived caching for Vite's content-hashed build assets. */
export const IMMUTABLE_ASSET_CACHE = 'public, max-age=31536000, immutable';
