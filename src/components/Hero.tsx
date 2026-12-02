import { useEffect, useRef, useState } from 'react';
import { contact, hero } from '../content/site';
import { whenIdle } from '../lib/idle';
import { span } from '../lib/span';
import { PcbStackSvg } from './PcbStackSvg';

/** Set to false to always use the static SVG and never load Three.js. */
export const ENABLE_3D_HERO = true;

function canUse3d(): boolean {
  if (!ENABLE_3D_HERO) return false;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
  if (!window.matchMedia('(min-width: 1024px)').matches) return false;
  try {
    const c = document.createElement('canvas');
    return Boolean(c.getContext('webgl2') ?? c.getContext('webgl'));
  } catch {
    return false;
  }
}

export function Hero() {
  const frameRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [state, setState] = useState<'static' | 'ready'>('static');

  useEffect(() => {
    if (!canUse3d()) return;
    let dispose: (() => void) | undefined;
    let cancelled = false;
    const cancelIdle = whenIdle(() => {
      void import('../lib/pcbStack3d').then(({ mountPcbStack }) => {
        const canvas = canvasRef.current;
        const frame = frameRef.current;
        if (cancelled || !canvas || !frame) return;
        try {
          dispose = mountPcbStack(canvas, frame);
          requestAnimationFrame(() => setState('ready'));
        } catch {
          /* WebGL failed at runtime: keep the static SVG. */
        }
      });
    });
    return () => {
      cancelled = true;
      cancelIdle();
      dispose?.();
    };
  }, []);

  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="container grid hero__grid">
        <div style={span(7)}>
          <p className="hero__eyebrow label">
            <span className="status-dot" aria-hidden="true" />
            Solkrit / Bengaluru, India
          </p>
          <h1 id="hero-title" className="display">
            {hero.title}
          </h1>
          <p className="hero__sub">{hero.sub}</p>
          <ul className="chip-row" aria-label="Ways to work with us">
            {hero.chips.map((c) => (
              <li key={c} className="chip">
                {c}
              </li>
            ))}
          </ul>
          <div className="hero__ctas">
            <a className="btn btn--primary" href={hero.primaryCta.href}>
              {hero.primaryCta.label}
              <span className="btn__arrow" aria-hidden="true">
                →
              </span>
            </a>
            <a className="text-link" href={`mailto:${contact.email}`}>
              {contact.email}
            </a>
          </div>
        </div>
        <figure className="hero__figure" style={span(5)}>
          <div className="hero__frame" ref={frameRef} data-3d={state}>
            <span className="hero__corner hero__corner--tl label" aria-hidden="true">
              Fig. 01
            </span>
            <span className="hero__corner hero__corner--br label" aria-hidden="true">
              6L / Exploded
            </span>
            <PcbStackSvg />
            <canvas ref={canvasRef} aria-hidden="true" />
          </div>
          <figcaption className="label">{hero.figureCaption}</figcaption>
        </figure>
      </div>
    </section>
  );
}
