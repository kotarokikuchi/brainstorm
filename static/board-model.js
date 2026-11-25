// Pure board logic (no DOM): elements, seeded "hand-drawn" stroke, bounds.

export const DEFAULTS = {
  strokeColor: '#1e1e1e', backgroundColor: 'transparent', fillStyle: 'hachure',
  strokeWidth: 2, strokeStyle: 'solid', roughness: 1, opacity: 100,
};

import { isHex } from './model.js';

const POINT_TYPES = new Set(['line', 'arrow', 'freedraw']);
const starts = new WeakMap();  // point where the drag started (only while drawing)

const uid = () => Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 10);
const f = (n) => Math.round(n * 100) / 100;

// pseudo-random generator (mulberry32): the same element always "wobbles" the same way
export function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function createElement(type, [x, y], opts = {}) {
  const el = { id: uid(), type, x, y, w: 0, h: 0, ...DEFAULTS, seed: Math.floor(Math.random() * 2 ** 31), ...opts };
  if (type === 'freedraw') el.points = [[0, 0]];
  else if (POINT_TYPES.has(type)) el.points = [[0, 0], [0, 0]];
  starts.set(el, [x, y]);
  return el;
}

// updates the element while the pointer drags to [px, py]
export function resizeTo(el, [px, py]) {
  if (el.type === 'freedraw') el.points.push([px - el.x, py - el.y]);
  else if (POINT_TYPES.has(el.type)) el.points[el.points.length - 1] = [px - el.x, py - el.y];
  else {
    const [sx, sy] = starts.get(el) ?? [el.x, el.y];
    Object.assign(el, { x: Math.min(sx, px), y: Math.min(sy, py), w: Math.abs(px - sx), h: Math.abs(py - sy) });
  }
  return el;
}

export function elementBounds(el) {
  if (!el.points) return { x: el.x, y: el.y, w: el.w, h: el.h };
  const xs = el.points.map(p => p[0]), ys = el.points.map(p => p[1]);
  const x = Math.min(...xs), y = Math.min(...ys);
  return { x: el.x + x, y: el.y + y, w: Math.max(...xs) - x, h: Math.max(...ys) - y };
}

// slightly curved, offset segment; sloppiness 0 = straight
export function roughLine(x1, y1, x2, y2, r, roughness) {
  if (!roughness) return `M${f(x1)},${f(y1)} Q${f((x1 + x2) / 2)},${f((y1 + y2) / 2)} ${f(x2)},${f(y2)}`;
  const len = Math.hypot(x2 - x1, y2 - y1) || 1;
  const off = Math.min(len * 0.08, 2.5) * roughness, j = () => (r() * 2 - 1) * off;
  const bow = (r() * 2 - 1) * len * 0.015 * roughness;
  const nx = -(y2 - y1) / len, ny = (x2 - x1) / len;
  const mx = (x1 + x2) / 2 + nx * bow, my = (y1 + y2) / 2 + ny * bow;
  return `M${f(x1 + j())},${f(y1 + j())} Q${f(mx + j())},${f(my + j())} ${f(x2 + j())},${f(y2 + j())}`;
}

const polyline = (pts, r, roughness) =>
  pts.slice(1).map((p, i) => roughLine(pts[i][0], pts[i][1], p[0], p[1], r, roughness)).join(' ');

function ellipsePath(el, r, roughness) {
  const cx = el.x + el.w / 2, cy = el.y + el.h / 2, n = 32;
  const start = roughness ? r() * Math.PI * 2 : 0, wob = () => 1 + (roughness ? (r() * 2 - 1) * 0.015 * roughness : 0);
  const pts = [];
  // a bit past the full loop when "hand-drawn", like a stroke that does not close perfectly
  for (let i = 0; i <= n + (roughness ? 2 : 0); i++) {
    const a = start + (i / n) * Math.PI * 2, k = wob();
    pts.push(`${f(cx + Math.cos(a) * el.w / 2 * k)},${f(cy + Math.sin(a) * el.h / 2 * k)}`);
  }
  return `M${pts[0]} L${pts.slice(1).join(' ')}${roughness ? '' : ' Z'}`;
}

function freedrawPath(el) {
  const p = el.points.map(([x, y]) => [el.x + x, el.y + y]);
  if (p.length < 3) return `M${p.map(q => `${f(q[0])},${f(q[1])}`).join(' L')}`;
  let d = `M${f(p[0][0])},${f(p[0][1])} `;
  for (let i = 1; i < p.length - 1; i++) {
    const mx = (p[i][0] + p[i + 1][0]) / 2, my = (p[i][1] + p[i + 1][1]) / 2;
    d += `Q${f(p[i][0])},${f(p[i][1])} ${f(mx)},${f(my)} `;
  }
  const last = p[p.length - 1];
  return d + `L${f(last[0])},${f(last[1])}`;
}

function arrowHead(pts, r, roughness) {
  const [a, b] = [pts[pts.length - 2], pts[pts.length - 1]];
  const len = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, size = Math.min(20, len * 0.3);
  const ang = Math.atan2(b[1] - a[1], b[0] - a[0]);
  return [-1, 1].map(s => {
    const t = ang + Math.PI - s * Math.PI / 7;
    return roughLine(b[0], b[1], b[0] + Math.cos(t) * size, b[1] + Math.sin(t) * size, r, roughness);
  }).join(' ');
}

// stroke "d" attributes: a slightly crooked stroke; two passes only in "Cartoonist" (sloppiness 2)
export function elementPaths(el) {
  if (el.type === 'text') return [];  // text is drawn as <text>
  if (el.type === 'freedraw') return [freedrawPath(el)];
  const passes = el.roughness >= 2 ? 2 : 1, out = [];
  const abs = el.points?.map(([x, y]) => [el.x + x, el.y + y]);
  for (let pass = 0; pass < passes; pass++) {
    const r = rng(el.seed + pass), rough = el.roughness;
    const { x, y, w, h } = el;
    if (el.type === 'rectangle') out.push(polyline([[x, y], [x + w, y], [x + w, y + h], [x, y + h], [x, y]], r, rough));
    else if (el.type === 'diamond') out.push(polyline([[x + w / 2, y], [x + w, y + h / 2], [x + w / 2, y + h], [x, y + h / 2], [x + w / 2, y]], r, rough));
    else if (el.type === 'ellipse') out.push(ellipsePath(el, r, rough));
    else if (el.type === 'line' || el.type === 'arrow') out.push(polyline(abs, r, rough));
  }
  if (el.type === 'arrow') out.push(arrowHead(abs, rng(el.seed + 7), el.roughness));
  return out;
}

// smooth outline for the fill (solid or hatched) of closed shapes
export function fillPath(el) {
  const { x, y, w, h } = el;
  if (el.type === 'rectangle') return `M${f(x)},${f(y)} H${f(x + w)} V${f(y + h)} H${f(x)} Z`;
  if (el.type === 'diamond') return `M${f(x + w / 2)},${f(y)} L${f(x + w)},${f(y + h / 2)} L${f(x + w / 2)},${f(y + h)} L${f(x)},${f(y + h / 2)} Z`;
  if (el.type === 'ellipse') return ellipsePath({ ...el, roughness: 0 }, null, 0);
  return null;
}

// ---- Selection and editing ----

function distToSeg([px, py], [ax, ay], [bx, by]) {
  const dx = bx - ax, dy = by - ay, len2 = dx * dx + dy * dy;
  const t = len2 ? Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / len2)) : 0;
  return Math.hypot(px - (ax + t * dx), py - (ay + t * dy));
}
const polyDist = (pts, p) => Math.min(...pts.slice(1).map((q, i) => distToSeg(p, pts[i], q)));

// does the point hit the element? an empty shape only by its border; a filled one (or inside: bucket) also by its interior
export function hitTest(el, p, tol = 6, inside = false) {
  const [px, py] = p, t = tol + (el.strokeWidth ?? 2) / 2;
  const filled = inside || (el.backgroundColor && el.backgroundColor !== 'transparent');
  const { x, y, w, h } = el, cx = x + w / 2, cy = y + h / 2;
  if (el.type === 'rectangle') {
    if (filled && px >= x && px <= x + w && py >= y && py <= y + h) return true;
    return polyDist([[x, y], [x + w, y], [x + w, y + h], [x, y + h], [x, y]], p) <= t;
  }
  if (el.type === 'diamond') {
    if (filled && Math.abs(px - cx) / (w / 2 || 1) + Math.abs(py - cy) / (h / 2 || 1) <= 1) return true;
    return polyDist([[cx, y], [x + w, cy], [cx, y + h], [x, cy], [cx, y]], p) <= t;
  }
  if (el.type === 'ellipse') {
    const a = w / 2 || 1, b = h / 2 || 1, r = Math.hypot((px - cx) / a, (py - cy) / b);
    return (filled && r <= 1) || Math.abs(r - 1) * Math.min(a, b) <= t;
  }
  if (el.points) return polyDist(el.points.map(([qx, qy]) => [el.x + qx, el.y + qy]), p) <= t;
  return px >= x && px <= x + w && py >= y && py <= y + h;  // text: the whole box
}

// topmost element (last drawn) under the point
export function elementAt(elements, p, tol = 6, inside = false) {
  for (let i = elements.length - 1; i >= 0; i--) if (hitTest(elements[i], p, tol, inside)) return elements[i].id;
  return null;
}

// area selection: only what lies entirely inside the box
export function elementsInBox(elements, box) {
  return elements.filter((el) => {
    const b = elementBounds(el);
    return b.x >= box.x && b.y >= box.y && b.x + b.w <= box.x + box.w && b.y + b.h <= box.y + box.h;
  }).map(el => el.id);
}

// lasso: only what lies entirely inside the free-form outline (reference points of each shape)
function insidePolygon([px, py], poly) {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i], [xj, yj] = poly[j];
    if ((yi > py) !== (yj > py) && px < (xj - xi) * (py - yi) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}
function outlinePoints(el) {
  const { x, y, w, h } = el;
  if (el.points) return el.points.map(([qx, qy]) => [x + qx, y + qy]);
  if (el.type === 'diamond') return [[x + w / 2, y], [x + w, y + h / 2], [x + w / 2, y + h], [x, y + h / 2]];
  if (el.type === 'ellipse') return Array.from({ length: 16 }, (_, i) => [x + w / 2 + Math.cos(i * Math.PI / 8) * w / 2, y + h / 2 + Math.sin(i * Math.PI / 8) * h / 2]);
  return [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
}
export const elementsInPolygon = (elements, poly) =>
  poly.length < 3 ? [] : elements.filter(el => outlinePoints(el).every(p => insidePolygon(p, poly))).map(el => el.id);

export function moveElements(elements, ids, dx, dy) {
  const sel = new Set(ids);
  for (const el of elements) if (sel.has(el.id)) { el.x += dx; el.y += dy; }
}

export function selectionBounds(elements, ids) {
  const bs = elements.filter(el => ids.includes(el.id)).map(elementBounds);
  if (!bs.length) return null;
  const x = Math.min(...bs.map(b => b.x)), y = Math.min(...bs.map(b => b.y));
  return { x, y, w: Math.max(...bs.map(b => b.x + b.w)) - x, h: Math.max(...bs.map(b => b.y + b.h)) - y };
}

// centres the selected elements on the middle of their bounding box: axis 'h' gives them the same vertical axis
// (they move sideways), 'v' the same horizontal axis (they move up or down). Returns whether anything moved.
export function alignElements(elements, ids, axis) {
  const box = selectionBounds(elements, ids);
  if (!box || ids.length < 2) return false;
  let moved = false;
  for (const el of elements) {
    if (!ids.includes(el.id)) continue;
    const r = elementBounds(el);
    const d = axis === 'h' ? box.x + box.w / 2 - (r.x + r.w / 2) : box.y + box.h / 2 - (r.y + r.h / 2);
    if (!d) continue;
    if (axis === 'h') el.x += d; else el.y += d;
    moved = true;
  }
  return moved;
}

// drags the handle (n, ne, e, se, s, sw, w, nw) to [px, py], starting from the element as it was (start)
export function resizeElement(el, handle, [px, py], start) {
  const sb = elementBounds(start);
  let x1 = sb.x, y1 = sb.y, x2 = sb.x + sb.w, y2 = sb.y + sb.h;
  if (handle.includes('w')) x1 = px;
  if (handle.includes('e')) x2 = px;
  if (handle.includes('n')) y1 = py;
  if (handle.includes('s')) y2 = py;
  const nb = { x: Math.min(x1, x2), y: Math.min(y1, y2), w: Math.abs(x2 - x1), h: Math.abs(y2 - y1) };
  if (start.type === 'text') {
    // text grows/shrinks as a whole: the font follows the height
    const scale = sb.h ? Math.max(0.1, nb.h / sb.h) : 1;
    Object.assign(el, { x: nb.x, y: nb.y, w: f(start.w * scale), h: nb.h, fontSize: Math.max(4, Math.round(start.fontSize * scale)) });
    return el;
  }
  if (!start.points) {
    Object.assign(el, nb);
    return el;
  }
  // lines and strokes: scales the points (signed, to mirror when crossing to the opposite side)
  const sx = sb.w ? (x2 - x1) / sb.w : 1, sy = sb.h ? (y2 - y1) / sb.h : 1;
  const abs = start.points.map(([qx, qy]) => [x1 + (start.x + qx - sb.x) * sx, y1 + (start.y + qy - sb.y) * sy]);
  el.x = abs[0][0];
  el.y = abs[0][1];
  el.points = abs.map(([ax, ay]) => [f(ax - el.x), f(ay - el.y)]);
  return el;
}

// paint bucket: a closed shape gets the current fill; line, stroke and text get the stroke colour
const CLOSED = new Set(['rectangle', 'diamond', 'ellipse', 'note']);
export function paint(el, { backgroundColor, fillStyle, strokeColor }) {
  if (CLOSED.has(el.type)) Object.assign(el, { backgroundColor, fillStyle });
  else el.strokeColor = strokeColor;
  return el;
}

export const bringToFront = (elements, ids) =>
  [...elements.filter(el => !ids.includes(el.id)), ...elements.filter(el => ids.includes(el.id))];
export const sendToBack = (elements, ids) =>
  [...elements.filter(el => ids.includes(el.id)), ...elements.filter(el => !ids.includes(el.id))];

// one layer: each selected element swaps places with the unselected neighbour above (or below)
export function forwardOne(elements, ids) {
  const out = [...elements];
  for (let i = out.length - 2; i >= 0; i--) {
    if (ids.includes(out[i].id) && !ids.includes(out[i + 1].id)) [out[i], out[i + 1]] = [out[i + 1], out[i]];
  }
  return out;
}
export function backwardOne(elements, ids) {
  const out = [...elements];
  for (let i = 1; i < out.length; i++) {
    if (ids.includes(out[i].id) && !ids.includes(out[i - 1].id)) [out[i], out[i - 1]] = [out[i - 1], out[i]];
  }
  return out;
}

// offset copies, with new ids (same seed: the copy has the same stroke)
export const duplicateElements = (elements, ids, offset = 10) =>
  elements.filter(el => ids.includes(el.id)).map(el => ({ ...structuredClone(el), id: uid(), x: el.x + offset, y: el.y + offset }));

// eraser: whatever the pointer segment from a to b crosses (samples every 2 px)
export function elementsHitBy(elements, [ax, ay], [bx, by], tol = 4) {
  const n = Math.max(1, Math.ceil(Math.hypot(bx - ax, by - ay) / 2));
  const samples = Array.from({ length: n + 1 }, (_, i) => [ax + (bx - ax) * i / n, ay + (by - ay) * i / n]);
  return elements.filter(el => samples.some(p => hitTest(el, p, tol))).map(el => el.id);
}

// ---- Paste: clipboard elements may have come from another site ----
// only known types, with a numeric position; text/note with text; line/arrow with 2+ points, stroke with 1+
const KINDS = new Set(['rectangle', 'diamond', 'ellipse', 'arrow', 'line', 'freedraw', 'text', 'image', 'note']);
const HAS_TEXT = new Set(['text', 'note']);
const okPoints = (pts, min) => Array.isArray(pts) && pts.length >= min
  && pts.every(p => Array.isArray(p) && p.length === 2 && p.every(Number.isFinite));
export const okElement = (x) => !!x && typeof x === 'object' && KINDS.has(x.type)
  && [x.x, x.y, x.w ?? 0, x.h ?? 0].every(Number.isFinite)
  && (!POINT_TYPES.has(x.type) || okPoints(x.points, x.type === 'freedraw' ? 1 : 2))
  && (typeof x.text === 'string' || (x.text === undefined && !HAS_TEXT.has(x.type)));

// the rest of the accepted element: a style field of the wrong type is dropped (drawing uses the default)
export function sanitizeElement(x) {
  const e = { ...x, w: x.w ?? 0, h: x.h ?? 0 };
  if (!POINT_TYPES.has(e.type)) delete e.points;
  if (e.strokeColor != null && !isHex(e.strokeColor)) delete e.strokeColor;
  if (e.backgroundColor != null && e.backgroundColor !== 'transparent' && !isHex(e.backgroundColor)) delete e.backgroundColor;
  for (const k of ['link', 'fillStyle', 'strokeStyle', 'textAlign', 'fontFamily', 'fileId']) if (e[k] != null && typeof e[k] !== 'string') delete e[k];
  for (const k of ['strokeWidth', 'roughness', 'opacity', 'seed', 'fontSize']) if (e[k] != null && !Number.isFinite(e[k])) delete e[k];
  if (HAS_TEXT.has(e.type) && !(e.fontSize > 0)) e.fontSize = 20;
  return e;
}
