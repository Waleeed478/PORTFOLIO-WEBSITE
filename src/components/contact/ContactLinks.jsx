import { Download, Link2, Mail } from 'lucide-react';
import { siGithub, siInstagram } from 'simple-icons';
import ExternalLink from '../ui/ExternalLink';
import { contact } from '../../content/site';

const BRAND = { github: siGithub, instagram: siInstagram };

function LinkIcon({ id }) {
  const brand = BRAND[id];
  if (!brand) return <Link2 aria-hidden="true" className="size-4" />;
  return (
    <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden="true" focusable="false">
      <path d={brand.path} />
    </svg>
  );
}

/** CV download, email, and social links. Off-site links go through ExternalLink only. */
export default function ContactLinks() {
  return (
    <>
      <div data-reveal className="mt-10 flex flex-wrap gap-3">
        <a href={encodeURI(contact.cv.href)} download={contact.cv.downloadName} className="btn btn-primary">
          <Download aria-hidden="true" className="size-4" strokeWidth={2.25} />
          Download CV
        </a>
        <a href={`mailto:${contact.email}`} className="btn btn-ghost">
          <Mail aria-hidden="true" className="size-4" />
          {contact.email}
        </a>
      </div>

      <ul data-reveal className="mt-6 flex flex-wrap gap-3" aria-label="Profiles">
        {contact.links.map((link) => (
          <li key={link.id}>
            {link.href ? (
              <ExternalLink href={link.href} className="btn btn-ghost min-h-11 px-4">
                <LinkIcon id={link.id} />
                {link.label}
                <span className="sr-only"> (opens in a new tab)</span>
              </ExternalLink>
            ) : (
              <span className="btn min-h-11 border border-dashed border-ember-400/50 px-4 text-ember-300">
                {link.placeholder}
              </span>
            )}
          </li>
        ))}
      </ul>
    </>
  );
}
