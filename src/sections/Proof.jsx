import Section from '../components/ui/Section';
import SectionHeading from '../components/ui/SectionHeading';
import TiltedSplit from '../components/ui/TiltedSplit';
import DemoCard from '../components/proof/DemoCard';
import { demos, proofSection } from '../content/site';

export default function Proof() {
  const [video, workflow, diagram] = demos;

  return (
    <Section id="proof" labelledBy="proof-title" className="py-section">
      <TiltedSplit />

      <div className="container-page">
        <SectionHeading
          id="proof-title"
          index={proofSection.index}
          eyebrow={proofSection.eyebrow}
          title={proofSection.title}
          lead={proofSection.lead}
        />

        {/* Collage: portrait video left, two landscape cards layered on the right. */}
        <div className="mt-14 grid gap-10 lg:mt-20 lg:grid-cols-12 lg:gap-0">
          <div data-reveal className="mx-auto w-full max-w-sm lg:col-span-4 lg:row-span-2 lg:mx-0 lg:max-w-none lg:pr-4">
            <DemoCard demo={video} tilt="-1.5deg" />
          </div>
          <div data-reveal className="relative z-10 lg:col-span-8 lg:-ml-4 lg:pt-6">
            <DemoCard demo={workflow} tilt="1.2deg" cardSizes="(min-width: 1024px) 50vw, 92vw" />
          </div>
          <div data-reveal className="lg:col-span-7 lg:col-start-6 lg:-mt-2 lg:ml-10">
            <DemoCard demo={diagram} tilt="-0.8deg" cardSizes="(min-width: 1024px) 45vw, 92vw" />
          </div>
        </div>
      </div>
    </Section>
  );
}
