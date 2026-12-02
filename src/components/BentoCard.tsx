import type { ReactNode } from 'react';
import { span as spanStyle } from '../lib/span';

interface Props {
  label: string;
  index: string;
  span?: number;
  spanMd?: number;
  rows?: number;
  className?: string;
  as?: 'article' | 'div' | 'li';
  /** When set, the mono label is the card's h3 and gets this id. */
  headingId?: string;
  children: ReactNode;
}

/** A bento cell: mono label top-left, mono index top-right, hard shadow on hover. */
export function BentoCard({ label, index, span, spanMd, rows, className, as: Tag = 'div', headingId, children }: Props) {
  return (
    <Tag
      className={className ? `card ${className}` : 'card'}
      style={span ? spanStyle(span, spanMd, rows) : undefined}
      aria-labelledby={headingId}
      data-reveal
    >
      <div className="card__meta">
        {headingId ? (
          <h3 id={headingId} className="label card__heading">
            {label}
          </h3>
        ) : (
          <span className="label" aria-hidden="true">
            {label}
          </span>
        )}
        <span className="card__index mono" aria-hidden="true">
          {index}
        </span>
      </div>
      {children}
    </Tag>
  );
}
