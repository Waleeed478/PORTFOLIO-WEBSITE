/**
 * Writes the security headers from security-headers.js into vercel.json so the
 * deploy config can never drift from the source of truth. Existing non-header
 * keys in vercel.json are preserved.
 */
import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { securityHeaders, IMMUTABLE_ASSET_CACHE } from '../security-headers.js';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const vercelPath = path.join(root, 'vercel.json');

let vercel = {};
try {
  vercel = JSON.parse(await readFile(vercelPath, 'utf8'));
} catch {
  /* first run */
}

vercel.$schema = 'https://openapi.vercel.sh/vercel.json';
vercel.headers = [
  {
    source: '/(.*)',
    headers: Object.entries(securityHeaders({ local: false })).map(([key, value]) => ({ key, value })),
  },
  {
    // Vite's content-hashed build output — safe to cache forever.
    source: '/assets/(.*)',
    headers: [{ key: 'Cache-Control', value: IMMUTABLE_ASSET_CACHE }],
  },
];

await writeFile(vercelPath, JSON.stringify(vercel, null, 2) + '\n');
console.log('[headers] vercel.json updated');
