import { Bot, ScanSearch, Server, Workflow } from 'lucide-react';

const ICONS = { workflow: Workflow, search: ScanSearch, server: Server, bot: Bot };

export default function FocusCard({ area, number }) {
  const Icon = ICONS[area.icon];
  return (
    <article className="focus-card flex h-full flex-col p-6 sm:p-8">
      <div className="flex items-start justify-between">
        <span className="icon-disc grid size-12 place-items-center rounded-full">
          <Icon aria-hidden="true" className="size-5" strokeWidth={2} />
        </span>
        <span className="font-display text-micro font-medium text-fog-500">
          {String(number).padStart(2, '0')}
        </span>
      </div>
      <h3 className="mt-6 text-h3">{area.title}</h3>
      <p className="mt-3 text-fog-400">{area.description}</p>
      <ul className="mt-auto flex flex-wrap gap-2 pt-6" aria-label="Tools and topics">
        {area.tags.map((tag) => (
          <li key={tag} className="tag">
            {tag}
          </li>
        ))}
      </ul>
    </article>
  );
}
