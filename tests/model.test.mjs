import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  PALETTE, uid, newMap, findNode, addChild, addSibling, removeNode,
  commitText, branchColor, History,
} from '../static/model.js';

test('newMap has central root and version 0', () => {
  const m = newMap('abc');
  assert.equal(m.id, 'abc');
  assert.equal(m.version, 0);
  assert.equal(m.layout, 'map');
  assert.equal(m.root.text, 'Central topic');
  assert.deepEqual(m.root.children, []);
  assert.match(uid(), /^[a-z0-9-]{1,64}$/);
  assert.notEqual(uid(), uid());
});

test('addChild balances sides and assigns palette colors', () => {
  const m = newMap('a');
  const kids = [1, 2, 3].map(() => addChild(m, m.root.id));
  assert.deepEqual(kids.map(k => k.side), ['right', 'left', 'right']);
  assert.deepEqual(kids.map(k => k.color), PALETTE.slice(0, 3));
  const grand = addChild(m, kids[0].id);
  assert.equal(grand.side, null);
  assert.equal(grand.color, null);
  assert.equal(findNode(m.root, grand.id).depth, 2);
  assert.equal(findNode(m.root, grand.id).parent, kids[0]);
});

test('addChild expands a collapsed parent', () => {
  const m = newMap('a');
  const k = addChild(m, m.root.id);
  k.collapsed = true;
  addChild(m, k.id);
  assert.equal(k.collapsed, false);
});

test('addSibling on root adds child; on node inserts after it', () => {
  const m = newMap('a');
  const a = addSibling(m, m.root.id);
  assert.equal(m.root.children[0], a);
  const b = addChild(m, m.root.id);
  const s = addSibling(m, a.id);
  assert.deepEqual(m.root.children.map(n => n.id), [a.id, s.id, b.id]);
  assert.equal(s.side, a.side);
});

test('removeNode returns parent id and refuses root', () => {
  const m = newMap('a');
  const k = addChild(m, m.root.id);
  const g = addChild(m, k.id);
  assert.equal(removeNode(m, g.id), k.id);
  assert.deepEqual(k.children, []);
  assert.equal(removeNode(m, m.root.id), null);
  assert.equal(m.root.children.length, 1);
});

test('commitText: empty new node is removed, empty existing keeps text', () => {
  const m = newMap('a');
  const k = addChild(m, m.root.id);
  assert.equal(commitText(m, k.id, '  Ideia  ', true), k.id);
  assert.equal(k.text, 'Ideia');
  assert.equal(commitText(m, k.id, '   ', false), k.id);
  assert.equal(k.text, 'Ideia');
  const n = addChild(m, k.id);
  assert.equal(commitText(m, n.id, '', true), k.id);
  assert.equal(findNode(m.root, n.id), null);
});

test('branchColor inherits from nearest colored ancestor', () => {
  const m = newMap('a');
  const k = addChild(m, m.root.id);
  const g = addChild(m, k.id);
  const gg = addChild(m, g.id);
  assert.equal(branchColor(m.root, m.root.id), '#222');
  assert.equal(branchColor(m.root, gg.id), k.color);
  g.color = '#abcdef';
  assert.equal(branchColor(m.root, gg.id), '#abcdef');
});

test('History undo/redo and limit', () => {
  const h = new History();
  assert.equal(h.undo('s0'), null);
  for (let i = 0; i < 101; i++) h.push(`s${i}`);
  let cur = 'now', n = 0, s;
  while ((s = h.undo(cur)) !== null) { cur = s; n++; }
  assert.equal(n, 100);
  assert.equal(cur, 's1');
  assert.equal(h.redo(cur), 's2');
  h.push('x');
  assert.equal(h.redo('y'), null);
});

// ---- Task 3: layouts ----
import { layout, edgePath, navigate } from '../static/model.js';

const measure = (n) => ({ w: n.text.length * 8 + 16, h: 20 });
const byId = (res) => Object.fromEntries(res.nodes.map(b => [b.id, b]));

function sample(layoutName) {
  const m = newMap('a');
  m.layout = layoutName;
  const r1 = addChild(m, m.root.id); r1.text = 'Direita';
  const l1 = addChild(m, m.root.id); l1.text = 'Esquerda';
  const r2 = addChild(m, m.root.id); r2.text = 'Outra';
  const g1 = addChild(m, r1.id); g1.text = 'Neto um';
  const g2 = addChild(m, r1.id); g2.text = 'Neto dois';
  return { m, r1, l1, r2, g1, g2 };
}

test('map layout: right children right of root, left children left', () => {
  const { m, r1, l1, g1 } = sample('map');
  const res = layout(m, measure);
  const b = byId(res);
  const root = b[m.root.id];
  assert.equal(root.x + root.w / 2, 0);
  assert.equal(root.y + root.h / 2, 0);
  assert.ok(b[r1.id].x >= root.x + root.w);
  assert.ok(b[l1.id].x + b[l1.id].w <= root.x);
  assert.ok(b[g1.id].x >= b[r1.id].x + b[r1.id].w);
  assert.equal(b[g1.id].color, r1.color);
  assert.equal(b[g1.id].side, 'right');
  assert.equal(res.edges.length, 5);
  assert.equal(res.nodes.length, 6);
});

test('map layout: siblings do not overlap vertically', () => {
  const { m, r1, r2, g1, g2 } = sample('map');
  const b = byId(layout(m, measure));
  assert.ok(b[g1.id].y + b[g1.id].h <= b[g2.id].y);
  // r1's subtree (with grandchildren) does not invade r2
  assert.ok(b[g2.id].y + b[g2.id].h <= b[r2.id].y);
});

test('org layout: children below parent and centered', () => {
  const { m, r1, g1, g2 } = sample('org');
  const b = byId(layout(m, measure));
  const root = b[m.root.id];
  for (const c of m.root.children) assert.ok(b[c.id].y >= root.y + root.h);
  assert.ok(b[g1.id].x + b[g1.id].w <= b[g2.id].x);
  const mid = (b[g1.id].x + b[g2.id].x + b[g2.id].w) / 2;
  assert.ok(Math.abs(mid - (b[r1.id].x + b[r1.id].w / 2)) < 1);
});

test('list layout: preorder, indented by depth', () => {
  const { m, r1, g1, g2, l1 } = sample('list');
  const res = layout(m, measure);
  assert.deepEqual(res.nodes.map(n => n.id), [m.root.id, r1.id, g1.id, g2.id, l1.id, m.root.children[2].id]);
  const b = byId(res);
  assert.equal(b[g1.id].x - b[r1.id].x, 32);
  for (let i = 1; i < res.nodes.length; i++) assert.ok(res.nodes[i].y >= res.nodes[i - 1].y + res.nodes[i - 1].h);
});

test('collapsed node hides descendants', () => {
  for (const name of ['map', 'org', 'list']) {
    const { m, r1, g1 } = sample(name);
    r1.collapsed = true;
    const res = layout(m, measure);
    assert.equal(byId(res)[g1.id], undefined);
    assert.equal(res.nodes.length, 4);
    assert.equal(res.edges.length, 3);
  }
});

test('edgePath returns an SVG path for each layout', () => {
  const a = { x: 0, y: 0, w: 10, h: 10 }, b = { x: 50, y: 40, w: 10, h: 10 };
  for (const name of ['map', 'org', 'list']) assert.match(edgePath(name, a, b), /^M[\d\s.,-]+[CVH]/);
});

test('navigate follows the tree: into children, back to the parent, between siblings', () => {
  const { m, r1, l1, r2, g1, g2 } = sample('map');
  const res = layout(m, measure);
  assert.equal(navigate(m, res.nodes, r1.id, 'right'), g1.id);
  assert.equal(navigate(m, res.nodes, g1.id, 'down'), g2.id);
  assert.equal(navigate(m, res.nodes, g1.id, 'left'), r1.id);
  assert.equal(navigate(m, res.nodes, l1.id, 'left'), l1.id);
  assert.equal(navigate(m, res.nodes, l1.id, 'right'), m.root.id);
  assert.equal(navigate(m, res.nodes, r1.id, 'down'), r2.id);
  assert.equal(navigate(m, res.nodes, m.root.id, 'left'), l1.id);
});

test('navigate does not skip a wide sibling', () => {
  const m = newMap('a');
  const a = addChild(m, m.root.id); a.text = 'A';
  const a1 = addChild(m, a.id); a1.text = 'A1';
  const a2 = addChild(m, a.id); a2.text = 'A2 um texto bem longo mesmo';
  const a3 = addChild(m, a.id); a3.text = 'A3';
  const res = layout(m, measure);
  assert.equal(navigate(m, res.nodes, a1.id, 'down'), a2.id);
  assert.equal(navigate(m, res.nodes, a3.id, 'up'), a2.id);
  assert.equal(navigate(m, res.nodes, a3.id, 'down'), a3.id);
});

test('navigate in org and list layouts', () => {
  const { m, r1, r2, l1, g1, g2 } = sample('org');
  let res = layout(m, measure);
  assert.equal(navigate(m, res.nodes, m.root.id, 'down'), l1.id);
  assert.equal(navigate(m, res.nodes, r1.id, 'right'), l1.id);
  assert.equal(navigate(m, res.nodes, g1.id, 'up'), r1.id);
  assert.equal(navigate(m, res.nodes, g1.id, 'right'), g2.id);
  m.layout = 'list';
  res = layout(m, measure);
  assert.equal(navigate(m, res.nodes, r1.id, 'down'), g1.id);
  assert.equal(navigate(m, res.nodes, g2.id, 'down'), l1.id);
  assert.equal(navigate(m, res.nodes, l1.id, 'up'), g2.id);
  assert.equal(navigate(m, res.nodes, g2.id, 'left'), r1.id);
  assert.equal(navigate(m, res.nodes, r2.id, 'down'), r2.id);
});

// ---- Moving branches ----
import { moveNode, dropTarget } from '../static/model.js';

test('moveNode reparents and reorders', () => {
  const { m, r1, l1, r2, g1, g2 } = sample('map');
  assert.equal(moveNode(m, g2.id, r1.id, 0), true);
  assert.deepEqual(r1.children.map(n => n.id), [g2.id, g1.id]);
  // moving to after itself under the same parent adjusts the index
  assert.equal(moveNode(m, g2.id, r1.id, 2), true);
  assert.deepEqual(r1.children.map(n => n.id), [g1.id, g2.id]);
  // 1st level → deeper: loses its side and own colour (inherits the new branch)
  assert.equal(moveNode(m, r2.id, l1.id, 0), true);
  assert.equal(r2.side, null);
  assert.equal(r2.color, null);
  assert.equal(findNode(m.root, r2.id).parent, l1);
  // deeper → 1st level: gains a side and colour
  assert.equal(moveNode(m, g1.id, m.root.id, 0, 'left'), true);
  assert.equal(g1.side, 'left');
  assert.ok(PALETTE.includes(g1.color));
});

test('moveNode refuses root, self and own descendants', () => {
  const { m, r1, g1 } = sample('map');
  assert.equal(moveNode(m, m.root.id, r1.id, 0), false);
  assert.equal(moveNode(m, r1.id, r1.id, 0), false);
  assert.equal(moveNode(m, r1.id, g1.id, 0), false);
  assert.equal(findNode(m.root, r1.id).parent, m.root);
});

test('moveNode expands a collapsed target', () => {
  const { m, r1, l1 } = sample('map');
  l1.collapsed = true;
  moveNode(m, r1.id, l1.id, 0);
  assert.equal(l1.collapsed, false);
});

test('dropTarget: outer side of a node makes a child, inner part a sibling', () => {
  const { m, r1, l1, g1, g2 } = sample('map');
  const res = layout(m, measure);
  const b = byId(res);
  const center = (x) => [x.x + x.w / 2, x.y + x.h / 2];
  // to the right of r1 (outer side) → last child of r1
  const [, ry] = center(b[r1.id]);
  assert.deepEqual(dropTarget(m, res.nodes, l1.id, b[r1.id].x + b[r1.id].w + 5, ry),
    { parentId: r1.id, index: 2, side: null });
  // upper half of g2, inner side → sibling before g2
  assert.deepEqual(dropTarget(m, res.nodes, l1.id, b[g2.id].x + 2, b[g2.id].y + 2),
    { parentId: r1.id, index: 1, side: null });
  // near the root, on the left → child of the root on the left side
  const root = b[m.root.id];
  const t = dropTarget(m, res.nodes, g1.id, root.x - 5, root.y + root.h / 2);
  assert.equal(t.parentId, m.root.id);
  assert.equal(t.side, 'left');
});

test('dropTarget ignores the dragged branch itself', () => {
  const { m, r1, g1 } = sample('map');
  const res = layout(m, measure);
  const g = byId(res)[g1.id];
  const t = dropTarget(m, res.nodes, r1.id, g.x + g.w / 2, g.y + g.h / 2);
  assert.notEqual(t?.parentId, g1.id);
  assert.notEqual(t?.parentId, r1.id);
});

// ---- Links between nodes ----
import { addLink, removeLink, linkPath } from '../static/model.js';

test('newMap starts with no links', () => {
  assert.deepEqual(newMap('a').links, []);
});

test('addLink connects two nodes and refuses self, duplicates and unknown ids', () => {
  const { m, r1, l1 } = sample('map');
  const link = addLink(m, r1.id, l1.id);
  assert.deepEqual([link.from, link.to], [r1.id, l1.id]);
  assert.equal(m.links.length, 1);
  assert.equal(addLink(m, r1.id, l1.id), null);
  assert.equal(addLink(m, r1.id, r1.id), null);
  assert.equal(addLink(m, r1.id, 'nope'), null);
  // an old map without the links list also works
  delete m.links;
  assert.ok(addLink(m, l1.id, r1.id));
});

test('removeLink and removeNode clean up links', () => {
  const { m, r1, l1, g1, r2 } = sample('map');
  const a = addLink(m, g1.id, l1.id);
  addLink(m, r2.id, l1.id);
  assert.equal(removeLink(m, a.id), true);
  assert.equal(removeLink(m, a.id), false);
  addLink(m, g1.id, r2.id);
  removeNode(m, r1.id);  // takes g1 along: the g1→r2 link disappears
  assert.deepEqual(m.links.map(k => [k.from, k.to]), [[r2.id, l1.id]]);
});

test('linkPath draws a curve between the nearest sides', () => {
  const a = { x: 0, y: 0, w: 40, h: 20 }, b = { x: 200, y: 10, w: 40, h: 20 };
  assert.match(linkPath(a, b), /^M40,10 C/);           // leaves from the right of a
  assert.match(linkPath(a, b), / 200,20$/);            // arrives at the left of b
  // stacked: arc around the outside (away from the root at x=0), without crossing the middle nodes
  const c = { x: 0, y: 200, w: 40, h: 20 };
  assert.match(linkPath(a, c), /^M40,10 C.* 40,210$/);
  const l1 = { x: -80, y: 0, w: 40, h: 20 }, l2 = { x: -80, y: 200, w: 40, h: 20 };
  assert.match(linkPath(l1, l2), /^M-80,10 C.* -80,210$/);
});

// ---- Copy/paste branch ----
import { pasteBranch } from '../static/model.js';

test('pasteBranch inserts a deep copy with fresh ids', () => {
  const { m, r1, l1, g1 } = sample('map');
  const copy = JSON.parse(JSON.stringify(r1));
  const n = pasteBranch(m, l1.id, copy);
  assert.equal(findNode(m.root, n.id).parent, l1);
  assert.equal(n.text, r1.text);
  assert.equal(n.children.length, 2);
  assert.notEqual(n.id, r1.id);
  assert.notEqual(n.children[0].id, g1.id);
  // 1st level pasted deeper: no side, inherits the new branch's colour
  assert.equal(n.side, null);
  assert.equal(n.color, null);
  // pasting again does not share objects with the previous copy
  const n2 = pasteBranch(m, l1.id, copy);
  assert.notEqual(n2.children[0].id, n.children[0].id);
});

test('pasteBranch under root gets side and color', () => {
  const { m, g1 } = sample('map');
  const n = pasteBranch(m, m.root.id, JSON.parse(JSON.stringify(g1)));
  assert.ok(n.side === 'left' || n.side === 'right');
  assert.ok(PALETTE.includes(n.color));
});

// ---- Bending links ----
import { linkHandle } from '../static/model.js';

test('linkHandle: no bend → curve midpoint; with bend → centers midpoint + offset', () => {
  const a = { x: 0, y: 0, w: 40, h: 20 }, b = { x: 200, y: 0, w: 40, h: 20 };
  assert.deepEqual(linkHandle(a, b), [120, 10]);
  assert.deepEqual(linkHandle(a, b, [0, 100]), [120, 110]);
});

test('linkPath with bend passes through the handle and leaves by the nearest sides', () => {
  const a = { x: 0, y: 0, w: 40, h: 20 }, b = { x: 200, y: 0, w: 40, h: 20 };
  const d = linkPath(a, b, [0, 300]);
  // control point below: leaves from the bottom of a and arrives at the bottom of b
  assert.match(d, /^M20,20 Q/);
  assert.match(d, / 220,20$/);
  // the quadratic passes through the handle at t=0.5: control = 2H - (p1+p2)/2
  assert.match(d, /Q120,600 /);
});

// ---- Node style: cloud and branch outline ----
import { cloudPath, branchBounds } from '../static/model.js';

test('cloudPath is a closed bumpy outline around the box', () => {
  const d = cloudPath({ x: 0, y: 0, w: 120, h: 40 });
  assert.match(d, /^M/);
  assert.match(d, /Z$/);
  assert.ok((d.match(/A/g) || []).length >= 8, 'several ripples');
});

test('branchBounds covers the node and its visible descendants only', () => {
  const { m, r1, r2, g1, g2 } = sample('map');
  const res = layout(m, measure);
  const b = byId(res);
  const r = branchBounds(m, res.nodes, r1.id, 10);
  for (const id of [r1.id, g1.id, g2.id]) {
    const x = b[id];
    assert.ok(x.x >= r.x + 10 && x.y >= r.y + 10 && x.x + x.w <= r.x + r.w - 10 && x.y + x.h <= r.y + r.h - 10, id);
  }
  const o = b[r2.id];
  assert.ok(o.y >= r.y + r.h || o.y + o.h <= r.y, 'sibling stays outside');
  r1.collapsed = true;
  const res2 = layout(m, measure);
  const small = branchBounds(m, res2.nodes, r1.id, 10);
  assert.equal(small.w, byId(res2)[r1.id].w + 20);
});

// ---- Chosen sides on a link ----
import { sideToward } from '../static/model.js';

test('sideToward picks the box side nearest to a point', () => {
  const b = { x: 0, y: 0, w: 100, h: 40 };
  assert.equal(sideToward(b, [50, -30]), 'top');
  assert.equal(sideToward(b, [160, 20]), 'right');
  assert.equal(sideToward(b, [50, 90]), 'bottom');
  assert.equal(sideToward(b, [-40, 25]), 'left');
});

test('linkPath and linkHandle honor chosen sides', () => {
  const a = { x: 0, y: 0, w: 40, h: 20 }, b = { x: 200, y: 0, w: 40, h: 20 };
  const d = linkPath(a, b, null, 'top', 'bottom');
  assert.match(d, /^M20,0 C20,-\d+/);   // leaves from the top of a, going up
  assert.match(d, /,\d+ 220,20$/);       // arrives at the bottom of b
  const [, hy] = linkHandle(a, b, null, 'top', 'top');
  assert.ok(hy < 0, 'top → top: the middle of the curve sits above the nodes');
  // with a manual curve, the chosen side still applies
  assert.match(linkPath(a, b, [0, 300], 'top', 'top'), /^M20,0 Q.* 220,0$/);
});

// ---- Effective shape: a style on any node turns it into a box ----
import { effectiveShape } from '../static/model.js';

test('effectiveShape: defaults per depth, box when styled, explicit shape wins', () => {
  const n = (extra = {}) => ({ shape: null, color: null, ...extra });
  assert.equal(effectiveShape(n(), 0), 'none');
  assert.equal(effectiveShape(n(), 1), 'pill');
  assert.equal(effectiveShape(n(), 2), 'rounded');
  assert.equal(effectiveShape(n(), 3), 'underline');
  assert.equal(effectiveShape(n({ borderColor: '#e5383b' }), 2), 'rounded');
  assert.equal(effectiveShape(n({ color: '#2f5bea' }), 3), 'rounded');
  assert.equal(effectiveShape(n({ fillNone: true }), 2), 'rounded');
  assert.equal(effectiveShape(n({ borderWidth: 'thick' }), 0), 'rounded');
  assert.equal(effectiveShape(n({ shape: 'underline', color: '#2f5bea' }), 2), 'underline');
  assert.equal(effectiveShape(n({ shape: 'underline' }), 2), 'underline');
  assert.equal(effectiveShape(n({ shape: 'cloud' }), 2), 'cloud');
  assert.equal(effectiveShape(n({ image: { id: 'x', w: 1, h: 1 } }), 2), 'rounded');
});

test('layout boxes carry the effective shape', () => {
  const { m, g1 } = sample('map');
  g1.borderColor = '#e5383b';
  const b = byId(layout(m, measure));
  assert.equal(b[g1.id].shape, 'rounded');
  assert.equal(b[m.root.id].shape, 'none');
});

// ---- Safety: markers only with a known type and a hexadecimal colour ----
import { markerShape } from '../static/model.js';

test('markerShape rejects unknown types and sanitizes colors', () => {
  assert.match(markerShape('arrow', '#e5383b'), /fill="#e5383b"/);
  assert.equal(markerShape('evil', '#e5383b'), null);
  assert.equal(markerShape('none', '#e5383b'), null);
  const bad = markerShape('dot', 'x"/><circle id="pwn"/><path d="');
  assert.ok(!bad.includes('pwn'), 'a malicious colour does not get into the markup');
  assert.match(bad, /fill="#22a559"/);
});

// ---- Resizing a node: fixed width and line wrapping ----
import { wrapLines } from '../static/model.js';

test('wrapLines breaks between CJK characters, which have no spaces', () => {
  const widthOf = (t) => t.length * 10;
  assert.deepEqual(wrapLines('計測登録から最初', 40, widthOf), ['計測登録', 'から最初']);
  // closing punctuation never starts a line; an opening bracket never ends one
  assert.deepEqual(wrapLines('あいう。えお', 30, widthOf), ['あい', 'う。え', 'お']);
  assert.deepEqual(wrapLines('あい「うえ」お', 30, widthOf), ['あい', '「う', 'え」お']);
  // Latin words stay whole inside mixed text, and the space between words is kept
  assert.deepEqual(wrapLines('MVP の範囲です', 50, widthOf), ['MVP の', '範囲です']);
});

test('wrapLines breaks words to fit the width and keeps long words whole', () => {
  const widthOf = (s) => s.length * 10;
  assert.deepEqual(wrapLines('um dois tres quatro', 90, widthOf), ['um dois', 'tres', 'quatro']);
  assert.deepEqual(wrapLines('curto', 200, widthOf), ['curto']);
  assert.deepEqual(wrapLines('palavragigante x', 50, widthOf), ['palavragigante', 'x']);
  assert.deepEqual(wrapLines('', 50, widthOf), ['']);
});

test('layout passes the node width to measure', () => {
  const { m, g1 } = sample('map');
  g1.width = 150;
  const seen = [];
  const res = layout(m, (n) => { seen.push(n.width); return { w: n.width ?? n.text.length * 8 + 16, h: n.width ? 44 : 20 }; });
  const b = byId(res)[g1.id];
  assert.deepEqual([b.w, b.h], [150, 44]);
  assert.ok(seen.includes(150));
});

// ---- Node image ----
test('layout passes the node image to measure', () => {
  const { m, g1 } = sample('map');
  g1.image = { id: 'a'.repeat(32) + '.png', w: 400, h: 200 };
  const res = layout(m, (n) => ({ w: n.image ? 216 : 50, h: n.image ? 136 : 20 }));
  const b = byId(res)[g1.id];
  assert.deepEqual([b.w, b.h], [216, 136]);
});

// ---- Comments: the icon inside the node takes up space ----
test('layout tells measure how many inline icons the node shows', () => {
  const { m, g1, g2 } = sample('map');
  g1.comments = [{ id: 'c1', text: 'oi', at: '2026-11-16T00:00:00Z' }];
  const res = layout(m, (n) => ({ w: 50 + 26 * (n.comments?.length ? 1 : 0), h: 20 }));
  const b = byId(res);
  assert.equal(b[g1.id].w, 76);
  assert.equal(b[g2.id].w, 50);
});

// ---- Link (URL) on a node ----
import { safeUrl } from '../static/model.js';

test('safeUrl accepts only http(s) and adds https:// when missing', () => {
  assert.equal(safeUrl('https://exemplo.com/a?b=1'), 'https://exemplo.com/a?b=1');
  assert.equal(safeUrl('http://localhost:3000'), 'http://localhost:3000/');
  assert.equal(safeUrl('  exemplo.com/docs '), 'https://exemplo.com/docs');
  assert.equal(safeUrl('javascript:alert(1)'), null);
  assert.equal(safeUrl('data:text/html,<b>x</b>'), null);
  assert.equal(safeUrl('ftp://arquivos.com'), null);
  assert.equal(safeUrl(''), null);
  assert.equal(safeUrl('não é url'), null);
});

// ---- Focus mode: layout from a branch ----
test('layout with a focus id draws only that branch, centered, keeping its color', () => {
  const { m, r1, l1, g1, g2 } = sample('map');
  for (const name of ['map', 'org', 'list']) {
    m.layout = name;
    const res = layout(m, measure, r1.id);
    assert.deepEqual(res.nodes.map(n => n.id).sort(), [r1.id, g1.id, g2.id].sort(), name);
    const b = byId(res);
    assert.equal(b[r1.id].depth, 0);
    assert.equal(b[r1.id].x + b[r1.id].w / 2, 0, `${name}: centred`);
    assert.equal(b[r1.id].color, r1.color, `${name}: branch colour`);
    assert.equal(b[g1.id].color, r1.color, `${name}: children inherit`);
    assert.equal(b[l1.id], undefined);
  }
});

// ---- Outline: indent / outdent ----
import { indentNode, outdentNode } from '../static/model.js';

test('indentNode moves a node under its previous sibling', () => {
  const { m, r1, g1, g2 } = sample('map');
  assert.equal(indentNode(m, g1.id), false, 'the first child does not indent');
  assert.equal(indentNode(m, g2.id), true);
  assert.deepEqual(r1.children.map(n => n.id), [g1.id]);
  assert.deepEqual(g1.children.map(n => n.id), [g2.id]);
});

test('outdentNode moves a node after its parent, one level up', () => {
  const { m, r1, l1, g1, g2 } = sample('map');
  assert.equal(outdentNode(m, r1.id), false, '1st level does not outdent');
  assert.equal(outdentNode(m, g1.id), true);
  const kids = m.root.children.map(n => n.id);
  assert.equal(kids[kids.indexOf(r1.id) + 1], g1.id, 'right after the old parent');
  assert.ok(g1.side && PALETTE.includes(g1.color), 'became 1st level: side and colour');
  assert.deepEqual(r1.children.map(n => n.id), [g2.id]);
});

// ---- Export: Markdown ----
import { toMarkdown } from '../static/model.js';

test('toMarkdown writes the root as title and branches as nested lists', () => {
  const { m, r1, g1 } = sample('map');
  m.root.text = 'Plano';
  g1.url = 'https://exemplo.com/';
  g1.text = 'Neto [um]';
  r1.collapsed = true;  // exports everything, even collapsed
  const md = toMarkdown(m);
  assert.equal(md, [
    '# Plano',
    '',
    '- Direita',
    '  - [Neto \\[um\\]](https://exemplo.com/)',
    '  - Neto dois',
    '- Esquerda',
    '- Outra',
    '',
  ].join('\n'));
});

// ---- Presentation ----
import { slides } from '../static/model.js';

test('slides: overview first, then one per main branch in order', () => {
  const { m, r1, l1, r2 } = sample('map');
  assert.deepEqual(slides(m), [null, r1.id, l1.id, r2.id]);
  assert.deepEqual(slides(newMap('x')), [null]);
});

// ---- Show this branch as (sub-layout inside the map) ----
test('branchLayout org draws a branch as an org chart inside the map', () => {
  const { m, r1, r2, g1, g2 } = sample('map');
  r1.branchLayout = 'org';
  const res = layout(m, measure);
  const b = byId(res);
  const root = b[m.root.id];
  assert.ok(b[r1.id].x >= root.x + root.w, 'still to the right of the root');
  assert.ok(b[g1.id].y >= b[r1.id].y + b[r1.id].h, 'children below');
  assert.ok(b[g1.id].x + b[g1.id].w <= b[g2.id].x, 'children side by side');
  assert.equal(b[g1.id].depth, 2, 'real depth');
  assert.equal(b[g1.id].kind, 'org');
  const inner = res.edges.find(e => e.to.id === g1.id), outer = res.edges.find(e => e.to.id === r1.id);
  assert.equal(inner.kind, 'org', 'inner line in the org-chart style');
  assert.equal(outer.kind ?? 'map', 'map');
  // the org-chart block does not invade the sibling below
  assert.ok(Math.max(b[g1.id].y + b[g1.id].h, b[g2.id].y + b[g2.id].h) <= b[r2.id].y);
});

test('branchLayout list on the left side stays left of the root', () => {
  const { m, l1 } = sample('map');
  const a = addChild(m, l1.id); a.text = 'Item A';
  const c = addChild(m, l1.id); c.text = 'Item B';
  l1.branchLayout = 'list';
  const b = byId(layout(m, measure));
  assert.ok(Math.max(b[l1.id].x + b[l1.id].w, b[a.id].x + b[a.id].w, b[c.id].x + b[c.id].w) <= b[m.root.id].x);
  assert.equal(b[a.id].x - b[l1.id].x, 32, 'list indent');
  assert.ok(b[c.id].y > b[a.id].y);
});

test('branchLayout is ignored when the whole map is not in map layout', () => {
  const { m, r1 } = sample('org');
  const plain = layout(m, measure).nodes.map(n => [n.id, n.x, n.y]);
  r1.branchLayout = 'list';
  assert.deepEqual(layout(m, measure).nodes.map(n => [n.id, n.x, n.y]), plain);
});

// ---- Clipboard ----
import { branchToText, textToBranches } from '../static/model.js';

test('branchToText and textToBranches round-trip an indented outline', () => {
  const b = { text: 'Raiz', children: [{ text: 'A', children: [{ text: 'A1', children: [] }] }, { text: 'B', children: [] }] };
  assert.equal(branchToText(b), 'Raiz\n  A\n    A1\n  B');
  const back = textToBranches(branchToText(b));
  const shape = (n) => [n.text, n.children.map(shape)];
  assert.deepEqual(back.map(shape), [shape(b)]);
  assert.deepEqual(textToBranches('- um\n\t* dois\n3. três\n\n').map(shape), [['um', [['dois', []]]], ['três', []]], 'bullets, tab, empty lines');
  assert.ok(back[0].id && back[0].children[0].id !== back[0].id, 'new topics with ids');
});

import { sanitizeBranch, isHex, hexColor, safeColor } from '../static/model.js';

test('safeUrl returns null for non-string input', () => {
  for (const v of [5, null, undefined, {}, ['https://a.com'], true]) assert.equal(safeUrl(v), null);
});

test('colour validators accept only hex strings', () => {
  assert.ok(isHex('#fff') && isHex('#2f5bea') && isHex('#2f5beacc'));
  for (const v of [5, null, undefined, 'red', 'url(https://attacker.example/p.gif)', '#12', ['#fff'], '#fff;x']) assert.equal(isHex(v), false);
  assert.equal(hexColor('url(x)'), null);
  assert.equal(safeColor(['#fff']), '#22a559');
  assert.equal(safeColor('currentColor'), 'currentColor');
});

test('sanitizeBranch keeps well-formed node icons and drops the rest', () => {
  const b = sanitizeBranch({ text: 'a', children: [], icons: [{ ch: '⭐', side: 'left' }, { ch: 5, side: 'right' }, { ch: '✅', side: 'up' }, 'x'] });
  assert.deepEqual(b.icons, [{ ch: '⭐', side: 'left' }]);
  assert.equal('icons' in sanitizeBranch({ text: 'a', children: [], icons: 'nope' }), false);
});

test('sanitizeBranch drops badly typed style fields and keeps the rest', () => {
  const b = sanitizeBranch({ text: 'a', children: [{ text: 'b', children: [], shape: 'rect', color: 5 }] });
  assert.deepEqual(b, { text: 'a', children: [{ text: 'b', children: [], shape: 'rect' }] });
  const id = 'a'.repeat(32) + '.png';
  const c = sanitizeBranch({
    text: 't', children: [], color: '#2f5bea', borderColor: 'url(https://attacker.example/p.gif)', lineColor: 'red', textColor: null,
    url: 5, width: '300', shape: {}, image: { id: '..' }, attachments: [null, { id, name: 'x' }], comments: 'oi', collapsed: true,
  });
  assert.deepEqual(c, { text: 't', children: [], color: '#2f5bea', textColor: null, attachments: [{ id, name: 'x' }], collapsed: true });
  assert.deepEqual(sanitizeBranch({ text: 't', children: [], image: { id, w: 1, h: 1 }, width: 120, url: 'a.com' }),
    { text: 't', children: [], image: { id, w: 1, h: 1 }, width: 120, url: 'a.com' });
});

test('layout and branchColor ignore colours that are not hex', () => {
  const kid = { id: 'k', text: 'k', color: 5, children: [{ id: 'g', text: 'g', color: 'url(x)', children: [] }] };
  const map = { layout: 'map', root: { id: 'r', text: 'r', color: 'url(x)', children: [kid] } };
  const { nodes } = layout(map, () => ({ w: 50, h: 20 }));
  assert.deepEqual(nodes.map(b => b.color), ['#222', '#222', '#222']);
  assert.equal(branchColor(map.root, 'g'), '#222');
});

test('toMarkdown writes the node icons around the text, by side', () => {
  const icons = [{ ch: '✅', side: 'left' }, { ch: '1️⃣', side: 'right' }, { ch: '⭐', side: 'left' }];
  const md = toMarkdown({ root: { text: 'T', icons: [{ ch: '🎯', side: 'right' }], children: [{ text: 'a', url: 'https://x.io/', icons, children: [] }, { text: 'b', icons: [{ ch: '<b>', side: 'left' }], children: [] }] } });
  assert.equal(md, '# T 🎯\n\n- ✅ ⭐ [a](https://x.io/) 1️⃣\n- \\<b\\> b\n');
});

test('toMarkdown escapes HTML and keeps each topic on one line', () => {
  const md = toMarkdown({ root: { text: 'T', children: [{ text: 'x\n\n<script>alert(2)</script>', children: [] }, { text: '![i](u) & 1', children: [] }] } });
  assert.equal(md, '# T\n\n- x \\<script\\>alert(2)\\</script\\>\n- \\!\\[i\\](u) \\& 1\n');
});

test('toMarkdown percent-encodes parentheses in a URL so it cannot leave the link target', () => {
  const md = toMarkdown({ root: { text: 'R', children: [{ text: 'T', url: 'https://x/)[click](javascript:alert(1))', children: [] }] } });
  assert.ok(md.includes('[T](https://x/%29[click]%28javascript:alert%281%29%29)'), md);
});

// ---- Multiple selection and groups ----
import { topLevel, removeNodes, moveNodes, addGroup, removeGroup, cleanGroups, groupBounds } from '../static/model.js';

test('topLevel drops the root and topics inside another selected branch, in document order', () => {
  const { m, r1, l1, r2, g1, g2 } = sample('map');
  assert.deepEqual(topLevel(m, [g2.id, r2.id, r1.id, m.root.id, g1.id]), [r1.id, r2.id]);
  assert.deepEqual(topLevel(m, [g2.id, l1.id, g1.id]), [g1.id, g2.id, l1.id]);
  assert.deepEqual(topLevel(m, ['nope']), []);
});

test('removeNodes deletes every selected branch and returns the parent of the first', () => {
  const { m, r1, l1, r2, g1, g2 } = sample('map');
  assert.equal(removeNodes(m, [g1.id, l1.id]), r1.id);
  assert.deepEqual(m.root.children.map(c => c.id), [r1.id, r2.id]);
  assert.deepEqual(r1.children.map(c => c.id), [g2.id]);
  assert.equal(removeNodes(m, [m.root.id]), null, 'the root never goes');
});

test('moveNodes moves the selected branches together, in order, all or nothing', () => {
  const { m, r1, l1, r2, g1, g2 } = sample('map');
  assert.equal(moveNodes(m, [g2.id, g1.id], r2.id, 0), true);
  assert.deepEqual(r2.children.map(c => c.id), [g1.id, g2.id], 'document order is kept');
  assert.deepEqual(r1.children, []);
  // reordering inside the same parent: the two land together after the third
  const g3 = addChild(m, r2.id);
  assert.equal(moveNodes(m, [g1.id, g2.id], r2.id, 3), true);
  assert.deepEqual(r2.children.map(c => c.id), [g3.id, g1.id, g2.id]);
  // a target inside one of the moved branches refuses the whole move
  assert.equal(moveNodes(m, [l1.id, r2.id], g3.id, 0), false);
  assert.deepEqual(m.root.children.map(c => c.id), [r1.id, l1.id, r2.id]);
});

test('groups: created from 2+ existing topics, cleaned when topics vanish, removed by id', () => {
  const { m, r1, l1, g1 } = sample('map');
  assert.equal(addGroup(m, [r1.id]), null, 'one topic is not a group');
  assert.equal(addGroup(m, [r1.id, r1.id, 'nope']), null, 'duplicates and unknown ids do not count');
  const g = addGroup(m, [g1.id, l1.id, 'nope']);
  assert.deepEqual(g.nodes, [g1.id, l1.id]);
  removeNode(m, r1.id);  // takes g1 with it
  assert.deepEqual(m.groups.map(x => x.nodes), [[l1.id]], 'a vanished topic leaves the group');
  removeNode(m, l1.id);
  assert.deepEqual(m.groups, [], 'a group with no topics goes away');
  const g2 = addGroup(m, m.root.children.map(c => c.id).concat(m.root.id));
  assert.equal(removeGroup(m, g2.id), true);
  assert.equal(removeGroup(m, g2.id), false);
});

test('cleanGroups drops malformed groups and fields of the wrong type', () => {
  const { m, r1, l1 } = sample('map');
  m.groups = [null, { id: 'a', nodes: 'x' }, { id: 5, nodes: [r1.id, l1.id] }, { id: 'ok', nodes: [r1.id, l1.id, 7], color: 'red', label: 9 }];
  cleanGroups(m);
  assert.deepEqual(m.groups, [{ id: 'ok', nodes: [r1.id, l1.id] }]);
});

test('groupBounds encloses the visible branches of the members, or is null when none shows', () => {
  const { m, r1, l1, g1, g2 } = sample('map');
  const res = layout(m, measure), by = byId(res);
  const b = groupBounds(m, res.nodes, { id: 'g', nodes: [r1.id, l1.id] }, 10);
  assert.equal(b.x, by[l1.id].x - 10, 'left edge: the left topic');
  assert.equal(b.x + b.w, Math.max(by[g1.id].x + by[g1.id].w, by[g2.id].x + by[g2.id].w) + 10, 'right edge: the children of the right topic');
  r1.collapsed = true;
  const res2 = layout(m, measure);
  assert.equal(groupBounds(m, res2.nodes, { id: 'g', nodes: [g1.id, g2.id] }, 10), null, 'members hidden in a collapsed branch');
});

// ---- LLM assistant: operations on topics ----
import { aiSummary, aiChanges, aiApply } from '../static/model.js';

// Plan → (Research → Interviews), Product; named t1..t4 for the model
function aiMap() {
  const m = newMap('ai', 'Plan');
  const research = addChild(m, m.root.id); research.text = 'Research';
  const interviews = addChild(m, research.id); interviews.text = 'Interviews';
  const product = addChild(m, m.root.id); product.text = 'Product';
  return { m, research, interviews, product, ids: aiSummary(m).ids };
}
const texts = (n) => [n.text, ...n.children.map(texts)];

test('aiSummary sends only the texts, in reading order, and keeps the ids here', () => {
  const { m, research, interviews, product } = aiMap();
  research.url = 'https://x'; research.comments = [{ text: 'secret' }]; research.image = { id: 'f'.repeat(32) };
  const { tree, ids } = aiSummary(m);
  assert.deepEqual(tree, { text: 'Plan', children: [{ text: 'Research', children: [{ text: 'Interviews', children: [] }] }, { text: 'Product', children: [] }] });
  assert.deepEqual(ids, [m.root.id, research.id, interviews.id, product.id]);
  assert.equal(aiSummary(m, 2).ids.length, 2, 'a cap on how many topics are described');
  assert.deepEqual(aiSummary(m, 2).tree, { text: 'Plan', children: [{ text: 'Research', children: [] }] });
});

test('aiApply adds topics, also under topics named in the same answer', () => {
  const { m, ids } = aiMap();
  const did = aiApply(m, [
    { op: 'add', parent: 't1', text: '  Risks\n and   issues ', name: 'n1', color: '#e5383b', shape: 'cloud', icons: ['🔥', '💣', '⚠️'] },
    { op: 'add', parent: 'n1', text: 'Budget', name: 'n2' },
    { op: 'add', parent: 'n2', text: 'Overrun' },
    { op: 'add', parent: 't3', text: 'Five users' },
  ], ids, ['🔥', '⚠️']);
  assert.deepEqual([did.added, did.changed, did.deleted], [4, 0, 0]);
  assert.deepEqual(texts(m.root), ['Plan', ['Research', ['Interviews', ['Five users']]], ['Product'], ['Risks and issues', ['Budget', ['Overrun']]]]);
  const risks = m.root.children[2];
  assert.deepEqual([risks.color, risks.shape, risks.icons, did.first], ['#e5383b', 'cloud', [{ ch: '🔥', side: 'left' }, { ch: '⚠️', side: 'left' }], risks.id], 'only icons the app offers');
  assert.ok(risks.id !== 'n1' && ['left', 'right'].includes(risks.side), 'ids are made here, and a branch of the centre gets a side');
});

test('aiApply ignores what the server would never send but a forged answer could', () => {
  const { m, ids } = aiMap();
  const before = JSON.stringify(m);
  const forged = [
    { op: 'add', parent: 't9', text: 'x' }, { op: 'add', parent: 'n1', text: 'x' }, { op: 'add', parent: 't1', text: '   ' }, { op: 'add', parent: 't1', text: 5 },
    { op: 'add', parent: '__proto__', text: 'x' }, { op: 'update', id: 't9', text: 'x' }, { op: 'move', id: 't1', parent: 't2' }, { op: 'move', id: 't2', parent: 't3' },
    { op: 'delete', id: 't1' }, { op: 'delete', id: 'all' }, { op: 'link', from: 't2', to: 't2' }, { op: 'eval' }, null, 'x', 7,
  ];
  assert.equal(aiApply(m, forged, ids), null, 'nothing done');
  assert.equal(JSON.stringify(m), before, 'the map is untouched: no root delete, no move into its own branch');
  const did = aiApply(m, [{ op: 'add', parent: 't1', text: 'ok', id: 'evil', url: 'javascript:1', image: { id: 'x' }, children: [{ text: 'nested' }], color: 'red', shape: 'star', icons: 'x' }], ids);
  const n = m.root.children.at(-1);
  assert.deepEqual([did.added, n.text, n.children, 'url' in n, 'image' in n, n.shape, 'icons' in n, n.id === 'evil'], [1, 'ok', [], false, false, null, false, false]);
  assert.ok(/^#[0-9a-f]{6}$/i.test(n.color), 'an invalid colour leaves the colour the branch got from the palette');
});

test('aiApply updates, moves, deletes and links existing topics', () => {
  const { m, research, interviews, product, ids } = aiMap();
  m.links = [{ id: 'k1', from: interviews.id, to: product.id }];
  const did = aiApply(m, [
    { op: 'update', id: 't1', text: 'Launch plan' },
    { op: 'update', id: 't4', text: 'Product scope', shape: 'pill', icons: [] },
    { op: 'add', parent: 't1', text: 'Team', name: 'n1' },
    { op: 'move', id: 't3', parent: 'n1', index: 0 },
    { op: 'link', from: 't4', to: 'n1', label: ' builds ' },
    { op: 'delete', id: 't2' },
  ], ids);
  assert.deepEqual(texts(m.root), ['Launch plan', ['Product scope'], ['Team', ['Interviews']]]);
  assert.deepEqual([did.added, did.changed, did.deleted], [1, 3, 1], 'the centre, Product and the moved Interviews changed; Research was deleted');
  assert.deepEqual(m.links.map(k => [k.from, k.to, k.label]), [[interviews.id, product.id, undefined], [product.id, m.root.children[1].id, 'builds']]);
  assert.ok(!findNode(m.root, research.id));
});

test('aiApply counts a deleted branch whole and forgets what was made inside it', () => {
  const { m, ids } = aiMap();
  const did = aiApply(m, [{ op: 'add', parent: 't3', text: 'New under Interviews' }, { op: 'update', id: 't3', text: 'Talks' }, { op: 'delete', id: 't2' }], ids);
  assert.deepEqual([did.added, did.changed, did.deleted, did.first], [0, 0, 3, null]);
  assert.deepEqual(texts(m.root), ['Plan', ['Product']]);
});

test('aiChanges says how much of what exists an answer touches', () => {
  const { m, ids } = aiMap();
  const answer = [{ op: 'add', parent: 't1', text: 'x' }, { op: 'update', id: 't4', text: 'y' }, { op: 'move', id: 't3', parent: 't4' },
    { op: 'update', id: 't3', text: 'z' }, { op: 'delete', id: 't2' }, { op: 'delete', id: 't9' }, { op: 'delete', id: 't1' }];
  assert.deepEqual(aiChanges(m, answer, ids), { changed: 1, deleted: 2 }, 'Research goes with Interviews, which no longer counts as changed');
  assert.deepEqual(aiChanges(m, [{ op: 'add', parent: 't1', text: 'x' }, { op: 'link', from: 't2', to: 't4' }], ids), { changed: 0, deleted: 0 }, 'adding asks nothing');
  assert.deepEqual(aiChanges(m, [{ op: 'update', id: 't1', text: 'New name' }], ids, ['Plan']), { changed: 0, deleted: 0 }, 'naming a centre that still has a placeholder name');
  assert.deepEqual(aiChanges(m, [{ op: 'update', id: 't1', text: 'New name' }], ids, ['Central topic']), { changed: 1, deleted: 0 }, 'a centre somebody named');
  // a model asked to build a map names the centre and often styles it in the same breath: still no question
  assert.deepEqual(aiChanges(m, [{ op: 'update', id: 't1', text: 'Sushi restaurant', color: '#ff0000', shape: 'cloud', icons: ['🍣'] }], ids, ['Plan']), { changed: 0, deleted: 0 });
  assert.deepEqual(aiChanges(m, [{ op: 'update', id: 't1', color: '#ff0000' }], ids, ['Plan']), { changed: 0, deleted: 0 }, 'styling a centre nobody named yet');
  assert.deepEqual(aiChanges(m, [{ op: 'update', id: 't1', text: 'New', color: '#ff0000' }], ids, ['Central topic']), { changed: 1, deleted: 0 }, 'a centre somebody named is asked about, whatever changes');
  assert.deepEqual(aiChanges(m, [{ op: 'update', id: 't2', text: 'x' }], ids, ['Research']), { changed: 1, deleted: 0 }, 'only the centre has a placeholder name');
});

test('a request about one topic sends its branch and reaches nothing else', () => {
  const { m, research, interviews, product } = aiMap();
  const five = addChild(m, interviews.id); five.text = 'Five users';
  const { tree, ids, path } = aiSummary(m, 1500, interviews.id);
  assert.deepEqual([tree, ids, path], [{ text: 'Interviews', children: [{ text: 'Five users', children: [] }] }, [interviews.id, five.id], ['Plan', 'Research']]);
  assert.equal(aiSummary(m, 1500, m.root.id).path, undefined, 'asked from the centre, it is the whole map');
  assert.equal(aiSummary(m, 1500, 'missing').ids.length, 5, 'an unknown topic falls back to the whole map');
  // in the branch t1 is Interviews and t2 is Five users: Research and Product have no name the model could use
  const before = [research.text, product.text];
  assert.deepEqual(aiChanges(m, [{ op: 'delete', id: 't1' }, { op: 'move', id: 't1', parent: 't2' }, { op: 'update', id: 't1', text: 'Talks' }, { op: 'delete', id: 't2' }], ids), { changed: 1, deleted: 1 });
  const did = aiApply(m, [
    { op: 'delete', id: 't1' }, { op: 'move', id: 't1', parent: 't2' }, { op: 'update', id: 't3', text: 'x' }, { op: 'delete', id: 't4' },
    { op: 'update', id: 't1', text: 'Talks' }, { op: 'add', parent: 't1', text: 'Script', name: 'n1' }, { op: 'add', parent: 'n1', text: 'Questions' }, { op: 'delete', id: 't2' },
  ], ids);
  assert.deepEqual([did.added, did.changed, did.deleted], [2, 1, 1]);
  assert.deepEqual(texts(m.root), ['Plan', ['Research', ['Talks', ['Script', ['Questions']]]], ['Product']], 'the topic stays where it was; only its branch changed');
  assert.deepEqual([research.text, product.text], before);
});
