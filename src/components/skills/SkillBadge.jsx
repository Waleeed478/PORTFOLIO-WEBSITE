import { SKILL_ICONS } from './skillIcons';

/** One circular tool icon with its name. */
export default function SkillBadge({ skill }) {
  const Icon = SKILL_ICONS[skill.id];
  return (
    <li data-reveal="scale" className="flex flex-col items-center gap-4">
      <span className="skill-orb w-20 sm:w-24 lg:w-28">
        <Icon className="size-8 sm:size-9 lg:size-10" />
      </span>
      <span className="text-small font-medium text-fog-300">{skill.name}</span>
    </li>
  );
}
