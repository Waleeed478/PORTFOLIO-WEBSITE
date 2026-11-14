/**
 * Generates compressed web DERIVATIVES of every image and video the site uses.
 *
 * Source files are opened READ-ONLY and never modified. Images are only
 * resized + re-encoded (no crop, no colour or face edits); the video is only
 * scaled + re-encoded (and trimmed only if VIDEO.trimEndAt is set).
 *
 * Runs before `dev` and `build`. Each output is keyed to its source's CONTENT
 * hash + encode settings (optimized/.manifest.json) — not mtimes, which a fresh
 * git clone (e.g. on Vercel) resets — so unchanged media is never re-encoded
 * and any settings change re-encodes just what's affected.
 */
import { mkdir, readFile, stat, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import sharp from 'sharp';
import ffmpegPath from 'ffmpeg-static';

const run = promisify(execFile);
const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const r = (p) => path.join(root, p);

const IMG_OUT = 'src/assets/images/optimized';
const VID_OUT = 'src/assets/videos/optimized';

/* ------------------------------------------------------------------ config */

const IMAGES = [
  {
    // Hero cutout. q75 is visually identical to q82 on the face at display
    // size (checked side by side) and ~22% smaller. Lossless PNG fallback is
    // only ever fetched by browsers without WebP.
    src: 'src/assets/images/Subject.png',
    name: 'subject',
    widths: [360, 480, 720, 960, 1280],
    webp: { quality: 75, alphaQuality: 90, effort: 6, smartSubsample: true },
    fallback: { format: 'png', width: 720 },
  },
  {
    src: 'src/assets/images/RAG architecture diagram.png',
    name: 'rag-architecture',
    widths: [640, 1376],
    // Text-heavy diagram: higher quality + smart subsampling keeps labels crisp.
    webp: { quality: 86, effort: 6, smartSubsample: true },
    fallback: { format: 'jpg', width: 1376 },
  },
  {
    src: 'src/assets/images/N8N WORKFLOW.jpg',
    name: 'n8n-workflow',
    widths: [800, 1600],
    webp: { quality: 86, effort: 6, smartSubsample: true },
    fallback: { format: 'jpg', width: 1600 },
  },
];

const VIDEO = {
  src: 'src/assets/videos/promo.MP4',
  name: 'promo',
  width: 720,
  // The last ~4 s of the source is a contact card (phone number + "WhatsApp or
  // Call" pitch). Set to 24.2 to end the web copy on the Google Sheets shot
  // instead. null = full clip exactly as supplied.
  trimEndAt: null,
  posterAt: 1.0,
};

/* ----------------------------------------------------------------- helpers */

const manifestPath = r(path.join(IMG_OUT, '.manifest.json'));
let manifest = {};
try {
  manifest = JSON.parse(await readFile(manifestPath, 'utf8'));
} catch {
  /* first run */
}

const hashes = new Map();
const contentHash = async (p) => {
  if (!hashes.has(p)) hashes.set(p, createHash('sha256').update(await readFile(p)).digest('hex').slice(0, 16));
  return hashes.get(p);
};

const mtime = async (p) => {
  try {
    return (await stat(p)).mtimeMs;
  } catch {
    return 0;
  }
};

/** Runs `make` unless `outRel` exists and was built from the same source + settings. */
async function produce(outRel, srcRel, settings, make) {
  const key = JSON.stringify({ src: srcRel, hash: await contentHash(r(srcRel)), settings });
  if (manifest[outRel] === key && (await mtime(r(outRel)))) return false;
  await make(r(outRel));
  manifest[outRel] = key;
  const { size } = await stat(r(outRel));
  console.log(`[media] ${path.basename(outRel).padEnd(26)} ${(size / 1024).toFixed(1).padStart(8)} KB`);
  return true;
}

/* ------------------------------------------------------------------ images */

await mkdir(r(IMG_OUT), { recursive: true });
await mkdir(r(VID_OUT), { recursive: true });

let changed = 0;

for (const img of IMAGES) {
  if (!(await mtime(r(img.src)))) throw new Error(`[media] Missing source: ${img.src}`);
  // .rotate() only honours EXIF orientation; no other pixel edits beyond resize.
  const base = () => sharp(r(img.src)).rotate();

  for (const w of img.widths) {
    const out = `${IMG_OUT}/${img.name}-${w}.webp`;
    changed += await produce(out, img.src, { w, webp: img.webp }, (dest) =>
      base().resize({ width: w, withoutEnlargement: true }).webp(img.webp).toFile(dest),
    );
  }

  const { format, width } = img.fallback;
  const out = `${IMG_OUT}/${img.name}-${width}.${format}`;
  changed += await produce(out, img.src, { width, format }, (dest) => {
    const p = base().resize({ width, withoutEnlargement: true });
    return format === 'png'
      ? p.png({ compressionLevel: 9, adaptiveFiltering: true }).toFile(dest)
      : p.flatten({ background: '#0a0a0b' }).jpeg({ quality: 82, mozjpeg: true }).toFile(dest);
  });
}

/* ------------------------------------------------------------------- video */

if (!(await mtime(r(VIDEO.src)))) throw new Error(`[media] Missing source: ${VIDEO.src}`);
const trim = VIDEO.trimEndAt ? ['-t', String(VIDEO.trimEndAt)] : [];
const scale = `scale=${VIDEO.width}:-2:flags=lanczos,fps=30`;
const videoSettings = { width: VIDEO.width, trimEndAt: VIDEO.trimEndAt };

// H.264 MP4: hardware-decoded everywhere. faststart = playable while downloading.
// CRF 30 is as legible as 27 on the terminal text (checked) and 30% smaller;
// VP9 at equal quality came out larger for this clip, so no WebM.
changed += await produce(`${VID_OUT}/${VIDEO.name}-${VIDEO.width}.mp4`, VIDEO.src, { ...videoSettings, codec: 'h264-crf30' }, (dest) =>
  run(ffmpegPath, [
    '-y', '-loglevel', 'error', '-i', r(VIDEO.src), ...trim,
    '-vf', scale, '-c:v', 'libx264', '-preset', 'slow', '-crf', '30',
    '-profile:v', 'high', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', '-an', dest,
  ]),
);

// Poster: a single frame, JPEG (universally supported for the poster attribute).
changed += await produce(`${VID_OUT}/${VIDEO.name}-poster.jpg`, VIDEO.src, { ...videoSettings, at: VIDEO.posterAt }, async (dest) => {
  const { stdout } = await run(
    ffmpegPath,
    ['-loglevel', 'error', '-ss', String(VIDEO.posterAt), '-i', r(VIDEO.src), '-frames:v', '1', '-vf', `scale=${VIDEO.width}:-2:flags=lanczos`, '-f', 'image2pipe', '-c:v', 'png', '-'],
    { encoding: 'buffer', maxBuffer: 64 * 1024 * 1024 },
  );
  await sharp(stdout).jpeg({ quality: 80, mozjpeg: true }).toFile(dest);
});

await writeFile(manifestPath, JSON.stringify(manifest, null, 2) + '\n');
if (!changed) console.log('[media] All derivatives up to date.');
