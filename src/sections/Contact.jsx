import Section from '../components/ui/Section';
import GradientBlob from '../components/ui/GradientBlob';
import ContactLinks from '../components/contact/ContactLinks';
import ContactForm from '../components/contact/ContactForm';
import { contact } from '../content/site';

export default function Contact() {
  return (
    <Section id="contact" labelledBy="contact-title" className="py-section">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <GradientBlob className="-bottom-[20vmax] left-[10%] w-[60vmax] opacity-60" duration={40} delay={-20} />
      </div>

      <div className="container-page grid gap-14 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-6">
          <p data-reveal className="eyebrow">
            <span className="text-gradient-ember">{contact.index}</span>
            <span>{contact.eyebrow}</span>
          </p>
          {/* Static glow (no pulse) — the pulse is reserved for the hero. */}
          <h2 id="contact-title" data-reveal className="glow-text mt-5 text-h2">
            <span aria-hidden="true" className="glow-text__layer">
              {contact.title}
            </span>
            {contact.title}
          </h2>
          <p data-reveal className="mt-5 max-w-md text-lead text-fog-400">
            {contact.lead}
          </p>
          <ContactLinks />
        </div>

        <div data-reveal className="lg:col-span-6">
          <ContactForm />
        </div>
      </div>
    </Section>
  );
}
