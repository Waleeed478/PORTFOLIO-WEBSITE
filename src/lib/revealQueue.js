/**
 * Reveal queue — guarantees scroll reveals never stack or fight each other.
 *
 * Rules:
 *  1. Only one reveal timeline plays at a time. A newly-triggered section waits
 *     for the current one to FINISH (never skipped, never reversed).
 *  2. While something is waiting, the playing reveal runs faster (HURRY) so the
 *     wait stays short — it still completes every frame, so there's no pop.
 *  3. A reveal whose section is no longer on screen when its turn comes (fast
 *     scroll / anchor jump) is completed instantly. Nobody can see it, so there's
 *     no visible jump, and on-screen content isn't held back behind it.
 */
import { ScrollTrigger } from './gsap';

const HURRY = 2.4;

/** @type {{ tl: gsap.core.Timeline, el: Element }[]} */
const queue = [];
/** @type {{ tl: gsap.core.Timeline, el: Element } | null} */
let active = null;

const onScreen = (el) => el.isConnected && ScrollTrigger.isInViewport(el, 0.02);

function playNext() {
  active = null;
  while (queue.length) {
    const item = queue.shift();
    if (item.tl.progress() === 1) continue;
    if (!onScreen(item.el)) {
      item.tl.progress(1);
      continue;
    }
    active = item;
    item.tl.timeScale(queue.length ? HURRY : 1);
    item.tl.eventCallback('onComplete', playNext);
    item.tl.play();
    return;
  }
}

/**
 * @param {gsap.core.Timeline} tl  a *paused* timeline
 * @param {Element} el             the section it belongs to (for visibility checks)
 * @returns {() => void}           cancel (call on unmount)
 */
export function enqueueReveal(tl, el) {
  const item = { tl, el };
  queue.push(item);

  if (!active) {
    playNext();
  } else if (!onScreen(active.el)) {
    // The playing reveal was scrolled away: finish it invisibly and move on.
    active.tl.eventCallback('onComplete', null);
    active.tl.progress(1);
    playNext();
  } else {
    active.tl.timeScale(HURRY);
  }

  return () => {
    const i = queue.indexOf(item);
    if (i !== -1) queue.splice(i, 1);
    if (active === item) {
      item.tl.eventCallback('onComplete', null);
      playNext();
    }
  };
}
