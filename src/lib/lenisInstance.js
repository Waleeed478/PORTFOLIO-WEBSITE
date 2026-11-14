/**
 * Module-level handle to the active Lenis instance (null when smooth scroll is
 * off, e.g. prefers-reduced-motion). Lets modals pause page scrolling without
 * threading context through every component.
 */
let instance = null;

export const setLenis = (lenis) => {
  instance = lenis;
};

export const getLenis = () => instance;
