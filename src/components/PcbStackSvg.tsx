import { D, LAYER_COUNT, W, layerNames, layers, vias, type Polyline } from '../lib/pcbStack';

/* Axonometric projection, tuned to fill a 300 x 240 viewBox. */
const GAP = 26;
const OX = 115.5;
const OY = 135;
const EX = [0.9, 0.36] as const;
const EY = [-0.75, 0.42] as const;

function point(x: number, y: number, z: number): [number, number] {
  return [OX + x * EX[0] + y * EY[0], OY + x * EX[1] + y * EY[1] - z];
}

function project(x: number, y: number, z: number): string {
  const [sx, sy] = point(x, y, z);
  return `${sx.toFixed(1)} ${sy.toFixed(1)}`;
}

function toPath(lines: Polyline[], z: number): string {
  return lines.map((l) => 'M' + l.map(([x, y]) => project(x, y, z)).join('L')).join('');
}

const zOf = (i: number) => (LAYER_COUNT - 1 - i) * GAP;

const plate = (z: number) => toPath([[[0, 0], [W - 10, 0], [W, 10], [W, D], [0, D], [0, 0]]], z) + 'Z';

/** Static illustration of the PCB stack; also the fallback for the 3D hero. */
export function PcbStackSvg() {
  const order = layers.map((_, i) => i).reverse(); // draw bottom layer first
  return (
    <svg viewBox="0 0 300 240" aria-hidden="true" focusable="false" className="pcb-svg">
      <g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
        <path
          d={vias.map(([x, y]) => `M${project(x, y, zOf(0))}L${project(x, y, zOf(LAYER_COUNT - 1))}`).join('')}
          strokeWidth="0.5"
          strokeDasharray="2 3"
          opacity="0.35"
        />
        {order.map((i) => {
          const z = zOf(i);
          const features = layers[i] ?? [];
          const [lx, ly] = point(0, D, z);
          return (
            <g key={i}>
              <path d={plate(z)} fill="var(--paper)" fillOpacity="0.82" stroke="none" />
              <path d={toPath(features, z)} strokeWidth={i === 0 ? 0.7 : 0.55} opacity={i === 0 ? 0.95 : 0.6} />
              <text
                x={lx}
                y={ly + 9}
                fill="var(--muted)"
                stroke="none"
                fontFamily="var(--font-mono)"
                fontSize="6.5"
                letterSpacing="0.5"
                textAnchor="middle"
              >
                {layerNames[i]?.toUpperCase()}
              </text>
            </g>
          );
        })}
      </g>
    </svg>
  );
}
