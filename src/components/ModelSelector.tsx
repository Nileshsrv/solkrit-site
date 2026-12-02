import { useRef, useState, type KeyboardEvent } from 'react';
import { contact, type EngagementModel } from '../content/site';
import { span } from '../lib/span';

interface Props {
  models: readonly EngagementModel[];
}

const pad = (n: number) => String(n).padStart(2, '0');

/**
 * Engagement model selector (WAI-ARIA tabs, automatic activation).
 * All panels share one grid cell, so switching never changes the height.
 */
export function ModelSelector({ models }: Props) {
  const [selected, setSelected] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const keys: Record<string, number> = {
      ArrowDown: i + 1,
      ArrowRight: i + 1,
      ArrowUp: i - 1,
      ArrowLeft: i - 1,
      Home: 0,
      End: models.length - 1,
    };
    const target = keys[e.key];
    if (target === undefined) return;
    e.preventDefault();
    const next = (target + models.length) % models.length;
    setSelected(next);
    tabs.current[next]?.focus();
  };

  return (
    <div className="grid models">
      <div
        className="models__tabs"
        role="tablist"
        aria-label="Engagement models"
        aria-orientation="vertical"
        style={span(4)}
        data-reveal
      >
        {models.map((m, i) => (
          <button
            key={m.id}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            id={`tab-${m.id}`}
            type="button"
            role="tab"
            className="model-tab"
            aria-selected={selected === i}
            aria-controls={`panel-${m.id}`}
            tabIndex={selected === i ? 0 : -1}
            onClick={() => setSelected(i)}
            onKeyDown={(e) => onKeyDown(e, i)}
          >
            <span className="model-tab__index mono">{pad(i + 1)}</span>
            <span className="model-tab__name">{m.name}</span>
            <span className="label">{m.billing}</span>
          </button>
        ))}
      </div>

      <div className="models__panels" style={span(8)} data-reveal>
        {models.map((m, i) => {
          const active = selected === i;
          return (
            <div
              key={m.id}
              id={`panel-${m.id}`}
              role="tabpanel"
              aria-labelledby={`tab-${m.id}`}
              className="model-panel glass"
              data-active={active}
              inert={!active}
              tabIndex={active ? 0 : -1}
            >
              <div className="card__meta">
                <span className="label">{m.billing}</span>
                <span className="card__index mono" aria-hidden="true">
                  {pad(i + 1)}
                </span>
              </div>
              <p className="lead model-panel__summary">{m.summary}</p>
              <dl>
                {m.groups.map((g) => (
                  <div key={g.label}>
                    <dt className="label">{g.label}</dt>
                    <dd>
                      <ul>
                        {g.items.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </dd>
                  </div>
                ))}
              </dl>
              <div className="model-panel__price">
                <div>
                  <span className="label">Pricing</span>
                  <strong>{m.pricing}</strong>
                </div>
                <a className="btn btn--primary" href={`mailto:${contact.email}?subject=${encodeURIComponent(m.name)}`}>
                  Ask about this model
                  <span className="btn__arrow" aria-hidden="true">
                    →
                  </span>
                </a>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
