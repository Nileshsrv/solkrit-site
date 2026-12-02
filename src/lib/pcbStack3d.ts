/**
 * The single Three.js moment: a slowly rotating, exploded wireframe PCB stack.
 * Loaded lazily by the hero, only when WebGL, width and motion settings allow.
 */
import {
  BufferGeometry,
  Color,
  DoubleSide,
  Float32BufferAttribute,
  Group,
  LineBasicMaterial,
  LineDashedMaterial,
  LineSegments,
  Mesh,
  MeshBasicMaterial,
  PerspectiveCamera,
  PlaneGeometry,
  Scene,
  WebGLRenderer,
} from 'three';
import { D, LAYER_COUNT, W, layers, vias } from './pcbStack';

const BASE_GAP = 18;
const EXTRA_GAP = 14;

function segmentsFor(index: number): BufferGeometry {
  const pos: number[] = [];
  for (const line of layers[index] ?? []) {
    for (let i = 0; i < line.length - 1; i++) {
      const a = line[i];
      const b = line[i + 1];
      if (!a || !b) continue;
      pos.push(a[0] - W / 2, 0, a[1] - D / 2, b[0] - W / 2, 0, b[1] - D / 2);
    }
  }
  const g = new BufferGeometry();
  g.setAttribute('position', new Float32BufferAttribute(pos, 3));
  return g;
}

export function mountPcbStack(canvas: HTMLCanvasElement, frame: HTMLElement): () => void {
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'low-power' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  const scene = new Scene();
  const camera = new PerspectiveCamera(30, 1, 1, 2000);
  camera.position.set(215, 235, 330);
  camera.lookAt(0, -6, 0);

  const ink = new Color();
  const paper = new Color();
  const lineMat = new LineBasicMaterial({ transparent: true, opacity: 0.75 });
  const topMat = new LineBasicMaterial({ transparent: true, opacity: 1 });
  const viaMat = new LineDashedMaterial({ transparent: true, opacity: 0.3, dashSize: 2, gapSize: 3 });
  const plateMat = new MeshBasicMaterial({ transparent: true, opacity: 0.8, side: DoubleSide, depthWrite: false });

  const readColors = () => {
    const cs = getComputedStyle(document.documentElement);
    ink.setStyle(cs.getPropertyValue('--ink').trim() || '#0e0f11');
    paper.setStyle(cs.getPropertyValue('--paper').trim() || '#f4f2ee');
    lineMat.color.copy(ink);
    topMat.color.copy(ink);
    viaMat.color.copy(ink);
    plateMat.color.copy(paper);
  };
  readColors();

  const stack = new Group();
  stack.rotation.y = -0.4;
  scene.add(stack);

  const plate = new PlaneGeometry(W, D);
  plate.rotateX(-Math.PI / 2);
  const layerGroups: Group[] = [];
  for (let i = 0; i < LAYER_COUNT; i++) {
    const g = new Group();
    const fill = new Mesh(plate, plateMat);
    fill.renderOrder = i;
    g.add(fill);
    g.add(new LineSegments(segmentsFor(i), i === 0 ? topMat : lineMat));
    layerGroups.push(g);
    stack.add(g);
  }

  const viaGeo = new BufferGeometry();
  const viaLines = new LineSegments(viaGeo, viaMat);
  stack.add(viaLines);

  let gap = BASE_GAP;
  const layout = () => {
    const half = ((LAYER_COUNT - 1) * gap) / 2;
    layerGroups.forEach((g, i) => (g.position.y = half - i * gap));
    const pos: number[] = [];
    for (const [x, y] of vias) pos.push(x - W / 2, half, y - D / 2, x - W / 2, -half, y - D / 2);
    viaGeo.setAttribute('position', new Float32BufferAttribute(pos, 3));
    viaLines.computeLineDistances();
  };
  layout();

  const resize = () => {
    const { width, height } = frame.getBoundingClientRect();
    if (!width || !height) return;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
  };
  resize();

  let visible = true;
  let raf = 0;
  let last = performance.now();
  const tick = (now: number) => {
    raf = 0;
    const dt = Math.min(now - last, 64);
    last = now;
    stack.rotation.y += dt * 0.00012;

    // Layers separate slightly as the hero scrolls out of view.
    const rect = frame.getBoundingClientRect();
    const progress = Math.min(Math.max(-rect.top / Math.max(rect.height, 1), 0), 1);
    const target = BASE_GAP + EXTRA_GAP * progress;
    if (Math.abs(target - gap) > 0.01) {
      gap += (target - gap) * 0.12;
      layout();
    }

    renderer.render(scene, camera);
    if (visible && !document.hidden) raf = requestAnimationFrame(tick);
  };
  const start = () => {
    if (!raf) {
      last = performance.now();
      raf = requestAnimationFrame(tick);
    }
  };

  const io = new IntersectionObserver(([entry]) => {
    visible = entry?.isIntersecting ?? false;
    if (visible) start();
  });
  io.observe(frame);

  const ro = new ResizeObserver(resize);
  ro.observe(frame);

  const themeWatch = new MutationObserver(() => {
    readColors();
    start();
  });
  themeWatch.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  const onVisibility = () => !document.hidden && visible && start();
  document.addEventListener('visibilitychange', onVisibility);

  start();

  return () => {
    cancelAnimationFrame(raf);
    io.disconnect();
    ro.disconnect();
    themeWatch.disconnect();
    document.removeEventListener('visibilitychange', onVisibility);
    stack.traverse((o) => {
      if (o instanceof LineSegments) o.geometry.dispose();
    });
    plate.dispose();
    [lineMat, topMat, viaMat, plateMat].forEach((m) => m.dispose());
    renderer.dispose();
  };
}
