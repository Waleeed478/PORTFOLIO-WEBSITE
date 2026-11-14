import Section from '../components/ui/Section';
import SectionHeading from '../components/ui/SectionHeading';
import GradientBlob from '../components/ui/GradientBlob';
import FocusCard from '../components/focus/FocusCard';
import { focusAreas, focusSection } from '../content/site';

export default function Focus() {
  return (
    <Section id="focus" labelledBy="focus-title" className="py-section">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <GradientBlob className="-right-[22vmax] top-[20%] w-[54vmax] opacity-50" duration={36} delay={-8} />
      </div>

      <div className="container-page">
        <SectionHeading
          id="focus-title"
          index={focusSection.index}
          eyebrow={focusSection.eyebrow}
          title={focusSection.title}
        />

        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:mt-20 lg:gap-6">
          {focusAreas.map((area, i) => (
            <li key={area.id} data-reveal>
              <FocusCard area={area} number={i + 1} />
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
