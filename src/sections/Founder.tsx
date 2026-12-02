import { SectionHead } from '../components/SectionHead';
import { founder } from '../content/site';
import { span } from '../lib/span';

export function Founder() {
  return (
    <section id="founder" className="section" aria-labelledby="founder-title">
      <div className="container">
        <SectionHead id="founder-title" index={founder.index} label={founder.title} />
        <div className="grid">
          <figure className="founder__figure" style={span(4, 5)} data-reveal>
            <img src={founder.photo} alt={founder.photoAlt} width="760" height="950" loading="lazy" decoding="async" />
            <figcaption className="label">{founder.caption}</figcaption>
          </figure>
          <div className="founder__text" style={span(8, 7)} data-reveal>
            <p className="lead founder__bio">{founder.bio}</p>
            <ul className="founder__facts">
              {founder.facts.map((f, i) => (
                <li key={f}>
                  <span className="label" aria-hidden="true">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="mono">{f}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
