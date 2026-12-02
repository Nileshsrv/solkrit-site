import { Stat } from '../components/Stat';
import { stats } from '../content/site';

export function Numbers() {
  return (
    <section aria-label="Solkrit in numbers">
      <div className="container">
        <dl className="stats">
          {stats.map((s) => (
            <Stat key={s.label} {...s} />
          ))}
        </dl>
      </div>
    </section>
  );
}
