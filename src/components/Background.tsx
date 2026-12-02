/** Fixed atmosphere: accent glows, dot grid, faint noise and the 12-column grid. */
export function Background() {
  return (
    <div className="bg" aria-hidden="true">
      <div className="bg__dots" />
      <div className="bg__noise" />
      <div className="bg__columns">
        <div className="container">
          <div className="grid">
            {Array.from({ length: 12 }, (_, i) => (
              <span key={i} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
