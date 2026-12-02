/**
 * Geometry for the hero PCB stack, shared by the static SVG and the 3D view.
 * Board units: x in [0, W], y in [0, D]. Every feature is a polyline.
 */
export type Pt = readonly [number, number];
export type Polyline = readonly Pt[];

export const W = 160;
export const D = 100;
export const LAYER_COUNT = 6;

const rect = (x: number, y: number, w: number, h: number): Polyline => [
  [x, y],
  [x + w, y],
  [x + w, y + h],
  [x, y + h],
  [x, y],
];

const circle = (cx: number, cy: number, r: number, n = 12): Polyline =>
  Array.from({ length: n + 1 }, (_, i) => {
    const a = (i / n) * Math.PI * 2;
    return [cx + Math.cos(a) * r, cy + Math.sin(a) * r] as const;
  });

/** Board outline with chamfered corner, plus mounting holes. */
const outline: Polyline[] = [
  [
    [0, 0],
    [W - 10, 0],
    [W, 10],
    [W, D],
    [0, D],
    [0, 0],
  ],
  circle(6, 6, 2.5),
  circle(W - 8, D - 6, 2.5),
  circle(6, D - 6, 2.5),
];

/** Through vias, shared by every layer. */
export const vias: Pt[] = [
  [44, 30],
  [44, 70],
  [100, 22],
  [116, 50],
  [100, 78],
  [140, 32],
  [140, 68],
];

const viaRings = vias.map(([x, y]) => circle(x, y, 1.6, 8));

/* L1 top copper: an MCU footprint with pin rows, passives, a connector, traces. */
const mcu = rect(62, 36, 28, 28);
const pins: Polyline[] = [];
for (let i = 0; i < 6; i++) {
  const t = 40 + i * 4; // position along the side
  pins.push([[t + 26, 36], [t + 26, 33]]); // top edge
  pins.push([[t + 26, 64], [t + 26, 67]]); // bottom edge
  pins.push([[62, t], [59, t]]); // left edge
  pins.push([[90, t], [93, t]]); // right edge
}
const connector: Polyline[] = [rect(10, 34, 10, 32), ...[38, 46, 54, 62].map((y) => rect(12, y - 1.5, 6, 3))];
const passives: Polyline[] = [rect(108, 14, 8, 4), rect(124, 14, 8, 4), rect(108, 82, 8, 4), rect(30, 14, 4, 8)];

const top: Polyline[] = [
  mcu,
  ...pins,
  ...connector,
  ...passives,
  [
    [18, 38],
    [36, 38],
    [44, 30],
    [59, 40],
  ],
  [
    [18, 46],
    [50, 46],
    [54, 48],
    [59, 48],
  ],
  [
    [18, 62],
    [36, 62],
    [44, 70],
    [59, 60],
  ],
  [
    [93, 44],
    [104, 44],
    [116, 50],
  ],
  [
    [93, 56],
    [104, 56],
    [112, 64],
    [128, 64],
    [140, 68],
  ],
  [
    [80, 33],
    [80, 26],
    [96, 26],
    [100, 22],
  ],
];

/* L2 ground plane: inset pour with clearances. */
const ground: Polyline[] = [rect(4, 4, W - 18, D - 8), circle(116, 50, 4, 10), circle(44, 30, 4, 10)];

/* L3 inner signal: 45-degree routing. */
const signal1: Polyline[] = [
  [
    [44, 30],
    [64, 30],
    [76, 18],
    [100, 18],
    [100, 22],
  ],
  [
    [44, 70],
    [70, 70],
    [82, 82],
    [100, 82],
    [100, 78],
  ],
  [
    [116, 50],
    [128, 38],
    [136, 38],
    [140, 32],
  ],
  [
    [20, 50],
    [34, 50],
    [40, 56],
    [70, 56],
  ],
];

/* L4 power: split plane. */
const power: Polyline[] = [
  [
    [4, 4],
    [76, 4],
    [76, 50],
    [96, 50],
    [96, 96],
    [4, 96],
    [4, 4],
  ],
  [
    [80, 4],
    [W - 14, 4],
    [W - 4, 14],
    [W - 4, 96],
    [100, 96],
    [100, 46],
    [80, 46],
    [80, 4],
  ],
];

/* L5 inner signal. */
const signal2: Polyline[] = [
  [
    [140, 68],
    [128, 80],
    [112, 80],
    [100, 78],
  ],
  [
    [44, 30],
    [30, 30],
    [24, 24],
    [24, 12],
  ],
  [
    [100, 22],
    [116, 22],
    [128, 34],
    [140, 32],
  ],
];

/* L6 bottom copper: a few pads and a trace. */
const bottom: Polyline[] = [
  rect(120, 70, 18, 12),
  rect(26, 76, 10, 10),
  [
    [36, 81],
    [60, 81],
    [70, 71],
    [100, 71],
    [100, 78],
  ],
];

const layerFeatures: Polyline[][] = [top, ground, signal1, power, signal2, bottom];

export const layers: Polyline[][] = layerFeatures.map((features) => [...outline, ...viaRings, ...features]);

export const layerNames = ['L1 Top', 'L2 GND', 'L3 Sig', 'L4 PWR', 'L5 Sig', 'L6 Bot'];
