import Section from '../components/ui/Section';
import SectionHeading from '../components/ui/SectionHeading';
import GradientBlob from '../components/ui/GradientBlob';
import FocusCard from '../components/focus/FocusCard';
import { focusAreas, focusSection } from '../content/site';

export default function Focus() {
  return (
    <Section id="focus" labelledBy="focus-title">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <GradientBlob className="-right-[22vmax] top-[10%] w-[54vmax] opacity-50" duration={36} delay={-8} />
      </div>

      <div className="container-page">
        <SectionHeading id="focus-title" title={focusSection.title} />

        <ul className="focus-grid mt-14">
          {focusAreas.map((area) => (
            <li key={area.id}>
              <FocusCard area={area} />
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
