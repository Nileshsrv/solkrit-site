import { BentoCard } from '../components/BentoCard';
import { ContactBrief } from '../components/ContactBrief';
import { contact, contactSection } from '../content/site';
import { span } from '../lib/span';

export function Contact() {
  return (
    <section id="contact" className="section" aria-labelledby="contact-title">
      <div className="container">
        <div className="section-head" data-reveal>
          <p className="section-head__index label">{contactSection.index} / Contact</p>
        </div>
        <h2 id="contact-title" className="contact__title" data-reveal>
          {contactSection.title}
        </h2>
        <div className="grid">
          <BentoCard label="Project brief" index="09.1" span={7}>
            <p className="muted">{contactSection.intro}</p>
            <ContactBrief />
          </BentoCard>
          <div className="contact__direct" style={span(5)} data-reveal>
            <h3 className="label">{contactSection.directLabel}</h3>
            <ul>
              <li>
                <span className="label">Email</span>
                <a href={`mailto:${contact.email}`}>{contact.email}</a>
              </li>
              <li>
                <span className="label">Phone</span>
                <a href={contact.phoneHref}>{contact.phoneDisplay}</a>
              </li>
              <li>
                <span className="label">Location</span>
                <p>{contact.location}</p>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
