import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { ScrollTrigger, useGSAP } from '../../lib/gsap';
import { site } from '../../content/site';

/** Fixed site navigation. Links on desktop, a disclosure menu on phones. */
export default function Header() {
  const ref = useRef(null);
  const toggleRef = useRef(null);
  const [open, setOpen] = useState(false);

  // Solid background once the page has moved. toggleClass writes to the DOM
  // directly, so scrolling never causes a React render.
  useGSAP(() => {
    ScrollTrigger.create({ start: 24, end: 1e6, toggleClass: { targets: ref.current, className: 'is-scrolled' } });
  }, []);

  // While the menu is open: Esc closes it (and returns focus), as does a tap outside.
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key !== 'Escape') return;
      setOpen(false);
      toggleRef.current?.focus();
    };
    const onPointerDown = (e) => !ref.current.contains(e.target) && setOpen(false);
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDown, { passive: true });
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDown);
    };
  }, [open]);

  return (
    <header ref={ref} className="site-header" data-open={open}>
      <a href="#main" className="skip-link btn btn-primary">
        Skip to content
      </a>
      <div className="container-page flex h-16 items-center justify-between lg:h-20">
        <a href="#top" className="site-header__name inline-flex min-h-11 items-center font-display text-body font-bold text-fog-50">
          {site.name}
        </a>

        <button
          ref={toggleRef}
          type="button"
          className="-mr-2.5 grid size-11 place-items-center rounded-full text-fog-50 md:hidden"
          aria-expanded={open}
          aria-controls="site-nav"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X aria-hidden="true" className="size-6" /> : <Menu aria-hidden="true" className="size-6" />}
        </button>

        <nav id="site-nav" aria-label="Main" className="site-nav">
          <ul>
            {site.nav.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="site-nav__link" onClick={() => setOpen(false)}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
