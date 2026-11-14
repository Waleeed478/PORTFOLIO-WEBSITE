import Section from '../components/ui/Section';
import { intro, site } from '../content/site';

export default function Intro() {
  return (
    <Section id="intro" labelledBy="intro-title" className="py-section">
      <div className="container-page grid gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-8">
          <p data-reveal className="eyebrow">
            <span className="text-gradient-ember">{intro.index}</span>
            <span>{intro.eyebrow}</span>
          </p>
          <h2 id="intro-title" className="sr-only">
            About {site.name}
          </h2>

          <p data-reveal className="mt-8 font-display text-h3 font-medium leading-snug text-fog-300">
            {intro.lead}
            <span className="underline-ember-wrap text-fog-50">{intro.leadHighlight}</span>
            {intro.leadEnd}
          </p>
          <p data-reveal className="mt-6 font-display text-h3 font-bold leading-snug text-fog-50">
            {intro.statement}
          </p>
        </div>

        <dl data-reveal className="self-end border-y border-ink-700 lg:col-span-4">
          {intro.facts.map((fact) => (
            <div
              key={fact.label}
              className="grid grid-cols-[6.5rem_1fr] gap-4 border-b border-ink-700 py-4 last:border-b-0"
            >
              <dt className="pt-0.5 font-display text-micro font-medium uppercase text-fog-500">{fact.label}</dt>
              <dd className="text-small text-fog-200">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  );
}
