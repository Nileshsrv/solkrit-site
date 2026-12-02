interface Props {
  steps: readonly { name: string; body: string }[];
}

/** Numbered process timeline: horizontal from 1024px, vertical below. */
export function Timeline({ steps }: Props) {
  return (
    <ol className="timeline">
      {steps.map((s, i) => (
        <li key={s.name} className="timeline__step" data-reveal>
          <span className="timeline__node" aria-hidden="true">
            {String(i + 1).padStart(2, '0')}
          </span>
          <div className="timeline__text">
            <h3 className="h3">{s.name}</h3>
            <p>{s.body}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
