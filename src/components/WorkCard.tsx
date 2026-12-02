import type { Project } from '../content/site';
import { BentoCard } from './BentoCard';
import { Glyph } from './Glyph';

interface Props {
  project: Project;
  span: number;
  spanMd: number;
}

export function WorkCard({ project, span, spanMd }: Props) {
  const id = `work-${project.index}`;
  return (
    <BentoCard as="li" label={project.label} index={project.index} span={span} spanMd={spanMd} className="work-card">
      <article aria-labelledby={id} className="work-card__inner">
        <div className="work-card__head">
          <div>
            <h3 id={id} className="h3">
              {project.title}
            </h3>
            {project.keyNumber ? <p className="work-card__key">{project.keyNumber}</p> : null}
          </div>
          <Glyph name={project.glyph} />
        </div>
        <p className="work-card__body">{project.body}</p>
        <ul className="tag-row" aria-label="Stack">
          {project.stack.map((t) => (
            <li key={t} className="tag">
              {t}
            </li>
          ))}
        </ul>
      </article>
    </BentoCard>
  );
}
