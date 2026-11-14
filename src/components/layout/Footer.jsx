import { ArrowUp } from 'lucide-react';
import { site } from '../../content/site';

export default function Footer() {
  return (
    <footer className="container-page flex flex-col gap-4 border-t border-ink-700 py-8 sm:flex-row sm:items-center sm:justify-between">
      <p className="text-small text-fog-500">
        © {new Date().getFullYear()} {site.name}
      </p>
      <a href="#top" className="inline-flex items-center gap-2 text-small text-fog-400">
        Back to top
        <ArrowUp aria-hidden="true" className="size-4" />
      </a>
    </footer>
  );
}
