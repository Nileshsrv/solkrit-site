import type { GlyphName } from '../content/site';

/* Small schematic-style glyphs for project cards. 72 x 48, stroke only. */
const paths: Record<GlyphName, string> = {
  // Three-phase half bridges feeding a motor winding.
  motor:
    'M4 8h20M4 24h20M4 40h20M24 8v32M32 4v8m0 0h-6m6 0h6M32 36v8m0-8h-6m6 0h6M38 8h10M38 40h10M48 8v32M48 24h8M60 24a6 6 0 1 0 12 0a6 6 0 1 0-12 0',
  // Rectangular NFC antenna coil.
  coil: 'M8 6h56v36H8zM14 12h44v24H14zM20 18h32v12H20zM26 24h20M8 24H2',
  // PLC block, bus, gateway, cloud arrow.
  gateway: 'M4 14h18v20H4zM22 24h12M34 14h18v20H34zM40 20h6M40 28h6M52 24h10m0 0l-4-4m4 4l-4 4M66 18v12',
  // MCU with radio waves.
  radio: 'M6 18h24v24H6zM2 24h4M2 36h4M30 24h4M30 36h4M18 18V8M42 14a10 10 0 0 1 0 16M48 10a16 16 0 0 1 0 24M54 6a22 22 0 0 1 0 32',
  // GPS crosshair.
  gps: 'M24 24a14 14 0 1 0 28 0a14 14 0 1 0-28 0M32 24a6 6 0 1 0 12 0a6 6 0 1 0-12 0M38 4v8M38 36v8M18 24h8M50 24h8M2 40h14',
  // Thermistor and a filtered waveform.
  thermal: 'M8 6v26a5 5 0 1 0 6 0V6zM11 14v20M22 30c6 0 6-18 12-18s6 24 12 24 6-12 12-12 6 6 10 6M22 40h46',
};

export function Glyph({ name }: { name: GlyphName }) {
  return (
    <svg className="work-card__glyph" viewBox="0 0 72 48" aria-hidden="true" focusable="false">
      <path d={paths[name]} fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
