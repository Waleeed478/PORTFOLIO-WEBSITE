import { useRef } from 'react';
import { ArrowDownRight, ArrowRight, ArrowUpRight } from 'lucide-react';
import { gsap, useGSAP } from '../lib/gsap';
import { fontsReadyOrTimeout } from '../lib/fonts';
import { usePauseOffscreen } from '../hooks/usePauseOffscreen';
import GradientBlob from '../components/ui/GradientBlob';
import HeroPortrait from '../components/hero/HeroPortrait';
import WorkflowField from '../components/hero/WorkflowField';
import { site } from '../content/site';

export default function Hero() {
  const ref = useRef(null);
  usePauseOffscreen(ref);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // 1. Load-in. The photo only rises (never fades), so the largest paint
        //    isn't delayed. Waits for web fonts (max 800 ms) so the name is
        //    never seen changing typeface mid-animation.
        const intro = gsap.timeline({ paused: true });
        intro
          .fromTo('[data-hero="disc"]', { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, duration: 1.3 }, 0)
          .fromTo('[data-hero="figure"]', { y: 48 }, { y: 0, duration: 1.4, ease: 'expo.out' }, 0)
          .fromTo('[data-hero="text"]', { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 0.9, stagger: 0.09 }, 0.1);

        let disposed = false;
        fontsReadyOrTimeout(800).then(() => !disposed && intro.play());

        // 2. Scroll-out. Runs on wrapper elements, so it never fights the
        //    load-in. The photo only ever moves DOWN relative to the name:
        //    it can't drift up over "Mohammed".
        gsap
          .timeline({
            defaults: { ease: 'none' },
            scrollTrigger: { trigger: ref.current, start: 'top top', end: 'bottom top', scrub: true },
          })
          .to('[data-drift="figure"]', { yPercent: 9 }, 0)
          .to('[data-drift="field"]', { yPercent: 16, opacity: 0 }, 0);

        return () => {
          disposed = true;
        };
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  const { role, lead, highlight } = site.identity;
  const { primary, secondary } = site.heroCtas;
  const { availability, heroName } = site;

  return (
    <section ref={ref} id="top" aria-labelledby="hero-title" className="relative isolate overflow-clip">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <GradientBlob className="-right-[22vmax] -top-[6vmax] w-[72vmax] opacity-60" duration={34} />
        <div data-drift="field" className="hero-field absolute inset-0">
          <WorkflowField className="size-full" />
        </div>
      </div>

      <div className="container-page">
        <div className="hero-layout">
          {/* Layer order: wordmark, then photo, then copy. "Mohammed" is laid out
              above the photo's top edge, so nothing can cover it. */}
          <h1 id="hero-title" className="hero-name">
            <span data-hero="text" className="hero-name__first">
              {heroName.first}
            </span>{' '}
            <span data-hero="text" className="hero-name__last">
              {heroName.last}
            </span>
          </h1>

          <div className="hero-stage">
            <div className="hero-figure" data-drift="figure">
              <div aria-hidden="true" data-hero="disc" className="hero-disc" />
              <div data-hero="figure" className="relative size-full">
                <HeroPortrait alt={`Portrait of ${site.name}`} />
              </div>
            </div>

            <div className="hero-copy">
              <p data-hero="text" className="font-display text-h3 font-medium text-fog-300">
                <span className="block font-bold text-fog-50">{role}</span>
                {lead} <span className="underline-ember text-fog-50">{highlight}</span>
              </p>

              <div data-hero="text" className="mt-7 flex flex-wrap gap-3">
                <a href={primary.href} className="btn btn-primary">
                  {primary.label}
                  <ArrowDownRight aria-hidden="true" className="size-4" strokeWidth={2.25} />
                </a>
                <a href={secondary.href} className="btn btn-ghost">
                  {secondary.label}
                  <ArrowRight aria-hidden="true" className="size-4" strokeWidth={2} />
                </a>
              </div>

              <div data-hero="text" className="hero-availability">
                <a href={availability.href} className="availability">
                  <span>
                    <span className="flex items-center gap-2 text-small text-ember-300">
                      <span aria-hidden="true" className="size-2 rounded-full bg-ember-400" />
                      {availability.label}
                    </span>{' '}
                    <span className="mt-1 block font-display text-body font-bold text-fog-50">{availability.value}</span>
                  </span>
                  <ArrowUpRight aria-hidden="true" className="size-5 shrink-0 text-ember-300" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
