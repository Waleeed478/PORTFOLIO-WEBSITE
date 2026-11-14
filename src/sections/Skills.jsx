import { useCallback, useEffect, useState } from 'react';
import Section from '../components/ui/Section';
import SectionHeading from '../components/ui/SectionHeading';
import GradientBlob from '../components/ui/GradientBlob';
import SkillBadge from '../components/skills/SkillBadge';
import { skills, skillsSection, SKILL_STATUS_LABEL } from '../content/site';

export default function Skills() {
  const [activeId, setActiveId] = useState(null);

  // While a tooltip is pinned open (tap / keyboard): close on outside tap or Esc.
  // Listeners exist only while something is open, and are passive.
  useEffect(() => {
    if (!activeId) return;
    const onPointerDown = (e) => {
      if (!e.target.closest?.('[data-skill-orb]')) setActiveId(null);
    };
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActiveId(null);
    };
    document.addEventListener('pointerdown', onPointerDown, { passive: true });
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [activeId]);

  const deactivate = useCallback((id) => setActiveId((cur) => (cur === id ? null : cur)), []);
  const toggle = useCallback((id) => setActiveId((cur) => (cur === id ? null : id)), []);

  return (
    <Section id="skills" labelledBy="skills-title" className="py-section">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <GradientBlob className="-left-[20vmax] top-[15%] w-[56vmax] opacity-60" duration={38} />
      </div>

      <div className="container-page">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            id="skills-title"
            index={skillsSection.index}
            eyebrow={skillsSection.eyebrow}
            title={skillsSection.title}
            lead={skillsSection.lead}
          />

          <ul data-reveal className="flex shrink-0 gap-6 text-small text-fog-400" aria-label="Legend">
            {Object.entries(SKILL_STATUS_LABEL).map(([status, label]) => (
              <li key={status} className="flex items-center gap-2.5">
                <span aria-hidden="true" className="legend-ring" data-status={status} />
                {label}
              </li>
            ))}
          </ul>
        </div>

        <ul className="mt-16 grid grid-cols-3 justify-items-center gap-x-4 gap-y-12 sm:gap-x-8 lg:mt-24 lg:grid-cols-6">
          {skills.map((skill) => (
            <SkillBadge
              key={skill.id}
              skill={skill}
              active={activeId === skill.id}
              onActivate={() => setActiveId(skill.id)}
              onDeactivate={() => deactivate(skill.id)}
              onToggle={() => toggle(skill.id)}
            />
          ))}
        </ul>
      </div>
    </Section>
  );
}
