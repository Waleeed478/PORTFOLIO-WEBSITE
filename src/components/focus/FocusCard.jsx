import { Bot, ScanSearch, Server, Workflow } from 'lucide-react';

const ICONS = { workflow: Workflow, search: ScanSearch, server: Server, bot: Bot };

export default function FocusCard({ area }) {
  const Icon = ICONS[area.icon];
  return (
    <article className="focus-card h-full">
      <div data-reveal className="flex h-full flex-col p-6 sm:p-9">
        <Icon aria-hidden="true" className="size-8 text-ember-400" strokeWidth={1.5} />
        <h3 className="mt-6 text-h3">{area.title}</h3>
        <p className="mt-3 max-w-md text-fog-400">{area.description}</p>
        <ul className="mt-auto flex flex-wrap gap-2 pt-7" aria-label="Tools and topics">
          {area.tags.map((tag) => (
            <li key={tag} className="tag">
              {tag}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
