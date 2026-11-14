/** Numbered eyebrow + display heading + optional lead. Each part reveals in turn. */
export default function SectionHeading({ id, index, eyebrow, title, lead, className = '' }) {
  return (
    <header className={`max-w-3xl ${className}`}>
      <p data-reveal className="eyebrow">
        <span className="text-gradient-ember">{index}</span>
        <span>{eyebrow}</span>
      </p>
      <h2 id={id} data-reveal className="mt-5 text-h2">
        {title}
      </h2>
      {lead && (
        <p data-reveal className="mt-5 max-w-xl text-lead text-fog-400">
          {lead}
        </p>
      )}
    </header>
  );
}
