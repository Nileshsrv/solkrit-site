import type { CSSProperties } from 'react';

/** Grid span as CSS custom properties: --span (>=1024px), --span-md (>=720px), --rows. */
export function span(lg: number, md?: number, rows?: number): CSSProperties {
  const style: Record<string, number> = { '--span': lg };
  if (md) style['--span-md'] = md;
  if (rows) style['--rows'] = rows;
  return style as CSSProperties;
}
