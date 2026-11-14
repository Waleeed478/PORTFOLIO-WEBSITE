/**
 * Registers GSAP plugins exactly once. Import gsap/ScrollTrigger/useGSAP from
 * here (never from 'gsap' directly) so registration can't be forgotten.
 */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

gsap.defaults({ ease: 'power3.out', duration: 0.8 });

ScrollTrigger.config({
  // Don't recalculate (and visibly jump) when the mobile URL bar shows/hides.
  ignoreMobileResize: true,
});

export { gsap, ScrollTrigger, useGSAP };
