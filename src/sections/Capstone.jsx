import Section from '../components/ui/Section';
import TiltedSplit from '../components/ui/TiltedSplit';
import CollageCard from '../components/ui/CollageCard';
import { capstone } from '../content/site';

const CardLabel = ({ children }) => (
  <p className="font-display text-micro font-medium uppercase text-ink-500">{children}</p>
);

export default function Capstone() {
  return (
    <Section id="capstone" labelledBy="capstone-title" className="py-section">
      <TiltedSplit mirror />

      <div className="container-page">
        <header className="max-w-3xl">
          <p data-reveal className="eyebrow">
            <span className="text-gradient-ember">{capstone.index}</span>
            <span>{capstone.eyebrow}</span>
          </p>
          <h2 id="capstone-title" data-reveal className="mt-5 text-h2">
            {capstone.title}
          </h2>
        </header>

        {/* Same collage language as Proof, mirrored. */}
        <div className="mt-14 grid gap-8 lg:mt-20 lg:grid-cols-12 lg:gap-0">
          <div data-reveal className="lg:col-span-7">
            <CollageCard tilt="-1deg" className="p-6 sm:p-10">
              <CardLabel>Abstract</CardLabel>
              <p className="mt-4 font-display text-h3 font-medium leading-snug text-ink-950">{capstone.abstract}</p>
            </CollageCard>
          </div>

          <div data-reveal className="relative z-10 lg:col-span-5 lg:-ml-10 lg:mt-20">
            <CollageCard tilt="1.6deg" className="p-6 sm:p-8">
              <dl className="grid gap-6">
                <div>
                  <dt>
                    <CardLabel>Role</CardLabel>
                  </dt>
                  <dd className="mt-2 text-lead font-semibold text-ink-950">{capstone.role}</dd>
                </div>
                <div>
                  <dt>
                    <CardLabel>Status</CardLabel>
                  </dt>
                  <dd className="mt-2 flex items-center gap-2.5 text-lead font-semibold text-ink-950">
                    <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-ember-500" />
                    {capstone.status}
                  </dd>
                </div>
              </dl>
            </CollageCard>
          </div>

          <div data-reveal className="lg:col-span-6 lg:col-start-2 lg:-mt-6">
            <CollageCard tilt="-0.6deg" className="p-6 sm:p-8">
              <CardLabel>Stack</CardLabel>
              <ul className="mt-4 flex flex-wrap gap-2">
                {capstone.stack.map((tool) => (
                  <li key={tool} className="tag tag--light">
                    {tool}
                  </li>
                ))}
              </ul>
            </CollageCard>
          </div>
        </div>
      </div>
    </Section>
  );
}
