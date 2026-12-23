import CollageCard from '../components/ui/CollageCard';
import { capstone } from '../content/site';

/** The final-year capstone, shown as a card inside Featured work (Proof.jsx). */
export default function Capstone({ className = '' }) {
  return (
    <CollageCard className={`collage-card--lit p-6 sm:p-9 ${className}`}>
      <p className="text-small text-ember-300">{capstone.label}</p>
      <h3 className="mt-3 max-w-xl text-h2">{capstone.title}</h3>
      <p className="mt-5 max-w-2xl text-lead text-fog-300">{capstone.abstract}</p>
      <ul className="mt-6 flex flex-wrap gap-2" aria-label="Stack">
        {capstone.stack.map((tool) => (
          <li key={tool} className="tag">
            {tool}
          </li>
        ))}
      </ul>
      <dl className="mt-8 grid gap-5 border-t border-ink-600 pt-5 sm:grid-cols-2">
        <div>
          <dt className="text-small text-fog-400">Role</dt>
          <dd className="mt-1 font-semibold text-fog-50">{capstone.role}</dd>
        </div>
        <div>
          <dt className="text-small text-fog-400">Status</dt>
          <dd className="mt-1 font-semibold text-fog-50">{capstone.status}</dd>
        </div>
      </dl>
    </CollageCard>
  );
}
