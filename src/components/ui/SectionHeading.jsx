/** Display heading with the ember dash, plus an optional lead line. */
export default function SectionHeading({ id, title, lead, className = '' }) {
  return (
    <header className={`max-w-3xl ${className}`}>
      <h2 id={id} data-reveal className="section-title text-h2">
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
