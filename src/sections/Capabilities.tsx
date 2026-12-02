import { BentoCard } from '../components/BentoCard';
import { SectionHead } from '../components/SectionHead';
import { capabilities, type Capability } from '../content/site';

/* Bento layout per card size: [span >=1024px, span >=720px, rows]. */
const layout: Record<Capability['size'], [number, number, number?]> = {
  large: [7, 12, 2],
  medium: [5, 6],
  wide: [12, 12],
};

export function Capabilities() {
  return (
    <section id="capabilities" className="section" aria-labelledby="capabilities-title">
      <div className="container">
        <SectionHead id="capabilities-title" index={capabilities.index} label={capabilities.title} />
        <ul className="grid">
          {capabilities.items.map((c, i) => {
            const [lg, md, rows] = layout[c.size];
            return (
              <BentoCard
                key={c.id}
                as="li"
                label={c.label}
                index={`03.${i + 1}`}
                span={lg}
                spanMd={md}
                {...(rows ? { rows } : {})}
                headingId={`cap-${c.id}`}
                className={`cap cap--${c.size}`}
              >
                <dl className="cap__rows">
                  {c.rows.map((r) => (
                    <div key={r.label} className="cap__row">
                      <dt className="label">{r.label}</dt>
                      <dd>
                        <ul className="tag-row">
                          {r.tags.map((t) => (
                            <li key={t} className="tag">
                              {t}
                            </li>
                          ))}
                        </ul>
                      </dd>
                    </div>
                  ))}
                </dl>
              </BentoCard>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
