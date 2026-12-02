import { ModelSelector } from '../components/ModelSelector';
import { SectionHead } from '../components/SectionHead';
import { contact, engagement } from '../content/site';

export function Services() {
  return (
    <section id="services" className="section" aria-labelledby="services-title">
      <div className="container">
        <SectionHead id="services-title" index={engagement.index} label={engagement.title} />
        <ModelSelector models={engagement.models} />
        <div className="one-off" data-reveal>
          <h3 className="h3">{engagement.oneOffTitle}</h3>
          <ul className="chip-row">
            {engagement.oneOff.map((c) => (
              <li key={c}>
                <a className="chip" href={`mailto:${contact.email}?subject=${encodeURIComponent(c)}`}>
                  {c}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
