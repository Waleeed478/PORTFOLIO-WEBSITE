import Section from '../components/ui/Section';
import SectionHeading from '../components/ui/SectionHeading';
import GradientBlob from '../components/ui/GradientBlob';
import SkillBadge from '../components/skills/SkillBadge';
import { skills, skillsSection } from '../content/site';

export default function Skills() {
  return (
    <Section id="skills" labelledBy="skills-title">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <GradientBlob className="-left-[20vmax] top-[15%] w-[56vmax] opacity-60" duration={38} />
      </div>

      <div className="container-page">
        <SectionHeading id="skills-title" title={skillsSection.title} />

        <ul className="mt-14 flex flex-wrap justify-center gap-x-8 gap-y-10 sm:justify-between">
          {skills.map((skill) => (
            <SkillBadge key={skill.id} skill={skill} />
          ))}
        </ul>
      </div>
    </Section>
  );
}
