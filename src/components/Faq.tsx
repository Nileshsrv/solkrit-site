interface Props {
  items: readonly { q: string; a: string }[];
}

/** Native details/summary accordion. Works without JavaScript. */
export function Faq({ items }: Props) {
  return (
    <div className="faq">
      {items.map((item, i) => (
        <details key={item.q} data-reveal>
          <summary>
            <span className="label" aria-hidden="true">
              {String(i + 1).padStart(2, '0')}
            </span>
            <span>{item.q}</span>
          </summary>
          <p className="faq__answer">{item.a}</p>
        </details>
      ))}
    </div>
  );
}
