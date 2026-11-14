import { useRef } from 'react';
import { AnimatePresence, m } from 'framer-motion';
import { SKILL_ICONS } from './skillIcons';
import { SKILL_STATUS_LABEL } from '../../content/site';

/**
 * One circular skill icon with a status tooltip.
 *
 * Interaction model:
 *  - Mouse: hover shows, leave hides.
 *  - Touch / pen: tap toggles (no sticky-hover glitches).
 *  - Keyboard: focus shows, Enter/Space toggles, Escape / blur hides.
 *  - Screen readers always get the status via aria-describedby; the visual
 *    tooltip is decorative (aria-hidden) so nothing is announced twice.
 *
 * GSAP reveals the <li>; Framer Motion animates only the tooltip; CSS handles
 * the orb lift — three different elements, so animations never fight.
 */
export default function SkillBadge({ skill, active, onActivate, onDeactivate, onToggle }) {
  const pointerType = useRef('mouse');
  const Icon = SKILL_ICONS[skill.id];
  const statusLabel = SKILL_STATUS_LABEL[skill.status];
  const statusId = `skill-${skill.id}-status`;

  return (
    <li data-reveal="scale" className="flex flex-col items-center gap-4">
      {/* Fixed orb size — must not depend on the label's width. */}
      <div className="relative w-20 sm:w-24 lg:w-28">
        <span className="pointer-events-none absolute bottom-full left-1/2 z-10 mb-3 -translate-x-1/2">
          <AnimatePresence>
            {active && (
              <m.span
                key="tip"
                aria-hidden="true"
                initial={{ opacity: 0, y: 6, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 4, scale: 0.98 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="relative flex items-center gap-2 whitespace-nowrap rounded-full border border-ink-600 bg-ink-800 px-3 py-1.5 text-micro font-medium uppercase text-fog-50"
              >
                <span aria-hidden="true" className="legend-ring" data-status={skill.status} />
                {statusLabel}
                <span
                  aria-hidden="true"
                  className="absolute left-1/2 top-full -mt-1 size-2 -translate-x-1/2 rotate-45 border-b border-r border-ink-600 bg-ink-800"
                />
              </m.span>
            )}
          </AnimatePresence>
        </span>

        <button
          type="button"
          data-skill-orb
          data-status={skill.status}
          data-active={active ? 'true' : 'false'}
          aria-label={skill.name}
          aria-describedby={statusId}
          className="skill-orb w-full"
          onPointerDown={(e) => {
            pointerType.current = e.pointerType;
          }}
          onPointerEnter={(e) => e.pointerType === 'mouse' && onActivate()}
          onPointerLeave={(e) => e.pointerType === 'mouse' && onDeactivate()}
          onFocus={(e) => e.currentTarget.matches(':focus-visible') && onActivate()}
          onBlur={onDeactivate}
          onClick={(e) => {
            // e.detail === 0 → keyboard-initiated click. Mouse is handled by hover.
            if (e.detail === 0 || pointerType.current !== 'mouse') onToggle();
          }}
        >
          <Icon className="size-8 sm:size-9 lg:size-10" />
        </button>
        <span id={statusId} className="sr-only">
          {statusLabel}
        </span>
      </div>

      <span className="text-small font-medium text-fog-300">{skill.name}</span>
    </li>
  );
}
