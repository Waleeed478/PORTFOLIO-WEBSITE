import Section from '../components/ui/Section';
import SectionHeading from '../components/ui/SectionHeading';
import GradientBlob from '../components/ui/GradientBlob';
import DemoCard from '../components/proof/DemoCard';
import Capstone from './Capstone';
import { demos, otherProjects, proofSection } from '../content/site';

export default function Proof() {
  const [video, workflow, diagram] = demos;

  return (
    <Section id="work" labelledBy="work-title">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <GradientBlob className="-right-[24vmax] top-[25%] w-[58vmax] opacity-45" duration={40} delay={-12} />
      </div>

      <div className="container-page">
        <SectionHeading id="work-title" title={proofSection.title} lead={proofSection.lead} />

        <div className="mt-14 grid gap-5 lg:grid-cols-12 lg:gap-6">
          <div data-reveal className="lg:col-span-5 lg:row-span-2">
            <DemoCard demo={video} className="collage-card--tall" />
          </div>
          <div data-reveal className="lg:col-span-7">
            <DemoCard demo={workflow} cardSizes="(min-width: 1024px) 50vw, 92vw" />
          </div>
          <div data-reveal className="lg:col-span-7">
            <DemoCard demo={diagram} cardSizes="(min-width: 1024px) 50vw, 92vw" />
          </div>
          <div data-reveal className="lg:col-span-8">
            <Capstone className="h-full" />
          </div>
          {otherProjects.map((project) => (
            <article key={project.id} data-reveal className="text-card lg:col-span-4">
              <p className="text-small text-ember-300">{project.label}</p>
              <h3 className="mt-3 text-h3">{project.title}</h3>
              <p className="mt-3 text-fog-400">{project.description}</p>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-fog-300 marker:text-ember-400">
                {project.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
              <p className="mt-5 border-t border-ink-600 pt-4 text-small text-fog-400">{project.credit}</p>
            </article>
          ))}
        </div>
      </div>
    </Section>
  );
}
