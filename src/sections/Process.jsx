import { Route, Search, Send, Workflow } from 'lucide-react';
import Section from '../components/ui/Section';
import SectionHeading from '../components/ui/SectionHeading';
import { processSection, processSteps } from '../content/site';

const ICONS = { search: Search, route: Route, workflow: Workflow, send: Send };

/** Four real, ordered steps, joined by a wire like nodes on a workflow canvas. */
export default function Process() {
  return (
    <Section id="process" labelledBy="process-title">
      <div className="container-page">
        <SectionHeading id="process-title" title={processSection.title} />

        <ol className="process mt-14">
          {processSteps.map((step, i) => {
            const Icon = ICONS[step.icon];
            return (
              <li key={step.id} data-reveal className="process__step">
                <span className="process__node">
                  <Icon aria-hidden="true" className="size-6" strokeWidth={1.5} />
                </span>
                <div>
                  <h3 className="text-h3">
                    <span aria-hidden="true" className="mr-2 text-ember-400">
                      {i + 1}
                    </span>
                    {step.title}
                  </h3>
                  <p className="mt-2 max-w-xs text-fog-400">{step.description}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </Section>
  );
}
