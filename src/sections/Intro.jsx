import Section from '../components/ui/Section';
import SectionHeading from '../components/ui/SectionHeading';
import { intro } from '../content/site';

export default function Intro() {
  return (
    <Section id="about" labelledBy="about-title">
      <div className="container-page">
        <SectionHeading id="about-title" title={intro.title} />

        <div className="mt-10 grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <p data-reveal className="font-display text-h3 font-medium leading-snug text-fog-300">
              {intro.lead}
              <span className="underline-ember-wrap text-fog-50">{intro.leadHighlight}</span>
              {intro.leadEnd}
            </p>
            <p data-reveal className="mt-6 font-display text-h3 font-bold leading-snug text-fog-50">
              {intro.statement}
            </p>
          </div>

          <dl data-reveal className="self-start border-y border-ink-700 lg:col-span-5">
            {intro.facts.map((fact) => (
              <div
                key={fact.label}
                className="grid grid-cols-[6.5rem_1fr] gap-4 border-b border-ink-700 py-4 last:border-b-0"
              >
                <dt className="text-small text-ember-300">{fact.label}</dt>
                <dd className="text-small text-fog-200">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </Section>
  );
}
