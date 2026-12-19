/**
 * Build-time "hand-drawn" SVG paths for the annotation layer.
 * Deterministic: the same seed always gives the same wobble, so pages do not
 * change between builds. Placeholder for Farrel's scanned pen marks.
 */

function rng(seed: number) {
  let s = seed >>> 0 || 1;
  return () => {
    s ^= s << 13; s >>>= 0;
    s ^= s >> 17;
    s ^= s << 5; s >>>= 0;
    return s / 4294967296;
  };
}

export function seedOf(text: string) {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 16777619);
  return h >>> 0;
}

const f = (n: number) => n.toFixed(1);

/** A loose loop around a w×h box, overshooting where it closes, like a pen circle. */
export function roughEllipse(w: number, h: number, seed = 1, wobble = 0.06) {
  const r = rng(seed);
  const cx = w / 2, cy = h / 2;
  const rx = w / 2, ry = h / 2;
  const start = -Math.PI * (0.55 + r() * 0.2);
  const sweep = Math.PI * 2 * (1.08 + r() * 0.06);
  const steps = 28;
  const pts: [number, number][] = [];
  for (let i = 0; i <= steps; i++) {
    const t = start + (sweep * i) / steps;
    const k = 1 + (r() - 0.5) * wobble * 2 + (i / steps) * 0.05;
    pts.push([cx + Math.cos(t) * rx * k, cy + Math.sin(t) * ry * k]);
  }
  return smooth(pts);
}

/** A slightly bowed line, drawn quickly. */
export function roughLine(x1: number, y1: number, x2: number, y2: number, seed = 1, bow = 0.04) {
  const r = rng(seed);
  const dx = x2 - x1, dy = y2 - y1;
  const len = Math.hypot(dx, dy);
  const nx = -dy / len, ny = dx / len;
  const b = (r() - 0.3) * len * bow;
  const c1: [number, number] = [x1 + dx * 0.3 + nx * b, y1 + dy * 0.3 + ny * b];
  const c2: [number, number] = [x1 + dx * 0.7 + nx * b * 0.8, y1 + dy * 0.7 + ny * b * 0.8];
  return `M${f(x1)} ${f(y1)} C${f(c1[0])} ${f(c1[1])} ${f(c2[0])} ${f(c2[1])} ${f(x2)} ${f(y2)}`;
}

/** Curved arrow from (x1,y1) to (x2,y2) with a two-stroke head. */
export function roughArrow(x1: number, y1: number, x2: number, y2: number, seed = 1, curve = 0.25) {
  const r = rng(seed);
  const dx = x2 - x1, dy = y2 - y1;
  const len = Math.hypot(dx, dy);
  const nx = -dy / len, ny = dx / len;
  const b = len * curve * (0.85 + r() * 0.3);
  const cx = x1 + dx * 0.5 + nx * b, cy = y1 + dy * 0.5 + ny * b;
  const shaft = `M${f(x1)} ${f(y1)} Q${f(cx)} ${f(cy)} ${f(x2)} ${f(y2)}`;
  // Head follows the tangent at the end of the curve.
  const tx = x2 - cx, ty = y2 - cy;
  const tl = Math.hypot(tx, ty);
  const ux = tx / tl, uy = ty / tl;
  const hl = Math.min(12, len * 0.22);
  const a = 0.5;
  const h1x = x2 - hl * (ux * Math.cos(a) - uy * Math.sin(a));
  const h1y = y2 - hl * (uy * Math.cos(a) + ux * Math.sin(a));
  const h2x = x2 - hl * (ux * Math.cos(-a) - uy * Math.sin(-a));
  const h2y = y2 - hl * (uy * Math.cos(-a) + ux * Math.sin(-a));
  const head = `M${f(h1x)} ${f(h1y)} L${f(x2)} ${f(y2)} L${f(h2x)} ${f(h2y)}`;
  return { shaft, head };
}

/** Underline that drifts and doubles back once, as a quick emphasis stroke. */
export function roughUnderline(w: number, seed = 1) {
  const r = rng(seed);
  const y = 3 + r() * 2;
  const a = roughLine(0, y, w, y + (r() - 0.5) * 4, seed, 0.02);
  const b = roughLine(w * (0.9 + r() * 0.08), y + 4, w * (0.08 + r() * 0.1), y + 6 + r() * 2, seed + 7, 0.03);
  return `${a} ${b}`;
}

/** Catmull-Rom through points, as cubic Béziers. */
export function smooth(pts: [number, number][], tension = 0.5) {
  if (pts.length < 2) return '';
  let d = `M${f(pts[0][0])} ${f(pts[0][1])}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] ?? p2;
    const c1x = p1[0] + ((p2[0] - p0[0]) / 6) * tension * 2;
    const c1y = p1[1] + ((p2[1] - p0[1]) / 6) * tension * 2;
    const c2x = p2[0] - ((p3[0] - p1[0]) / 6) * tension * 2;
    const c2y = p2[1] - ((p3[1] - p1[1]) / 6) * tension * 2;
    d += ` C${f(c1x)} ${f(c1y)} ${f(c2x)} ${f(c2y)} ${f(p2[0])} ${f(p2[1])}`;
  }
  return d;
}

/** A route between stops that arcs gently, like a pen line on a map. */
export function routePath(stops: [number, number][], seed = 1) {
  const r = rng(seed);
  const pts: [number, number][] = [];
  stops.forEach((p, i) => {
    pts.push(p);
    const q = stops[i + 1];
    if (!q) return;
    const dx = q[0] - p[0], dy = q[1] - p[1];
    const len = Math.hypot(dx, dy);
    const lift = Math.min(60, len * 0.22) * (0.8 + r() * 0.4);
    pts.push([p[0] + dx / 2 + (dy / len) * lift * 0.3, p[1] + dy / 2 - lift]);
  });
  return smooth(pts, 0.45);
}
