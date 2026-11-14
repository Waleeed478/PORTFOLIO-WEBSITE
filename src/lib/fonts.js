/**
 * Google Fonts, loaded without blocking first paint.
 *
 * index.html preloads the Google Fonts stylesheet and attaches it with
 * media="print" (= downloaded, but not render-blocking). Here we switch it to
 * media="all" as soon as it has arrived, then wait for the faces the hero uses.
 * No inline scripts/handlers, so the strict CSP stays intact.
 */
const LINK_ID = 'google-fonts';
const HERO_FACES = ['700 1em "Space Grotesk"', '500 1em "Space Grotesk"', '400 1em Inter', '600 1em Inter'];

let ready;

/** Activates the stylesheet; resolves once hero faces are loaded (or failed). */
export function loadWebFonts() {
  if (ready) return ready;
  ready = new Promise((resolve) => {
    const link = document.getElementById(LINK_ID);
    if (!link || !document.fonts) return resolve();

    const activate = () => {
      link.media = 'all';
      // Next frame: the @font-face rules are now part of document.fonts.
      requestAnimationFrame(() => {
        Promise.all(HERO_FACES.map((f) => document.fonts.load(f))).then(
          () => resolve(),
          () => resolve(),
        );
      });
    };

    if (link.sheet) activate();
    else {
      link.addEventListener('load', activate, { once: true });
      link.addEventListener('error', () => resolve(), { once: true });
    }
  });
  return ready;
}

/** Fonts ready, or `ms` elapsed — whichever comes first. Never rejects. */
export function fontsReadyOrTimeout(ms) {
  return Promise.race([loadWebFonts(), new Promise((r) => setTimeout(r, ms))]);
}
