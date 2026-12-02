import type { ReactNode } from 'react';

interface Props {
  index: string;
  label: string;
  id: string;
  title?: ReactNode;
  aside?: ReactNode;
}

/** Datasheet-style section header: "01 / Label" then the heading. */
export function SectionHead({ index, label, id, title, aside }: Props) {
  return (
    <div className="section-head" data-reveal>
      <p className="section-head__index label" aria-hidden="true">
        {index} / {label}
      </p>
      <h2 id={id} className="section-head__title h2">
        <span className="sr-only">
          {index}.{' '}
        </span>
        {title ?? label}
      </h2>
      {aside ? <div className="section-head__aside">{aside}</div> : null}
    </div>
  );
}
