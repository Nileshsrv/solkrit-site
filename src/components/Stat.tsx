interface Props {
  prefix: string;
  value: number;
  decimals: number;
  suffix: string;
  label: string;
  note: string;
}

/** A mono stat. The visible number counts up; screen readers get the final text. */
export function Stat({ prefix, value, decimals, suffix, label, note }: Props) {
  const final = `${prefix}${value.toFixed(decimals)}${suffix}`;
  return (
    <div className="stat" data-reveal>
      <dt className="stat__label label">{label}</dt>
      <dd className="stat__value" style={{ minWidth: `${final.length}ch` }}>
        <span className="sr-only">{final}</span>
        <span aria-hidden="true">
          {prefix}
          <span data-count={value} data-decimals={decimals}>
            {value.toFixed(decimals)}
          </span>
          {suffix}
        </span>
      </dd>
      {note ? <dd className="stat__note">{note}</dd> : null}
    </div>
  );
}
