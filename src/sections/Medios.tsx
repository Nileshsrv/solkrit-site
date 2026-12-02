import { SectionHead } from '../components/SectionHead';
import { medios } from '../content/site';
import { span } from '../lib/span';

export function Medios() {
  return (
    <section id="medios" className="section" aria-labelledby="medios-title">
      <div className="container">
        <SectionHead
          id="medios-title"
          index={medios.index}
          label={medios.title}
          aside={
            <p className="medios__status label">
              <span className="status-dot" aria-hidden="true" />
              {medios.status}
            </p>
          }
        />
        <div className="medios__panel glass" data-reveal>
          <div className="grid">
            <div className="medios__main" style={span(7)}>
              <p className="lead">{medios.lead}</p>
              <ul className="chip-row" aria-label="Features">
                {medios.chips.map((c) => (
                  <li key={c} className="chip">
                    {c}
                  </li>
                ))}
              </ul>
            </div>
            <div className="medios__plans" style={span(5)}>
              <div className="card__meta">
                <span className="label">{medios.plansLabel}</span>
                <span className="card__index mono" aria-hidden="true">
                  07.1
                </span>
              </div>
              <p className="medios__range">{medios.plansRange}</p>
              <ul className="chip-row" aria-label="Plans">
                {medios.tiers.map((t) => (
                  <li key={t} className="chip">
                    {t}
                  </li>
                ))}
              </ul>
              <p className="mono">{medios.trial}</p>
              <a className="btn btn--primary" href={medios.cta.href}>
                {medios.cta.label}
                <span className="btn__arrow" aria-hidden="true">
                  →
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
