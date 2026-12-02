import { BentoCard } from '../components/BentoCard';
import { SectionHead } from '../components/SectionHead';
import { WorkCard } from '../components/WorkCard';
import { work } from '../content/site';

/* Bento spans per project, in order: [>=1024px, >=720px]. */
const spans: [number, number][] = [
  [7, 12],
  [5, 6],
  [4, 6],
  [4, 6],
  [4, 6],
  [7, 6],
];

export function Work() {
  return (
    <section id="work" className="section" aria-labelledby="work-title">
      <div className="container">
        <SectionHead
          id="work-title"
          index={work.index}
          label={work.title}
          aside={<p className="label">{work.note}</p>}
        />
        <ul className="grid">
          {work.projects.map((p, i) => {
            const [lg, md] = spans[i] ?? [6, 12];
            return <WorkCard key={p.index} project={p} span={lg} spanMd={md} />;
          })}
          <BentoCard as="li" label={work.alsoTitle} index="+" span={5} spanMd={12} className="work__also">
            <ul>
              {work.also.map((item, i) => (
                <li key={item}>
                  <span aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                  {item}
                </li>
              ))}
            </ul>
          </BentoCard>
        </ul>
      </div>
    </section>
  );
}
