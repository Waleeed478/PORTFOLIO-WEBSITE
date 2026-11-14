import { useRef } from 'react';
import { ArrowDownRight, ArrowRight } from 'lucide-react';
import { gsap, useGSAP } from '../lib/gsap';
import { enqueueReveal } from '../lib/revealQueue';
import { fontsReadyOrTimeout } from '../lib/fonts';
import { usePauseOffscreen } from '../hooks/usePauseOffscreen';
import GradientBlob from '../components/ui/GradientBlob';
import HeroPortrait from '../components/hero/HeroPortrait';
import { site } from '../content/site';

export default function Hero() {
  const ref = useRef(null);
  usePauseOffscreen(ref);

  // Load-in sequence.
  //  - The portrait (LCP element) is never faded from 0 — it only rises — so
  //    the largest paint isn't delayed by the animation.
  //  - It starts once the web fonts are in (max 800 ms), so the headline is
  //    never seen swapping typeface mid-reveal.
  //  - The glow pulse is keyed to the reveal (data-lit), not to page load.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const tl = gsap.timeline({ paused: true });
        const title = ref.current.querySelector('#hero-title');
        tl.fromTo('[data-hero="halo"]', { opacity: 0, scale: 0.85 }, { opacity: 1, scale: 1, duration: 1.6 }, 0)
          .fromTo('[data-hero="disc"]', { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, duration: 1.3 }, 0.05)
          .fromTo('[data-hero="figure"]', { y: 48 }, { y: 0, duration: 1.4, ease: 'expo.out' }, 0)
          .fromTo(
            '[data-hero="text"]',
            { opacity: 0, y: 26 },
            { opacity: 1, y: 0, duration: 0.9, stagger: 0.1 },
            0.15,
          )
          .fromTo('[data-hero="cue"]', { opacity: 0 }, { opacity: 1, duration: 0.8 }, 0.9)
          .call(() => title.setAttribute('data-lit', ''), null, 0.25);

        let cancel;
        let disposed = false;
        fontsReadyOrTimeout(800).then(() => {
          if (!disposed) cancel = enqueueReveal(tl, ref.current);
        });
        return () => {
          disposed = true;
          cancel?.();
        };
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  const { role, lead, highlight } = site.identity;
  const { primary, secondary } = site.heroCtas;

  return (
    <section ref={ref} id="top" aria-labelledby="hero-title" className="relative isolate overflow-clip">
      {/* Background: static grid + two slow-drifting blobs */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="hero-grid absolute inset-0" />
        <GradientBlob className="-right-[22vmax] -top-[12vmax] w-[72vmax]" duration={34} />
        <GradientBlob className="-bottom-[30vmax] -left-[24vmax] w-[52vmax] opacity-50" duration={42} delay={-14} />
      </div>

      <div className="container-page grid min-h-svh grid-rows-[auto_1fr] lg:grid-cols-12 lg:grid-rows-1 lg:gap-8">
        {/* Copy */}
        <div className="relative z-10 flex flex-col justify-center pt-20 sm:pt-28 lg:col-span-7 lg:py-24">
          <p data-hero="text" className="eyebrow">
            {site.eyebrow}
          </p>

          <h1 id="hero-title" data-hero="text" className="glow-text mt-6 text-display">
            <span aria-hidden="true" className="glow-text__layer motion-loop">
              {site.name}
            </span>
            {site.name}
          </h1>

          <p data-hero="text" className="mt-6 max-w-2xl text-lead text-fog-300">
            <span className="font-semibold text-fog-50">{role}</span> — {lead}{' '}
            <span className="underline-ember text-fog-50">{highlight}</span>
          </p>

          <div data-hero="text" className="mt-8 flex flex-wrap gap-3 sm:mt-10">
            <a href={primary.href} className="btn btn-primary">
              {primary.label}
              <ArrowDownRight aria-hidden="true" className="size-4" strokeWidth={2.25} />
            </a>
            <a href={secondary.href} className="btn btn-ghost">
              {secondary.label}
              <ArrowRight aria-hidden="true" className="size-4" strokeWidth={2} />
            </a>
          </div>
        </div>

        {/* Portrait over the orange disc */}
        <div className="relative mt-8 flex h-[50svh] justify-center self-end lg:col-span-5 lg:mt-0 lg:h-[92svh]">
          <div aria-hidden="true" className="absolute inset-x-0 -top-[6%] flex h-[88%] justify-center">
            <div data-hero="halo" className="hero-halo aspect-square h-full shrink-0 rounded-full" />
          </div>
          <div aria-hidden="true" className="absolute inset-x-0 top-[3%] flex h-[74%] justify-center">
            <div className="aspect-square h-full shrink-0 rounded-full border border-dashed border-ember-400/20" />
          </div>
          <div aria-hidden="true" className="absolute inset-x-0 top-[12%] flex h-[56%] justify-center">
            <div data-hero="disc" className="hero-disc aspect-square h-full shrink-0 rounded-full" />
          </div>

          <div data-hero="figure" className="relative z-10 h-full">
            <HeroPortrait alt={`Portrait of ${site.name}`} />
          </div>
        </div>
      </div>

      {/* Ground fade into the next section */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[18%] bg-linear-to-t from-ink-950 to-transparent"
      />

      {/* Scroll cue */}
      <div className="container-page pointer-events-none absolute inset-x-0 bottom-6 z-30 sm:bottom-8">
        <a
          href="#intro"
          data-hero="cue"
          className="pointer-events-auto inline-flex items-center gap-3 text-micro font-medium uppercase text-fog-500"
        >
          <span aria-hidden="true" className="relative h-10 w-px overflow-hidden bg-ink-600">
            <span className="scroll-cue__dot motion-loop absolute inset-x-0 top-0 h-3 bg-ember-400" />
          </span>
          Scroll
        </a>
      </div>
    </section>
  );
}
