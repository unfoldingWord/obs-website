// Open Bible Stories 1, "The Creation", as a pop-up papercraft film: a pilot.
//
// One printed world that starts dark and empty and pops up day by day, timed to the unfoldingWord English narration
// (assets/narration.mp3, v6). Each of the story's 16 frames is one shot (or two) of the same diorama; the times
// below come from a word-level alignment of that recording (see README.md). The harness, the kit in lib/ and the
// countryside painters in examples/ are from github.com/xikhar/papercraft (MIT); everything in THIS file is the pilot.
//
// PAPER SPEC
// BRIEF    Genesis 1-2 as told in OBS 1: darkness over water, light, sky, land and seas, plants, sun moon and stars,
//          fish and birds, land animals, Adam from the soil, the garden and its two trees, Eve, the seventh-day rest.
//          Storyboard: the 16 OBS frames (one shot each). No depiction of God: his acts are shown by what appears.
// SUBJECT  a world that is literally unfolded: everything rises out of a flat printed page on the word that names it
// STOCK    cream cardstock for the pieces, a watercolour-washed ground, quiet fibre
// PALETTE  sea #3f7d8f / deep #2b5c70 / foam #eef0e2; sand #e2cf9f; land wash #c3c08f #d2c99c; greens #6f9a4e #4f7f45
//          #93ad5a; trunk #7a4a2c; rock #b39874; mountain #8d8a76; sun #f2b441; moon #f1e5b0; accent pink #d6556b,
//          kindle #e59d33, plum #7d4f9a; ink #2e2418; shadow tint warm amber by day, navy at night
// LIGHT    key warm #ffdcb2 from the left-front, 50 deg up; a 'void' mood (dim navy) until "Let there be light";
//          golden for the sun, night for the moon and stars, dusk for Adam's sleep, golden for the seventh day
// LENS     harness lens (fov ~28), pitch 38-52, focus on the shot's subject
// FORMAT   1280x720 16:9, 24 fps output posed on twos (12 poses/s, the stop-motion option), 260 s, stereo AAC
// GROUND   sea to the west, a torn sand coast, washed land to the east with a red-brown soil patch and a lake
// LAYOUT   the coastline is the leading line; mountains north-east (the sun rises behind them); the garden in the
//          middle of the land; plains east; the lake south-east
// MOTION   staggered waves of rises on the narration's words; folds for the sun setting and Adam's sleep; slow
//          continuous camera moves between shot keys (no cuts)
// LIFE     mist over the dark water, butterflies at the flowers, birds crossing, cloud shadows, grazing animals,
//          petals at the blessing
// SOUND    narration leads; felt piano score, harp flourishes on the acts, bells on each new day; paper flaps; sea
// QA       a still of every frame at 1280x720; contact sheet against the OBS storyboard
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { layeredCard } from 'papercraft/lib/paperkit-3d.js';
import * as EX from 'papercraft/examples/countryside.js';
import { createLife } from 'papercraft/lib/paper-life.js';
import { polarCameraPos, checkContinuity } from 'papercraft/lib/paper-motion.js';
import { renderScoreOffline } from 'papercraft/lib/paper-music.js';
import { createHarness, MOODS } from './harness.js';

// ---- 0. the narration's clock (seconds into assets/narration.mp3) -----------------------------------------------
export const FRAMES = [9.0, 28.6, 46.3, 58.1, 74.3, 86.1, 105.7, 122.9, 140.3, 150.2, 164.3, 183.0, 191.0, 200.3, 215.7, 235.9];
export const END = 260.0;
const W = {   // the words things rise on
  spirit: 25.9, light: 31.2, day1: 36.9, expanse: 50.4, expanse2: 53.5, sky: 57.0, dryLand: 63.8, earth: 66.7, seas: 68.7, good3: 72.2,
  trees: 78.1, plants: 78.7, happened: 80.4, lights: 89.9, sun: 92.0, moon: 92.9, stars: 93.9, mark: 98.3, day4: 98.6, night4: 99.3, good4: 103.6,
  living: 109.1, waters: 110.5, birds: 111.6, swims: 115.7, allBirds: 117.4, blessed5: 121.2, animals: 127.8, farm: 132.3, crawled: 133.9, wild: 135.9,
  humans: 142.5, rule: 146.7, soil: 151.1, formed: 152.0, breathed: 154.0, adam: 157.1, planted: 158.8, care: 162.7,
  twoTrees: 166.4, treeLife: 168.5, treeKnow: 170.0, alone: 186.7, noneAnimals: 188.0, sleep: 192.1, ribs: 195.8, woman: 197.7, brought: 198.7,
  atLast: 203.0, oneWith: 213.3, image: 217.8, blessed6: 219.5, children: 221.9, fill: 224.2, veryGood: 228.2, seventh: 236.6, finished: 238.6, rested: 245.9,
};

// ---- 1. palette: derived from this brief (a first garden by the sea, morning light) ------------------------------
const C = {
  ground: '#b4bc8a', wash: '#a9b682', washWarm: '#c4c493', sand: '#e2cf9f', sandDark: '#c9b07c',
  sea: '#3f7d8f', seaDeep: '#2b5c70', seaPale: '#6fa3ae', foam: '#eef0e2',
  soil: '#a4643f', soilDark: '#7c4428', lake: '#4f93a1',
  green: '#6f9a4e', greenDark: '#4f7f45', greenLight: '#93ad5a', olive: '#8a9645', sage: '#7fa38a',
  trunk: '#7a4a2c', rock: '#b39874', cliff: '#c08f62', mountain: '#8d8a76', mountainB: '#a49a7f',
  sun: '#f2b441', sunDeep: '#e08a2e', moon: '#f1e5b0', star: '#f7df8a', cloud: '#f3efe4', cloudShade: '#bfcbd6',
  pink: '#d6556b', kindle: '#e59d33', plum: '#7d4f9a', gold: '#f0c23c', cream: '#f4ead2', ink: '#2e2418',
  skin: '#b07850', skinLight: '#c48c62', hair: '#33221a', leaf: '#5d8a3c',
};

// ---- 2. world layout -------------------------------------------------------------------------------------------
const coastX = (z) => -9 + z * 0.16 + Math.sin(z * 0.11 + 0.6) * 3.2 + Math.sin(z * 0.23 + 1.9) * 1.6;   // sea west of it
const isSea = (x, z, m = 0) => x < coastX(z) - m;
const LAKE = { x: 27, z: 15, rx: 7.5, rz: 4.2 };
const inLake = (x, z, k = 1) => ((x - LAKE.x) / (LAKE.rx * k)) ** 2 + ((z - LAKE.z) / (LAKE.rz * k)) ** 2 < 1;
const SOIL = { x: 12, z: -1, r: 2.6 };
const ADAM = [11.6, -0.8], EVE = [14.2, -0.4];
const TREE_LIFE = [19.5, -12.5], TREE_KNOW = [26.5, -10.5];
const SUN_AT = [24, -56], MOON_AT = [-4, -55];

// moods: the harness's day + golden/dusk/night, and this film's 'void' (before the light)
const moods = {
  ...MOODS,
  void: { key: '#9aaae0', ki: 1.7, fill: '#6a7ab8', fi: 1.1, sky: '#3a4a8a', skyG: '#1a2048', si: 0.8, leak: '#1a2a68', wrap: 0.45,
    post: { exposure: 1.0, tint: [0.95, 0.98, 1.06], saturation: 0.8, haze: '#141c50', hazeStart: 30, hazeEnd: 110, hazeAmount: 0.45, vignette: 0.2, vignetteColor: '#060a24', shadowTint: '#0e1640', shadowLift: 0.03 } },
};

const H = createHarness({ ground: C.ground, bounds: { x0: -78, x1: 74, z0: -80, z1: 44 }, view: { pitch: 50, dist: 60, target: [-34, 0, -6] },
  autoOpen: false, roam: true, crossTurn: 34, moods, light: { leak: '#9a5a2c' } });
const { flags } = H;
let rnd = P2.rng(7);
const between = (a, b) => a + rnd() * (b - a);
const pick = (a) => a[Math.floor(rnd() * a.length)];
const D = P2.draw2;

// ---- 3. the printed ground ---------------------------------------------------------------------------------------
H.printGround(({ g, ppu, X, Z, rnd: r, washes, torn, band, drifts }) => {
  washes([C.wash, C.wash, C.washWarm, C.washWarm, P2.mix(C.wash, C.greenLight, 0.3)]);
  const B = H.bounds, rows = [];
  for (let z = B.z0 - 2; z <= B.z1 + 2; z += 1) rows.push(z);
  // the sea: everything west of the coast, a torn sand rim, the water, a deeper band offshore
  const sea = (off) => { const p = rows.map((z) => [coastX(z) + off, z]); return [[B.x0 - 4, B.z0 - 4], [coastX(B.z0 - 2) + off, B.z0 - 4], ...p, [coastX(B.z1 + 2) + off, B.z1 + 4], [B.x0 - 4, B.z1 + 4]]; };
  torn(sea(2.6), C.sand);
  torn(sea(1.2), P2.mix(C.sand, C.sandDark, 0.4));
  torn(sea(0), C.sea, 'rgba(240,240,226,0.5)');
  torn(sea(-6), P2.rgba(C.seaDeep, 0.55), 'rgba(0,0,0,0)');
  torn(sea(-20), P2.rgba(C.seaDeep, 0.5), 'rgba(0,0,0,0)');
  // ripples on the water: pale arcs, a few dark ones
  for (let k = 0; k < 1100; k++) {
    const z = B.z0 + r() * (B.z1 - B.z0), x = B.x0 + r() * (coastX(z) - 1.2 - B.x0); if (x > coastX(z) - 1) continue;
    const l = (0.6 + r() * 1.1) * ppu, pale = k % 3 !== 0;
    g.strokeStyle = pale ? P2.rgba(C.foam, 0.45) : P2.rgba(C.seaDeep, 0.5); g.lineWidth = (pale ? 0.09 : 0.08) * ppu;
    g.beginPath(); g.moveTo(X(x) - l / 2, Z(z)); g.quadraticCurveTo(X(x), Z(z) - 0.14 * ppu, X(x) + l / 2, Z(z)); g.stroke();
  }
  // foam along the shore
  for (let z = B.z0; z < B.z1; z += 0.35) { const x = coastX(z) - 0.4 - r() * 0.8; g.fillStyle = P2.rgba(C.foam, 0.75); g.beginPath(); g.ellipse(X(x), Z(z), 0.35 * ppu, 0.14 * ppu, 0, 0, 7); g.fill(); }
  // the lake, inland
  const lakePts = (k) => Array.from({ length: 44 }, (_, i) => { const a = i / 44 * Math.PI * 2, w = 1 + 0.07 * Math.sin(a * 3 + 1) + 0.05 * Math.sin(a * 5); return [LAKE.x + Math.cos(a) * LAKE.rx * k * w, LAKE.z + Math.sin(a) * LAKE.rz * k * w]; });
  torn(lakePts(1.14), C.sand); torn(lakePts(1.0), C.lake, 'rgba(240,240,226,0.4)'); torn(lakePts(0.55), P2.rgba(C.seaDeep, 0.4), 'rgba(0,0,0,0)');
  for (let k = 0; k < 90; k++) { const a = r() * 6.283, q = Math.sqrt(r()) * 0.85, x = LAKE.x + Math.cos(a) * LAKE.rx * q, z = LAKE.z + Math.sin(a) * LAKE.rz * q, l = (0.5 + r() * 0.8) * ppu;
    g.strokeStyle = P2.rgba(C.foam, 0.75); g.lineWidth = 0.1 * ppu; g.beginPath(); g.moveTo(X(x) - l / 2, Z(z)); g.quadraticCurveTo(X(x), Z(z) - 0.1 * ppu, X(x) + l / 2, Z(z)); g.stroke(); }
  // the soil Adam is formed from: a torn red-brown patch with darker clods
  const soilPts = (k) => Array.from({ length: 30 }, (_, i) => { const a = i / 30 * Math.PI * 2, w = 1 + 0.12 * Math.sin(a * 4 + 2); return [SOIL.x + Math.cos(a) * SOIL.r * 1.3 * k * w, SOIL.z + Math.sin(a) * SOIL.r * 0.8 * k * w]; });
  torn(soilPts(1), C.soil); torn(soilPts(0.6), P2.rgba(C.soilDark, 0.5), 'rgba(0,0,0,0)');
  for (let k = 0; k < 60; k++) { const a = r() * 6.283, q = Math.sqrt(r()) * 0.9, x = SOIL.x + Math.cos(a) * SOIL.r * 1.2 * q, z = SOIL.z + Math.sin(a) * SOIL.r * 0.7 * q;
    g.fillStyle = r() < 0.5 ? P2.rgba(C.soilDark, 0.6) : P2.rgba('#c98a5c', 0.6); g.beginPath(); g.ellipse(X(x), Z(z), 0.18 * ppu, 0.12 * ppu, r() * 3, 0, 7); g.fill(); }
  // a footpath of pale paper from the garden down to the lake
  const pathX = (z) => 19 + z * 0.35 + Math.sin(z * 0.2) * 1.6;
  torn(band(pathX, (z) => (z > -9 && z < 12 ? 0.9 : 0.0001)), P2.rgba('#efe2c0', 0.9));
  // grass ticks and tiny flowers in drifts, on land only
  drifts((x, y) => {
    const wx = B.x0 + x / ppu, wz = B.z0 + y / ppu; if (isSea(wx, wz, -2.5) || inLake(wx, wz, 1.2)) return;
    if (r() < 0.8) { g.strokeStyle = P2.rgba(r() < 0.5 ? '#6f8a4a' : '#93a35c', 0.7); g.lineWidth = 1.5; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (r() - 0.5) * 3, y - 5 - r() * 5); g.stroke(); }
    else { g.fillStyle = r() < 0.5 ? '#f3e6c8' : C.pink; for (let q = 0; q < 5; q++) { const t = q / 5 * 6.283; g.beginPath(); g.arc(x + Math.cos(t) * 2.2, y + Math.sin(t) * 2.2, 1.6, 0, 7); g.fill(); } }
  });
});

// ---- 4. the pieces: each kind returns [outline, print] --------------------------------------------------------------
const plainPaint = (c, { felt = 0.8, shade = 0.35 } = {}) => (P) => { P.gradient(P2.shade(c, 0.1), P2.shade(c, -0.1), 0.5); P.felt(felt); P.innerShade(P2.shade(c, -0.55), { alpha: shade, blurPx: 8 }); };
const peak = (w, h, lean = 0.15) => { const p = [[w / 2, 0]]; for (let i = 1; i < 28; i++) { const t = i / 28, x = w / 2 - t * w, k = Math.min(1, Math.abs(x / (w / 2) - lean)); p.push([x, h * (1 - Math.pow(k, 1.7)) * (0.95 + 0.05 * Math.sin(t * 11))]); } p.push([-w / 2, 0]); return p; };
const mound = (w, h, lobes = 7, depth = 0.18) => P2.shape.mound(rnd, { w, h, lobes, depth });
const tuft = (w, h, n) => P2.shape.mound(rnd, { w, h, lobes: n, depth: 0.42 });
// fruit printed on a crown as its own cut layer (the two trees of the garden, the garden's fruit trees)
const withFruit = (paint, color, n = 14, r0 = 0.045) => (P) => {
  paint(P);
  const { box, r } = P, cy0 = box.y0 + box.h * 0.36;
  P.layer((g) => { for (let i = 0; i < n; i++) { const a = r() * 6.283, q = Math.sqrt(r()) * 0.78, x = (box.x0 + box.x1) / 2 + Math.cos(a) * box.w * 0.42 * q, y = cy0 + (box.y1 - cy0) * (0.5 + Math.sin(a) * 0.42 * q);
    g.beginPath(); g.arc(x, y, box.w * r0 * (0.85 + r() * 0.3), 0, 7); g.fill(); } }, color, { depth: 0.7 });
  P.layer((g) => { for (let i = 0; i < n; i++) { const a = r() * 6.283, q = Math.sqrt(r()) * 0.7, x = (box.x0 + box.x1) / 2 + Math.cos(a) * box.w * 0.4 * q, y = cy0 + (box.y1 - cy0) * (0.5 + Math.sin(a) * 0.4 * q);
    g.beginPath(); g.arc(x, y, box.w * r0 * 0.35, 0, 7); g.fill(); } }, P2.mix(color, '#fff6d8', 0.55), { depth: 0.4, shadow: 0 });
};
const K = {
  wave: () => { const w = between(4.5, 7); return [P2.shape.waves(rnd, { w, h: between(1.3, 1.9), crests: Math.round(w / 1.6) }),
    (P) => { const { box } = P; P.gradient(C.seaPale, C.sea, 0); P.felt(0.5); P.layer((g) => { g.fillRect(box.x0 - 1, box.y1 - box.h * 0.28, box.w + 2, box.h); }, C.foam, { depth: 0.6 }); P.marks('wave', { color: C.seaDeep, alpha: 0.45, size: 0.12 }); }]; },
  cloud: () => { const w = between(7, 10), h = w * between(0.36, 0.44), stalkH = between(7, 10.5);
    const pts = P2.fromDrawing((g) => { const c = P2.shape.cloud(rnd, { w, h, puffs: 5 }); g.beginPath(); c.forEach(([x, y], i) => (i ? g.lineTo(x, y + stalkH) : g.moveTo(x, y + stalkH))); g.closePath(); g.fill(); D.rect(g, -0.18, 0, 0.36, stalkH + 0.5); }, { w: w + 0.4, h: stalkH + h + 0.4, name: 'cloud' });
    return [pts, (P) => { const { box, g } = P; P.fill(C.cloudShade); P.layer((gg) => { gg.fillRect(box.x0 - 1, box.y0 + (box.h * 0.66), box.w + 2, box.h); }, C.cloud, { rim: 0.6 });
      P.marks('scallop', { color: P2.shade(C.cloudShade, -0.15), alpha: 0.5, size: 0.06, region: { ...box, y0: box.y1 - box.h * 0.3 } });
      P.draw(() => { g.fillStyle = P2.shade(C.cloudShade, -0.25); g.fillRect(-0.14, box.y0, 0.28, box.h * 0.66); }); P.innerShade(P2.shade(C.cloudShade, -0.5), { alpha: 0.3, blurPx: 10 }); }]; },
  cliff: (k) => { const w = between(6, 9), h = between(3.2, 4.6) * (1 - k * 0.18); return [P2.roughen(peak(w, h, 0.05), rnd), EX.paintCliff({ earth: P2.shade(C.cliff, -0.12 + k * 0.1), grass: C.greenLight })]; },
  hill: (k, col = C.greenLight) => [P2.roughen(peak(10 - k * 1.6, 7 - k * 1.5), rnd), EX.paintHill({ ground: P2.shade(col, -0.18 + k * 0.12), accent: C.cream, ink: C.ink })],
  mountain: (k) => { const w = between(12, 16), h = between(8, 11.5) * (1 - k * 0.2); return [P2.roughen(peak(w, h, between(-0.2, 0.2)), rnd), (P) => { EX.paintHill({ ground: P2.shade(k % 2 ? C.mountainB : C.mountain, -0.12 + k * 0.1), accent: C.cream, ink: C.ink })(P);
    const { box } = P; P.layer((g) => { g.beginPath(); g.moveTo(box.x0, box.y1 - box.h * 0.22); for (let i = 0; i <= 10; i++) g.lineTo(box.x0 + box.w * i / 10, box.y1 - box.h * (0.2 + 0.06 * Math.sin(i * 2.1))); g.lineTo(box.x1, box.y1 + 1); g.lineTo(box.x0, box.y1 + 1); g.fill(); }, '#ece4d0', { depth: 0.8 }); }]; },
  rock: () => { const w = between(2.4, 4); return [P2.roughen(mound(w, w * 0.55, 4, 0.1), rnd), EX.paintRock({ stone: C.rock, ink: C.ink })]; },
  tree: (leaf = pick([C.green, C.greenDark, C.olive, C.greenLight])) => { const h = between(7, 9.5), w = h * between(0.74, 0.86); return [P2.roughen(EX.shape.tree(rnd, { w, h, lobes: 7 + Math.floor(rnd() * 3), canopy: 0.74, trunk: 0.24 }), rnd), EX.paintTree({ leaf, trunk: C.trunk, ink: C.ink, accents: [P2.mix(leaf, '#f0e8b0', 0.45), P2.shade(leaf, -0.25)] }, { trunkTop: 0.26, berries: 0 })]; },
  fruitTree: (fruit = pick([C.kindle, C.pink, C.gold])) => { const h = between(6, 7.5), w = h * between(0.8, 0.9); return [P2.roughen(EX.shape.tree(rnd, { w, h, lobes: 8, canopy: 0.7, trunk: 0.24 }), rnd), withFruit(EX.paintTree({ leaf: pick([C.green, C.greenDark]), trunk: C.trunk, ink: C.ink, accents: [C.greenLight, P2.shade(C.greenDark, -0.2)] }, { trunkTop: 0.3, berries: 0 }), fruit, 14, 0.05)]; },
  palm: () => { const h = between(8, 10);
    return [P2.fromDrawing((g) => { for (let i = 0; i < 6; i++) D.rect(g, -0.28 + i * 0.03, i * h * 0.12, 0.56 - i * 0.05, h * 0.14, 0.1);
      for (let i = 0; i < 7; i++) { const a = Math.PI * (0.08 + i * 0.14); P2.fillLeaf(g, 0, h * 0.78, h * 0.36, a, 0.22); } }, { w: h * 0.85, h: h * 1.05, name: 'palm' }),
    (P) => { const { box } = P; P.parts((g, ink) => { g.fillStyle = ink(C.trunk); for (let i = 0; i < 6; i++) D.rect(g, -0.28 + i * 0.03, i * h * 0.12, 0.56 - i * 0.05, h * 0.14, 0.1);
      g.fillStyle = ink(C.greenDark); for (let i = 0; i < 7; i += 2) { const a = Math.PI * (0.08 + i * 0.14); P2.fillLeaf(g, 0, h * 0.78, h * 0.36, a, 0.22); }
      g.fillStyle = ink(C.green); for (let i = 1; i < 7; i += 2) { const a = Math.PI * (0.08 + i * 0.14); P2.fillLeaf(g, 0, h * 0.78, h * 0.34, a, 0.2); }
      g.fillStyle = ink(C.kindle); for (const dx of [-0.25, 0.05, 0.3]) D.ell(g, dx, h * 0.74, 0.22, 0.26);
      g.fillStyle = ink(P2.shade(C.trunk, -0.3), 'print'); for (let i = 1; i < 6; i++) D.rect(g, -0.25, i * h * 0.12, 0.5, 0.06); }); P.innerShade(P2.shade(C.greenDark, -0.5), { alpha: 0.3, blurPx: 8 }); void box; }]; },
  bush: (leaf = pick([C.greenDark, C.sage, C.olive])) => { const w = between(3.6, 5); return [P2.roughen(mound(w, w * 0.6, 8, 0.14), rnd), EX.paintBush({ leaf, accents: [pick([C.gold, C.cream, C.pink]), P2.mix(leaf, '#f0e8b0', 0.4)] }, { bands: 2 })]; },
  flowers: (c = pick([C.pink, C.kindle, C.gold, C.plum])) => [P2.roughen(mound(between(3.6, 5), 1.8, 11, 0.25), rnd), EX.paintBush({ leaf: '#6f8f5a', accents: [c, '#f6ead2'] }, { bands: 0, flowers: true, motifs: false })],
  lily: (c = pick([C.pink, C.plum, C.kindle])) => [P2.fromDrawing((g) => { D.rect(g, -0.07, 0, 0.14, 2.2); for (const a of [-0.6, 0.6]) P2.fillLeaf(g, 0, 0.2, 1.3, Math.PI / 2 + a, 0.3); D.ell(g, 0, 2.4, 0.55, 0.42); }, { w: 2.6, h: 3.0, name: 'lily' }),
    (P) => P.parts((g, ink) => { g.fillStyle = ink(C.green); D.rect(g, -0.07, 0, 0.14, 2.2); for (const a of [-0.6, 0.6]) P2.fillLeaf(g, 0, 0.2, 1.3, Math.PI / 2 + a, 0.3);
      g.fillStyle = ink(c); D.ell(g, 0, 2.4, 0.55, 0.42); g.fillStyle = ink(P2.mix(c, '#fff0e0', 0.45)); D.ell(g, 0, 2.48, 0.3, 0.24); g.fillStyle = ink(C.gold, 'print'); D.ell(g, 0, 2.5, 0.09, 0.09); })],
  tuft: () => [tuft(3, 2.2, 7), EX.paintBush({ leaf: '#8f9c5c' }, { bands: 2, flowers: false, motifs: false })],
  reeds: () => [tuft(2.6, 3.4, 9), EX.paintBush({ leaf: '#7d8f4f' }, { bands: 1, flowers: false, motifs: false })],
  // a sun on a tall paper stalk: rising on its hinge it climbs over the mountains
  sun: () => { const stalk = 14, R = 4.6;
    return [P2.fromDrawing((g) => { const p = P2.shape.radial(rnd, { rx: R, ry: R, lobes: 16, depth: 0.16, spiky: true }); g.beginPath(); p.forEach(([x, y], i) => (i ? g.lineTo(x, y + stalk) : g.moveTo(x, y + stalk))); g.closePath(); g.fill(); D.rect(g, -0.3, 0, 0.6, stalk); }, { w: R * 2.4, h: stalk + R * 1.2, name: 'sun' }),
      (P) => { const { g, box } = P; P.fill(C.sunDeep); P.draw(() => { g.fillStyle = P2.shade(C.trunk, 0.1); g.fillRect(-0.3, box.y0, 0.6, stalk - R * 0.9); });
        P.layer((gg) => { gg.beginPath(); gg.arc(0, stalk, R * 0.8, 0, 7); gg.fill(); }, C.sun, { rim: 0.5 });
        P.layer((gg) => { gg.beginPath(); gg.arc(0, stalk, R * 0.55, 0, 7); gg.fill(); }, '#f8d36a', { depth: 0.8 });
        P.layer((gg) => { for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; gg.beginPath(); gg.ellipse(Math.cos(a) * R * 0.35, stalk + Math.sin(a) * R * 0.35, R * 0.09, R * 0.05, a, 0, 7); gg.fill(); } }, '#fbe7a8', { depth: 0.5, shadow: 0.5 }); }]; },
  moon: () => { const stalk = 13, R = 3.2;
    return [P2.fromDrawing((g) => { D.ell(g, 0, stalk, R, R); D.rect(g, -0.25, 0, 0.5, stalk); }, { w: R * 2.4, h: stalk + R * 1.3, name: 'moon' }),
      (P) => { const { g, box } = P; P.fill(C.moon); P.felt(0.8); P.draw(() => { g.fillStyle = '#5a4a3a'; g.fillRect(-0.25, box.y0, 0.5, stalk - R * 0.95); });
        P.layer((gg) => { for (const [x, y, r] of [[-1.2, 0.9, 0.8], [1.0, -0.6, 1.0], [0.6, 1.6, 0.45], [-0.6, -1.5, 0.55]]) { gg.beginPath(); gg.arc(x, stalk + y, r, 0, 7); gg.fill(); } }, P2.shade(C.moon, -0.12), { depth: 0.6 });
        P.innerShade('#8a7a50', { alpha: 0.35, blurPx: 10 }); }]; },
  star: () => { const stalk = between(7, 14), R = between(0.9, 1.4);
    return [P2.fromDrawing((g) => { const p = []; for (let i = 0; i < 10; i++) { const a = Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? R * 0.45 : R; p.push([Math.cos(a) * r, stalk + Math.sin(a) * r]); } D.poly(g, p); D.rect(g, -0.09, 0, 0.18, stalk); }, { w: R * 2.4, h: stalk + R * 1.3, name: 'star' }),
      (P) => { const { g, box } = P; P.fill(C.star); P.draw(() => { g.fillStyle = '#4a3c2c'; g.fillRect(-0.1, box.y0, 0.2, stalk - R * 0.4); }); P.innerShade(C.kindle, { alpha: 0.4, blurPx: 6 }); }]; },
  // fish leaping from the water: a body arc, a tail, a fin; cut with a splash at its foot so it stands on the water
  fish: (c = pick([C.kindle, '#d0704a', C.gold, '#7aa6b8'])) => { const s = between(2.6, 3.3);
    return P2.drawnPiece((g, ink) => {
      g.fillStyle = ink(C.foam); D.ell(g, 0, 0.14 * s, 0.5 * s, 0.13 * s);
      g.fillStyle = ink(c); D.ell(g, 0.05 * s, 0.72 * s, 0.24 * s, 0.5 * s, 0.5);
      D.poly(g, [[-0.22 * s, 0.32 * s], [-0.5 * s, 0.16 * s], [-0.34 * s, 0.5 * s]]);
      D.rect(g, -0.08 * s, 0.1 * s, 0.14 * s, 0.4 * s, 0.05 * s);
      g.fillStyle = ink(P2.shade(c, -0.2)); D.poly(g, [[0.0, 0.78 * s], [-0.32 * s, 0.9 * s], [-0.12 * s, 0.62 * s]]);
      g.fillStyle = ink(P2.mix(c, '#fff4dc', 0.5)); D.ell(g, 0.12 * s, 0.7 * s, 0.1 * s, 0.32 * s, 0.5);
      g.fillStyle = ink(C.ink, 'print'); D.ell(g, 0.26 * s, 1.02 * s, 0.035 * s, 0.035 * s);
      g.fillStyle = ink(P2.shade(c, -0.35), 'print'); for (let i = 0; i < 3; i++) D.ell(g, (0.0 + i * 0.07) * s, (0.5 + i * 0.12) * s, 0.04 * s, 0.1 * s, 0.5);
    }, { w: 1.5 * s, h: 1.45 * s, name: 'fish' }); },
  gull: () => { const stalk = between(6, 9), s = 1.6;
    return P2.drawnPiece((g, ink) => {
      g.fillStyle = ink('#5a4a3a'); D.rect(g, -0.06, 0, 0.12, stalk);
      g.fillStyle = ink('#f3eee2'); D.ell(g, 0, stalk + 0.2, 0.55 * s, 0.16 * s);
      D.poly(g, [[-0.1, stalk + 0.3], [-1.5 * s, stalk + 0.9 * s], [-0.6 * s, stalk + 0.15]]); D.poly(g, [[0.1, stalk + 0.3], [1.5 * s, stalk + 0.9 * s], [0.6 * s, stalk + 0.15]]);
      g.fillStyle = ink('#9aa6ae'); D.poly(g, [[-0.9 * s, stalk + 0.55 * s], [-1.5 * s, stalk + 0.9 * s], [-1.1 * s, stalk + 0.5 * s]]); D.poly(g, [[0.9 * s, stalk + 0.55 * s], [1.5 * s, stalk + 0.9 * s], [1.1 * s, stalk + 0.5 * s]]);
      g.fillStyle = ink(C.kindle, 'print'); D.poly(g, [[0.55 * s, stalk + 0.22], [0.78 * s, stalk + 0.18], [0.55 * s, stalk + 0.12]]);
    }, { w: 3.4 * s, h: stalk + 1.8 * s, name: 'gull' }); },
  heron: () => { const s = 3.2;
    return P2.drawnPiece((g, ink) => {
      g.fillStyle = ink('#4a3a2c'); D.rect(g, -0.05 * s, 0, 0.03 * s, 0.4 * s); D.rect(g, 0.04 * s, 0, 0.03 * s, 0.4 * s);
      g.fillStyle = ink('#8fa0b0'); D.ell(g, 0, 0.5 * s, 0.2 * s, 0.12 * s, -0.3); D.poly(g, [[-0.18 * s, 0.5 * s], [-0.36 * s, 0.4 * s], [-0.16 * s, 0.6 * s]]);
      D.rect(g, 0.08 * s, 0.52 * s, 0.05 * s, 0.32 * s, 0.02 * s); D.ell(g, 0.13 * s, 0.86 * s, 0.07 * s, 0.05 * s);
      g.fillStyle = ink('#c7d0d6'); D.ell(g, 0.03 * s, 0.53 * s, 0.12 * s, 0.07 * s, -0.3);
      g.fillStyle = ink(C.kindle); D.poly(g, [[0.18 * s, 0.87 * s], [0.38 * s, 0.84 * s], [0.18 * s, 0.84 * s]]);
      g.fillStyle = ink('#2e3440', 'print'); D.ell(g, 0.15 * s, 0.875 * s, 0.012 * s, 0.012 * s); D.rect(g, 0.1 * s, 0.88 * s, 0.1 * s, 0.015 * s);
    }, { w: 0.9 * s, h: 1.0 * s, name: 'heron' }); },
  flamingo: () => { const s = 4.6;
    return P2.drawnPiece((g, ink) => {
      g.fillStyle = ink('#c4566a'); D.rect(g, -0.02 * s, 0, 0.025 * s, 0.45 * s);
      g.fillStyle = ink('#e88a96'); D.ell(g, 0, 0.55 * s, 0.17 * s, 0.11 * s, -0.2); D.poly(g, [[-0.14 * s, 0.55 * s], [-0.3 * s, 0.5 * s], [-0.12 * s, 0.62 * s]]);
      D.rect(g, 0.1 * s, 0.55 * s, 0.04 * s, 0.34 * s, 0.02 * s); D.ell(g, 0.14 * s, 0.9 * s, 0.06 * s, 0.045 * s);
      g.fillStyle = ink('#f2b2b8'); D.ell(g, 0.02 * s, 0.57 * s, 0.1 * s, 0.06 * s, -0.2);
      g.fillStyle = ink('#2e2418'); D.poly(g, [[0.18 * s, 0.9 * s], [0.27 * s, 0.84 * s], [0.18 * s, 0.86 * s]]);
      g.fillStyle = ink('#2e2418', 'print'); D.ell(g, 0.15 * s, 0.91 * s, 0.01 * s, 0.01 * s);
      g.fillStyle = ink(C.foam); D.ell(g, 0, 0.03 * s, 0.14 * s, 0.03 * s);
    }, { w: 0.8 * s, h: 1.0 * s, name: 'flamingo' }); },
};

// land animals, drawn facing +x, standing on y = 0; each [pts, paint]
const A = {
  lion: (mane = true) => { const s = 2.8, coat = '#c98f45', dark = '#7a4a22';
    return P2.drawnPiece((g, ink) => {
      g.fillStyle = ink(coat); D.rect(g, -0.62 * s, 0.32 * s, 0.05 * s, 0.32 * s, 0.02 * s); D.ell(g, -0.62 * s, 0.32 * s, 0.05 * s, 0.07 * s);
      g.fillStyle = ink(P2.shade(coat, -0.12)); for (const x of [-0.42, 0.3]) D.rect(g, x * s, 0, 0.1 * s, 0.38 * s, 0.03 * s);
      g.fillStyle = ink(coat); D.ell(g, -0.05 * s, 0.48 * s, 0.55 * s, 0.22 * s); for (const x of [-0.3, 0.42]) D.rect(g, x * s, 0, 0.1 * s, 0.4 * s, 0.03 * s);
      if (mane) { g.fillStyle = ink(dark); D.ell(g, 0.45 * s, 0.68 * s, 0.26 * s, 0.3 * s); g.fillStyle = ink('#a8642e'); D.ell(g, 0.48 * s, 0.68 * s, 0.2 * s, 0.24 * s); }
      g.fillStyle = ink(P2.shade(coat, 0.08)); D.ell(g, 0.56 * s, 0.68 * s, 0.14 * s, 0.15 * s); D.ell(g, 0.66 * s, 0.62 * s, 0.09 * s, 0.07 * s);
      if (!mane) { D.ell(g, 0.5 * s, 0.79 * s, 0.05 * s, 0.05 * s); }
      g.fillStyle = ink(C.cream); D.ell(g, 0.68 * s, 0.6 * s, 0.06 * s, 0.04 * s);
      g.fillStyle = ink(C.ink, 'print'); D.ell(g, 0.6 * s, 0.72 * s, 0.018 * s, 0.022 * s); D.ell(g, 0.74 * s, 0.63 * s, 0.022 * s, 0.018 * s);
    }, { w: 1.7 * s, h: 1.05 * s, name: mane ? 'lion' : 'lioness' }); },
  gazelle: () => { const s = 2.6, coat = '#c99a5e';
    return P2.drawnPiece((g, ink) => {
      g.fillStyle = ink(P2.shade(coat, -0.12)); for (const x of [-0.3, 0.2]) D.rect(g, x * s, 0, 0.05 * s, 0.5 * s, 0.02 * s);
      g.fillStyle = ink(coat); D.ell(g, -0.04 * s, 0.6 * s, 0.38 * s, 0.15 * s); for (const x of [-0.22, 0.27]) D.rect(g, x * s, 0, 0.05 * s, 0.52 * s, 0.02 * s);
      D.poly(g, [[0.22 * s, 0.62 * s], [0.38 * s, 0.95 * s], [0.46 * s, 0.9 * s], [0.32 * s, 0.6 * s]]); D.ell(g, 0.46 * s, 0.94 * s, 0.1 * s, 0.07 * s, -0.3);
      g.fillStyle = ink('#3a2a1c'); D.poly(g, [[0.4 * s, 0.99 * s], [0.3 * s, 1.32 * s], [0.36 * s, 1.0 * s]]); D.poly(g, [[0.45 * s, 1.0 * s], [0.4 * s, 1.34 * s], [0.48 * s, 1.0 * s]]);
      g.fillStyle = ink(C.cream); D.ell(g, -0.04 * s, 0.53 * s, 0.3 * s, 0.06 * s);
      g.fillStyle = ink('#5a3a22', 'print'); D.rect(g, -0.3 * s, 0.57 * s, 0.55 * s, 0.025 * s);
      g.fillStyle = ink(C.ink, 'print'); D.ell(g, 0.47 * s, 0.97 * s, 0.015 * s, 0.015 * s);
    }, { w: 1.1 * s, h: 1.4 * s, name: 'gazelle' }); },
  giraffe: () => { const s = 6.5, coat = '#e0b060', spot = '#a8602e';
    return P2.drawnPiece((g, ink) => {
      g.fillStyle = ink(P2.shade(coat, -0.12)); for (const x of [-0.17, 0.1]) D.rect(g, x * s, 0, 0.035 * s, 0.38 * s, 0.01 * s);
      g.fillStyle = ink(coat); D.ell(g, -0.04 * s, 0.42 * s, 0.22 * s, 0.1 * s, 0.15); for (const x of [-0.12, 0.15]) D.rect(g, x * s, 0, 0.035 * s, 0.4 * s, 0.01 * s);
      D.poly(g, [[0.08 * s, 0.42 * s], [0.2 * s, 0.9 * s], [0.25 * s, 0.88 * s], [0.18 * s, 0.4 * s]]); D.ell(g, 0.27 * s, 0.9 * s, 0.07 * s, 0.035 * s, -0.25);
      g.fillStyle = ink(spot); D.rect(g, 0.2 * s, 0.94 * s, 0.012 * s, 0.04 * s); D.rect(g, 0.24 * s, 0.94 * s, 0.012 * s, 0.04 * s);
      g.fillStyle = ink(spot, 'print'); for (let i = 0; i < 16; i++) { const t = i / 16; D.ell(g, (-0.18 + (i % 5) * 0.08) * s, (0.38 + (i % 3) * 0.04) * s, 0.025 * s, 0.02 * s); D.ell(g, (0.1 + t * 0.1) * s, (0.46 + t * 0.4) * s, 0.018 * s, 0.022 * s); }
      g.fillStyle = ink(C.ink, 'print'); D.ell(g, 0.28 * s, 0.91 * s, 0.008 * s, 0.008 * s);
    }, { w: 0.82 * s, h: 1.05 * s, name: 'giraffe' }); },
  elephant: () => { const s = 4.2, coat = '#9a9488';
    return P2.drawnPiece((g, ink) => {
      g.fillStyle = ink(P2.shade(coat, -0.12)); for (const x of [-0.3, 0.12]) D.rect(g, x * s, 0, 0.12 * s, 0.4 * s, 0.03 * s);
      g.fillStyle = ink(coat); D.ell(g, -0.06 * s, 0.52 * s, 0.4 * s, 0.25 * s); for (const x of [-0.2, 0.22]) D.rect(g, x * s, 0, 0.12 * s, 0.42 * s, 0.03 * s);
      D.ell(g, 0.36 * s, 0.62 * s, 0.17 * s, 0.17 * s); D.rect(g, 0.44 * s, 0.12 * s, 0.07 * s, 0.5 * s, 0.03 * s);
      g.fillStyle = ink(P2.shade(coat, -0.18)); D.ell(g, 0.27 * s, 0.6 * s, 0.13 * s, 0.17 * s);
      g.fillStyle = ink(C.cream); D.poly(g, [[0.42 * s, 0.5 * s], [0.56 * s, 0.42 * s], [0.44 * s, 0.46 * s]]);
      g.fillStyle = ink(C.ink, 'print'); D.ell(g, 0.42 * s, 0.68 * s, 0.014 * s, 0.014 * s);
    }, { w: 1.1 * s, h: 0.85 * s, name: 'elephant' }); },
  sheep: () => { const s = 1.9, wool = '#f1ead8';
    return P2.drawnPiece((g, ink) => {
      g.fillStyle = ink('#3a2e26'); for (const x of [-0.28, -0.1, 0.12, 0.28]) D.rect(g, x * s, 0, 0.07 * s, 0.35 * s, 0.02 * s);
      g.fillStyle = ink(wool); for (const [x, y, r] of [[-0.25, 0.5, 0.2], [0, 0.56, 0.24], [0.22, 0.5, 0.2], [-0.1, 0.42, 0.2], [0.12, 0.42, 0.2]]) D.ell(g, x * s, y * s, r * s, r * 0.85 * s);
      g.fillStyle = ink('#3a2e26'); D.ell(g, 0.45 * s, 0.6 * s, 0.11 * s, 0.13 * s); D.ell(g, 0.36 * s, 0.68 * s, 0.07 * s, 0.035 * s, 0.4);
      g.fillStyle = ink(C.cream, 'print'); D.ell(g, 0.48 * s, 0.63 * s, 0.018 * s, 0.018 * s);
    }, { w: 1.2 * s, h: 0.95 * s, name: 'sheep' }); },
  cow: () => { const s = 2.6, coat = '#a8683e';
    return P2.drawnPiece((g, ink) => {
      g.fillStyle = ink(P2.shade(coat, -0.15)); for (const x of [-0.32, 0.22]) D.rect(g, x * s, 0, 0.07 * s, 0.38 * s, 0.02 * s);
      g.fillStyle = ink(coat); D.rect(g, -0.4 * s, 0.32 * s, 0.78 * s, 0.32 * s, 0.12 * s); for (const x of [-0.24, 0.3]) D.rect(g, x * s, 0, 0.07 * s, 0.4 * s, 0.02 * s);
      D.rect(g, -0.44 * s, 0.42 * s, 0.04 * s, 0.2 * s, 0.02 * s); D.ell(g, 0.44 * s, 0.58 * s, 0.13 * s, 0.11 * s, -0.3);
      g.fillStyle = ink(C.cream); D.ell(g, -0.08 * s, 0.52 * s, 0.14 * s, 0.09 * s); D.ell(g, 0.53 * s, 0.53 * s, 0.07 * s, 0.05 * s); D.poly(g, [[0.38 * s, 0.68 * s], [0.34 * s, 0.78 * s], [0.42 * s, 0.68 * s]]);
      g.fillStyle = ink(C.ink, 'print'); D.ell(g, 0.45 * s, 0.62 * s, 0.015 * s, 0.015 * s);
    }, { w: 1.3 * s, h: 0.9 * s, name: 'cow' }); },
  donkey: () => { const s = 2.3, coat = '#8c8278';
    return P2.drawnPiece((g, ink) => {
      g.fillStyle = ink(P2.shade(coat, -0.15)); for (const x of [-0.3, 0.2]) D.rect(g, x * s, 0, 0.07 * s, 0.42 * s, 0.02 * s);
      g.fillStyle = ink(coat); D.ell(g, -0.04 * s, 0.55 * s, 0.36 * s, 0.17 * s); for (const x of [-0.22, 0.27]) D.rect(g, x * s, 0, 0.07 * s, 0.45 * s, 0.02 * s);
      D.poly(g, [[0.2 * s, 0.6 * s], [0.38 * s, 0.86 * s], [0.48 * s, 0.82 * s], [0.32 * s, 0.55 * s]]); D.ell(g, 0.48 * s, 0.82 * s, 0.13 * s, 0.07 * s, -0.4);
      D.poly(g, [[0.38 * s, 0.82 * s], [0.33 * s, 1.08 * s], [0.44 * s, 0.84 * s]]); D.poly(g, [[0.43 * s, 0.82 * s], [0.43 * s, 1.08 * s], [0.5 * s, 0.82 * s]]);
      g.fillStyle = ink(C.cream); D.ell(g, 0.56 * s, 0.77 * s, 0.06 * s, 0.045 * s, -0.4); D.ell(g, -0.04 * s, 0.46 * s, 0.25 * s, 0.06 * s);
      g.fillStyle = ink('#3a3028', 'print'); D.rect(g, 0.2 * s, 0.7 * s, 0.15 * s, 0.02 * s); D.ell(g, 0.47 * s, 0.86 * s, 0.015 * s, 0.015 * s);
    }, { w: 1.2 * s, h: 1.15 * s, name: 'donkey' }); },
  tortoise: () => { const s = 1.4;
    return P2.drawnPiece((g, ink) => {
      g.fillStyle = ink('#7f8a52'); for (const x of [-0.3, 0.22]) D.rect(g, x * s, 0, 0.12 * s, 0.14 * s, 0.04 * s); D.ell(g, 0.48 * s, 0.22 * s, 0.13 * s, 0.09 * s);
      g.fillStyle = ink('#8a6a3c'); D.ell(g, 0, 0.26 * s, 0.45 * s, 0.26 * s);
      g.fillStyle = ink('#b08a4a'); for (const [x, y] of [[-0.18, 0.28], [0.06, 0.34], [0.24, 0.26], [-0.04, 0.16]]) D.ell(g, x * s, y * s, 0.1 * s, 0.07 * s);
      g.fillStyle = ink(C.ink, 'print'); D.ell(g, 0.54 * s, 0.25 * s, 0.015 * s, 0.015 * s);
    }, { w: 1.4 * s, h: 0.6 * s, name: 'tortoise' }); },
  lizard: () => { const s = 1.6;
    return P2.drawnPiece((g, ink) => {
      g.fillStyle = ink('#6f9a4e'); D.ell(g, 0, 0.12 * s, 0.32 * s, 0.07 * s); D.poly(g, [[-0.28 * s, 0.1 * s], [-0.72 * s, 0.03 * s], [-0.28 * s, 0.16 * s]]); D.ell(g, 0.36 * s, 0.14 * s, 0.1 * s, 0.06 * s);
      for (const x of [-0.18, 0.16]) { D.rect(g, x * s, 0, 0.05 * s, 0.1 * s, 0.01 * s); }
      g.fillStyle = ink(C.gold, 'print'); for (const x of [-0.2, -0.05, 0.1]) D.ell(g, x * s, 0.14 * s, 0.03 * s, 0.02 * s);
      g.fillStyle = ink(C.ink, 'print'); D.ell(g, 0.4 * s, 0.16 * s, 0.012 * s, 0.012 * s);
    }, { w: 1.6 * s, h: 0.3 * s, name: 'lizard' }); },
  rabbit: () => { const s = 1.3, coat = '#b8a088';
    return P2.drawnPiece((g, ink) => {
      g.fillStyle = ink(coat); D.ell(g, 0, 0.3 * s, 0.32 * s, 0.26 * s); D.ell(g, 0.3 * s, 0.58 * s, 0.15 * s, 0.14 * s);
      D.ell(g, 0.26 * s, 0.9 * s, 0.05 * s, 0.2 * s, 0.2); D.ell(g, 0.36 * s, 0.9 * s, 0.05 * s, 0.2 * s, -0.1);
      g.fillStyle = ink(C.cream); D.ell(g, -0.3 * s, 0.34 * s, 0.08 * s, 0.08 * s); D.ell(g, 0.08 * s, 0.06 * s, 0.14 * s, 0.05 * s);
      g.fillStyle = ink(C.ink, 'print'); D.ell(g, 0.36 * s, 0.62 * s, 0.02 * s, 0.02 * s);
    }, { w: 0.9 * s, h: 1.2 * s, name: 'rabbit' }); },
};

// the man and the woman: frontal paper figures (toy proportions), modestly dressed in leaves
const person = (woman) => { const s = 3.5;
  return P2.drawnPiece((g, ink) => {
    if (woman) { g.fillStyle = ink(C.hair); D.ell(g, 0, 0.8 * s, 0.17 * s, 0.2 * s); D.rect(g, -0.17 * s, 0.56 * s, 0.34 * s, 0.26 * s, 0.06 * s); }
    g.fillStyle = ink(C.skin); D.rect(g, -0.1 * s, 0, 0.08 * s, 0.38 * s, 0.03 * s); D.rect(g, 0.02 * s, 0, 0.08 * s, 0.38 * s, 0.03 * s);
    D.rect(g, -0.15 * s, 0.34 * s, 0.3 * s, 0.32 * s, 0.07 * s);
    D.rect(g, -0.22 * s, 0.33 * s, 0.07 * s, 0.31 * s, 0.035 * s); D.rect(g, 0.15 * s, 0.33 * s, 0.07 * s, 0.31 * s, 0.035 * s);
    D.rect(g, -0.04 * s, 0.64 * s, 0.08 * s, 0.06 * s);
    g.fillStyle = ink(C.skinLight); D.ell(g, 0, 0.8 * s, 0.12 * s, 0.135 * s);
    g.fillStyle = ink(C.hair); if (woman) { D.ell(g, 0, 0.9 * s, 0.13 * s, 0.06 * s); D.rect(g, -0.15 * s, 0.6 * s, 0.05 * s, 0.3 * s, 0.03 * s); D.rect(g, 0.1 * s, 0.6 * s, 0.05 * s, 0.3 * s, 0.03 * s); }
    else { D.ell(g, 0, 0.9 * s, 0.125 * s, 0.055 * s); }
    // the leaf wrap: big leaves from chest (woman) or waist to the knees
    g.fillStyle = ink(C.leaf); const top = woman ? 0.6 : 0.48;
    D.poly(g, [[-0.17 * s, top * s], [0.17 * s, top * s], [0.2 * s, 0.24 * s], [0.08 * s, 0.2 * s], [0, 0.26 * s], [-0.08 * s, 0.2 * s], [-0.2 * s, 0.24 * s]]);
    g.fillStyle = ink(C.greenLight); for (const x of [-0.14, -0.05, 0.05, 0.14]) D.ell(g, x * s, 0.235 * s, 0.05 * s, 0.035 * s);
    g.fillStyle = ink(P2.shade(C.leaf, -0.3), 'print'); D.rect(g, -0.006 * s, 0.26 * s, 0.012 * s, (top - 0.27) * s);
    for (let i = 0; i < 4; i++) { const y = (0.3 + i * (top - 0.33) / 4) * s; D.poly(g, [[0, y], [-0.12 * s, y + 0.05 * s], [-0.12 * s, y + 0.06 * s], [0, y + 0.012 * s]]); D.poly(g, [[0, y], [0.12 * s, y + 0.05 * s], [0.12 * s, y + 0.06 * s], [0, y + 0.012 * s]]); }
    if (woman) { g.fillStyle = ink(C.pink); D.ell(g, 0.1 * s, 0.88 * s, 0.045 * s, 0.045 * s); g.fillStyle = ink(C.gold, 'print'); D.ell(g, 0.1 * s, 0.88 * s, 0.015 * s, 0.015 * s); }
    g.fillStyle = ink(C.ink, 'print'); D.ell(g, -0.045 * s, 0.805 * s, 0.018 * s, 0.022 * s); D.ell(g, 0.045 * s, 0.805 * s, 0.018 * s, 0.022 * s);
    g.fillStyle = ink('#d08a6a', 'print'); D.ell(g, -0.075 * s, 0.77 * s, 0.022 * s, 0.014 * s); D.ell(g, 0.075 * s, 0.77 * s, 0.022 * s, 0.014 * s);
    g.fillStyle = ink('#7a3a28', 'print'); D.rect(g, -0.03 * s, 0.74 * s, 0.06 * s, 0.012 * s);
  }, { w: 0.6 * s, h: 1.02 * s, name: woman ? 'eve' : 'adam' }); };

// ---- 5. building the world: every piece is hidden until the word that makes it ------------------------------------
const later = [];   // [handle, time it appears]
const popup = (pts, paint, o = {}) => H.popup(pts, paint, o);
const rises = [];   // [time, handle] for the cue table
function at(t, h, { delay = 0 } = {}) { rises.push([t + delay, h]); return h; }
function wave(t, hs, { spread = 0.06, from = null, max = 2.4 } = {}) {   // a staggered wave of rises outward from a point
  const o = from ?? [hs.reduce((s, h) => s + h.x, 0) / hs.length, hs.reduce((s, h) => s + h.z, 0) / hs.length];
  const order = hs.map((h) => [Math.hypot(h.x - o[0], h.z - o[1]), h]).sort((a, b) => a[0] - b[0]);
  const step = Math.min(spread, max / Math.max(1, order.length));
  order.forEach(([, h], i) => at(t, h, { delay: i * step }));
}
const used = [];   // footprints: [x, z, r]
const free = (x, z, r) => used.every(([ux, uz, ur]) => Math.hypot(x - ux, z - uz) > r + ur);
const take = (x, z, r) => used.push([x, z, r]);
const LIFE = { flowers: [], grazers: [] };

if (!flags.TEST) buildWorld(); else popup(...K.tree(), { x: 0, z: 0, cross: true });

function buildWorld() {
  // keep-outs: the soil patch, the two trees, Adam and Eve's clearing, the lake
  take(SOIL.x, SOIL.z, 3.6); take(...TREE_LIFE, 3.5); take(...TREE_KNOW, 3.5); take(EVE[0], EVE[1], 1.6);
  // day 1 (the Spirit over the water): small wave crests across the sea, rising in a breath from the west
  rnd = P2.rng(11);
  const waves = [];
  for (let k = 0; k < 110; k++) { const z = between(-46, 30), x = between(-74, coastX(z) - 3); if (!free(x, z, 2.6)) continue; take(x, z, 2.6);
    waves.push(popup(...K.wave(), { x, z, yaw: between(-0.3, 0.3), sway: 0.3 })); }
  wave(W.spirit - 0.6, waves, { from: [-80, -10], spread: 0.04, max: 2.6 });
  // day 2: the expanse: clouds on paper stalks standing over the water
  rnd = P2.rng(22);
  const clouds = [];
  for (const [x, z] of [[-50, -30], [-36, -24], [-58, -12], [-24, -32], [-44, -6], [-30, -14], [-62, 4], [-20, -2], [-52, 14], [-38, 8], [-66, -26], [-14, -22]]) {
    const xx = x + between(-2, 2), zz = z + between(-2, 2); take(xx, zz, 3);
    clouds.push(popup(...K.cloud(), { x: xx, z: zz, yaw: between(-0.15, 0.15), sway: 0.15 }));
  }
  wave(W.expanse, clouds.slice(0, 6), { spread: 0.25 }); wave(W.expanse2, clouds.slice(6), { spread: 0.22 });
  // day 3: the dry land: cliffs along the coast, hills inland, rocks; the mountains to the north
  rnd = P2.rng(33);
  const land = [];
  for (let z = -40; z <= 30; z += 5.5) { const x = coastX(z) + 3.4 + between(0, 1.5); if (!free(x, z, 2.5)) continue; take(x, z, 3);
    for (let k = 0; k < 2; k++) land.push(popup(...K.cliff(k), { x: x + k * 0.9, z: z + k * 1.1, yaw: between(-0.25, 0.25) })); }
  const hills = [[6, -24], [36, -22], [-2, 18], [44, 2], [14, 24], [48, -14]];
  for (const [hx, hz] of hills) { take(hx, hz, 5); for (let k = 0; k < 3; k++) land.push(popup(...K.hill(k, k % 2 ? C.greenLight : C.olive), { x: hx + (k - 1) * 0.8, z: hz + k * 1.3 })); }
  for (let k = 0; k < 16; k++) { const x = between(-2, 50), z = between(-30, 26); if (isSea(x, z, -3) || inLake(x, z, 1.4) || !free(x, z, 2)) continue; take(x, z, 2); land.push(popup(...K.rock(), { x, z })); }
  wave(W.dryLand - 0.2, land, { from: [coastX(-5), -5], spread: 0.05, max: 3.2 });
  const range = [];
  for (let i = 0; i < 6; i++) for (let k = 0; k < 3; k++) { const x = -6 + i * 10 + k * 2 + between(-1, 1), z = -46 + k * 2.2; range.push(popup(...K.mountain(k), { x, z, yaw: between(-0.1, 0.1) })); }
  wave(W.earth - 0.3, range, { from: [20, -46], spread: 0.08, max: 1.6 });
  // day 3 (plants): trees, palms, bushes, flowers and grass across the land, a wave from the coast
  rnd = P2.rng(44);
  const plants = [], trees = [];
  for (let gz = -38; gz <= 32; gz += 3.4) for (let gx = -6; gx <= 62; gx += 3.4) {
    const x = gx + between(-1.6, 1.6), z = gz + between(-1.6, 1.6);
    if (isSea(x, z, -2.5) || inLake(x, z, 1.35) || z < -40 || !free(x, z, 1.2)) continue;
    const l = 0.5 + 0.3 * Math.sin(x * 0.13 + 1) * Math.sin(z * 0.17 + 2) + 0.2 * Math.sin(x * 0.07 - z * 0.11);
    if (l < 0.2) continue;
    const near = Math.hypot(x - 14, z + 4) < 9;   // the garden clearing stays open until the garden is planted
    if (near) continue;
    if (l > 0.62 && trees.every(([tx, tz]) => Math.hypot(x - tx, z - tz) > 5)) {
      trees.push([x, z]); take(x, z, 2.4);
      plants.push(rnd() < 0.25 ? popup(...K.palm(), { x, z, cross: true, sway: 0.6 }) : popup(...K.tree(), { x, z, cross: true, sway: 0.7 }));
    } else {
      take(x, z, 1.3);
      const k = pick(['bush', 'bush', 'flowers', 'tuft', 'tuft', 'lily']);
      const h = popup(...K[k](), { x, z, scale: between(0.8, 1.1), sway: 0.6 });
      plants.push(h); if (k === 'flowers' || k === 'lily') LIFE.flowers.push([x, z]);
    }
  }
  for (const [x, z] of [[-6.5, 6], [-5, -12], [-8, 22]]) { take(x, z, 2); plants.push(popup(...K.palm(), { x: x + 3, z, cross: true, sway: 0.6 })); }
  for (let a = 0; a < 6.28; a += 0.55) { const x = LAKE.x + Math.cos(a) * LAKE.rx * 1.12, z = LAKE.z + Math.sin(a) * LAKE.rz * 1.15; if (z > LAKE.z + 2) continue; plants.push(popup(...K.reeds(), { x, z, sway: 0.7 })); }
  wave(W.trees - 0.3, plants.filter((h, i) => i % 2 === 0), { from: [coastX(0), 0], spread: 0.03, max: 2.4 });
  wave(W.plants + 0.4, plants.filter((h, i) => i % 2 === 1), { from: [coastX(0), 0], spread: 0.03, max: 2.4 });
  // day 4: sun, moon and stars on stalks behind the mountains and over the north sea
  rnd = P2.rng(55);
  const sun = popup(...K.sun(), { x: SUN_AT[0], z: SUN_AT[1], yaw: 0 });
  const moon = popup(...K.moon(), { x: MOON_AT[0], z: MOON_AT[1], yaw: 0 });
  const stars = [];
  for (let k = 0; k < 16; k++) { const x = MOON_AT[0] + between(-24, 22), z = MOON_AT[1] + between(-6, 9); if (Math.hypot(x - MOON_AT[0], z - MOON_AT[1]) < 4) continue; stars.push(popup(...K.star(), { x, z, yaw: between(-0.2, 0.2), sway: 0.2 })); }
  H.cue(W.sun, () => { sun.group.visible = true; H.fold(sun, true); });
  H.cue(W.moon + 0.2, () => { moon.group.visible = true; H.fold(moon, true); H.fold(sun, false, 0.4); });
  stars.forEach((s, i) => H.cue(W.stars + i * 0.09, () => { s.group.visible = true; H.fold(s, true); }));
  H.cue(W.day4, () => { H.fold(sun, true); H.fold(moon, false, 0.3); stars.forEach((s, i) => H.fold(s, false, 0.2 + i * 0.04)); });
  H.cue(W.night4 + 0.6, () => { H.fold(sun, false); H.fold(moon, true, 0.2); });
  H.cue(W.good4 - 1.2, () => { H.fold(sun, true); H.fold(moon, false, 0.2); });
  later.push(sun, moon, ...stars);
  // day 5: fish leaping from the sea, gulls on stalks, a heron at the shore
  rnd = P2.rng(66);
  const fish = [], birds = [];
  for (let k = 0; k < 22; k++) { const z = between(-14, 24), x = between(-46, coastX(z) - 4); if (!free(x, z, 1.4)) continue; take(x, z, 1.4); fish.push(popup(...K.fish(), { x, z, yaw: between(-0.4, 0.4) })); }
  wave(W.waters - 0.3, fish.slice(0, 11), { from: [-20, 4], spread: 0.12 }); wave(W.swims - 0.2, fish.slice(11), { from: [-30, 10], spread: 0.12 });
  for (const [x, z] of [[-26, 2], [-34, 14], [-18, 12], [-40, -2], [-14, -6]]) birds.push(popup(...K.gull(), { x, z, yaw: between(-0.3, 0.3), sway: 0.5 }));
  for (const z of [10, 16]) birds.push(popup(...K.heron(), { x: coastX(z) - 0.3, z, yaw: between(-0.3, 0.3) }));
  wave(W.birds, birds, { from: [-26, 4], spread: 0.22 });
  // day 6: land animals on the plains (east), some by the garden
  rnd = P2.rng(77);
  const herd = (kind, n, cx, cz, rr, extra = {}) => { const out = []; for (let k = 0; k < n; k++) { let x, z, tries = 0; do { x = cx + between(-rr, rr); z = cz + between(-rr, rr); } while ((!free(x, z, 2) || inLake(x, z, 1.3)) && ++tries < 30);
    take(x, z, 2); const yaw = rnd() < 0.5 ? -0.35 : 0.35; /* face the camera: a turned card shows plain kraft */ const h = popup(...A[kind](...(extra.args || [])), { x, z, yaw: yaw + between(-0.25, 0.25), scale: 1.5 * between(0.9, 1.08) }); out.push(h); } return out; };
  const big = [...herd('giraffe', 2, 40, -8, 4), ...herd('elephant', 2, 48, 6, 4)];
  const farm = [...herd('sheep', 4, 30, 5, 4), ...herd('cow', 2, 37, 11, 3.5), ...herd('donkey', 2, 23, 6, 3)];
  const crawl = [...herd('tortoise', 2, 30, -4, 3), ...herd('lizard', 2, 32, -1, 3), ...herd('rabbit', 3, 34, -10, 4)];
  const wild = [...herd('lion', 1, 44, -2, 2, { args: [true] }), ...herd('lion', 2, 46, -5, 3, { args: [false] }), ...herd('gazelle', 4, 38, 3, 5)];
  wave(W.animals - 0.2, big, { spread: 0.25 }); wave(W.farm, farm, { spread: 0.12 }); wave(W.crawled, crawl, { spread: 0.12 }); wave(W.wild - 0.2, wild, { spread: 0.12 });
  LIFE.grazers.push(...farm.filter((h, i) => i % 2 === 0), ...wild.slice(3, 5));
  // day 6: the man, from the soil; the garden planted around him; the two trees; the woman
  rnd = P2.rng(88);
  const adam = popup(...person(false), { x: ADAM[0], z: ADAM[1], yaw: 0.15, scale: 1.45 });
  const eve = popup(...person(true), { x: EVE[0], z: EVE[1], yaw: -0.15, scale: 1.4 });
  H.cue(W.formed + 0.5, () => { adam.group.visible = true; H.fold(adam, true); });
  H.cue(W.sleep + 0.2, () => H.fold(adam, false));
  H.cue(W.woman, () => { eve.group.visible = true; H.fold(eve, true); });
  H.cue(W.brought + 0.6, () => H.fold(adam, true));
  later.push(adam, eve);
  const garden = [];
  for (let k = 0; k < 40; k++) { const a = between(0, 6.283), r = between(4.5, 11), x = 15 + Math.cos(a) * r * 1.2, z = -5 + Math.sin(a) * r * 0.8; if (!free(x, z, 1.3)) continue;
    take(x, z, 1.4); const kind = r > 8.5 && rnd() < 0.5 ? 'fruitTree' : pick(['flowers', 'lily', 'bush', 'flowers', 'lily']);
    const h = popup(...K[kind](), { x, z, cross: kind === 'fruitTree', scale: kind === 'fruitTree' ? 1 : between(0.85, 1.1), sway: 0.6 }); garden.push(h);
    if (kind !== 'bush' && kind !== 'fruitTree') LIFE.flowers.push([x, z]); }
  wave(W.planted, garden, { from: ADAM, spread: 0.05, max: 2.6 });
  const treeLife = popup(P2.roughen(EX.shape.tree(rnd, { w: 9.5, h: 11.5, lobes: 9, canopy: 0.72, trunk: 0.22 }), rnd), withFruit(EX.paintTree({ leaf: C.green, trunk: C.trunk, ink: C.ink, accents: [C.greenLight, C.greenDark] }, { trunkTop: 0.28, berries: 0 }), C.gold, 24, 0.04), { x: TREE_LIFE[0], z: TREE_LIFE[1], cross: true, sway: 0.4 });
  const treeKnow = popup(P2.roughen(EX.shape.tree(rnd, { w: 9, h: 11, lobes: 8, canopy: 0.7, trunk: 0.22 }), rnd), withFruit(EX.paintTree({ leaf: C.greenDark, trunk: P2.shade(C.trunk, -0.1), ink: C.ink, accents: [C.green, P2.shade(C.greenDark, -0.25)] }, { trunkTop: 0.3, berries: 0 }), C.plum, 24, 0.04), { x: TREE_KNOW[0], z: TREE_KNOW[1], cross: true, sway: 0.4 });
  at(W.treeLife, treeLife); at(W.treeKnow, treeKnow);
  // the animals that come to Adam (none of them his helper), and flowers at the woman's coming
  const visitors = [popup(...A.sheep(), { x: 7.6, z: 3.0, yaw: 0.1, scale: 1.5 }), popup(...A.gazelle(), { x: 17.8, z: 2.6, yaw: -0.3, scale: 1.5 }), popup(...A.donkey(), { x: 6.6, z: -3.8, yaw: 0.2, scale: 1.5 }), popup(...A.rabbit(), { x: 10.2, z: 3.6, yaw: 0.2, scale: 1.6 })];
  wave(W.noneAnimals - 1.2, visitors, { spread: 0.35 });
  const bloom = []; for (const [x, z] of [[11, 2.6], [15.6, 1.8], [9.6, 0.4], [16.4, -2.2], [13.2, 3.4]]) { bloom.push(popup(...K.lily(), { x, z, scale: 0.8, sway: 0.6 })); LIFE.flowers.push([x, z]); }
  wave(W.atLast, bloom, { from: EVE, spread: 0.18 });
  // the seventh day: flamingos at the lake
  rnd = P2.rng(99);
  const flam = []; for (const [dx, dz] of [[-3, -1.2], [-1.2, 0.6], [1.4, -0.4], [3.2, 1.0], [0.2, 2.0]]) flam.push(popup(...K.flamingo(), { x: LAKE.x + dx, z: LAKE.z + dz, yaw: between(-0.4, 0.4), scale: between(0.9, 1.05) }));
  wave(W.finished, flam, { spread: 0.3 });
  // big blurred pieces near the lens in the wide shots
  for (const [x, z] of [[2, 34], [30, 36], [-4, 30]]) if (!isSea(x, z, -2)) at(W.trees + 1, popup(...K.tree(), { x, z, cross: true, scale: 1.6, sway: 0.5 }));
}

// rises: hidden until their time, then visible and folding up
for (const [t, h] of rises) { later.push(h); H.cue(t, () => { h.group.visible = true; H.fold(h, true); }); }
const hideAll = () => { for (const h of later) h.group.visible = false; };
hideAll(); H.onRestart(hideAll);

// ---- 6. light over time -----------------------------------------------------------------------------------------
// [time, mood]: between two keys of different moods the light blends with an eased k
const LIGHT = [[0, 'void'], [W.light + 0.2, 'void'], [W.light + 3.2, 'day'], [W.sun - 0.4, 'day'], [W.sun + 1.0, 'golden'], [W.moon + 0.4, 'golden'], [W.moon + 2.6, 'night'],
  [W.day4 - 0.2, 'night'], [W.day4 + 0.8, 'day'], [W.night4 + 0.5, 'day'], [W.night4 + 1.4, 'dusk'], [W.good4 - 1.4, 'dusk'], [W.good4 + 0.2, 'day'],
  [W.sleep - 0.2, 'day'], [W.sleep + 1.6, 'dusk'], [W.woman + 0.4, 'dusk'], [W.brought + 1.2, 'day'], [W.seventh - 0.5, 'day'], [W.seventh + 5, 'golden'], [END + 10, 'golden']];
const ease = (k) => k * k * (3 - 2 * k);
let lastMood = '';
H.onStep((t) => {
  let i = 0; while (i < LIGHT.length - 2 && t >= LIGHT[i + 1][0]) i++;
  const [t0, a] = LIGHT[i], [t1, b] = LIGHT[i + 1], k = a === b ? 0 : ease(Math.min(1, Math.max(0, (t - t0) / (t1 - t0))));
  const sig = a + b + k.toFixed(3); if (sig === lastMood) return; lastMood = sig;
  H.mixMood(a, b, k);
});
H.onRestart(() => { lastMood = ''; });

// ---- 7. the camera: one continuous path through shot keys (time, target, azimuth, pitch, distance) ---------------
const KEYS = [
  [0, [-36, 0, -8], -0.12, 54, 66], [9, [-35, 0, -7], -0.08, 52, 62], [22, [-32, 0, -5], 0.0, 50, 54], [28.6, [-30, 0.5, -6], 0.05, 49, 50],
  [31, [-30, 1, -8], 0.08, 47, 52], [45, [-27, 2, -10], 0.16, 46, 56],
  [48, [-30, 3, -12], 0.08, 43, 54], [57.6, [-36, 4, -14], -0.12, 40, 62],
  [61, [-18, 2, -8], 0.0, 45, 58], [66, [-4, 2, -10], 0.12, 44, 62], [73.6, [4, 2, -8], 0.18, 44, 60],
  [76.5, [8, 2, -6], 0.12, 46, 58], [85.4, [20, 2, -4], 0.26, 44, 50],
  [89, [20, 9, -38], 0.02, 38, 60], [92.4, [22, 10, -40], 0.0, 37, 62], [94.2, [8, 9, -41], -0.06, 37, 64], [98, [6, 9, -41], -0.04, 37, 64], [100, [18, 9, -40], 0.04, 38, 62], [104.8, [12, 4, -26], 0.08, 40, 66],
  [108.5, [-22, 2, 2], -0.22, 44, 52], [116, [-24, 2, 6], -0.12, 43, 50], [122.4, [-12, 2, 6], -0.04, 42, 48],
  [126, [36, 3, 0], 0.18, 43, 46], [133, [34, 2.5, 3], 0.28, 42, 40], [139.6, [40, 2.5, -2], 0.36, 41, 40],
  [143, [20, 2, -6], 0.12, 47, 56], [149.6, [14, 1.5, -2], 0.04, 45, 42],
  [153.5, [11.8, 2.6, -1.2], 0.02, 38, 26], [157.5, [12.2, 2.6, -1.6], 0.08, 39, 30], [163.4, [16, 2, -4], 0.2, 44, 46],
  [167, [22, 3, -10], -0.08, 40, 40], [172, [23, 3.5, -11], 0.04, 38, 34], [182.4, [21, 3, -10], 0.16, 38, 32],
  [185.5, [12.5, 2.4, -0.5], -0.18, 40, 32], [190.6, [12.4, 2.4, -0.8], -0.08, 40, 29],
  [193.5, [12.4, 1.0, -1.5], 0.0, 54, 26], [199.6, [12.9, 1.8, -0.8], 0.08, 46, 26],
  [203, [12.9, 2.8, -0.6], 0.04, 38, 24], [214.6, [12.9, 2.8, -0.8], -0.14, 38, 28],
  [218.5, [15, 2, -3], 0.0, 44, 38], [228.5, [10, 2, -6], 0.1, 50, 84], [235, [8, 2, -6], 0.18, 50, 88],
  [239, [22, 2, 10], 0.24, 43, 48], [252, [24, 2, 12], 0.36, 41, 40], [END, [24, 2, 12], 0.4, 41, 42],
];
const smooth = (k) => k * k * k * (k * (k * 6 - 15) + 10);
export const cam = (t) => {
  let i = 0; while (i < KEYS.length - 2 && t >= KEYS[i + 1][0]) i++;
  const [t0, a0, z0, p0, d0] = KEYS[i], [t1, a1, z1, p1, d1] = KEYS[i + 1], k = smooth(Math.min(1, Math.max(0, (t - t0) / (t1 - t0))));
  const tgt = a0.map((v, j) => v + (a1[j] - v) * k), azim = z0 + (z1 - z0) * k, pitchDeg = p0 + (p1 - p0) * k, dist = d0 + (d1 - d0) * k;
  return { tgt, yaw: azim, pitchDeg, dist, pos: polarCameraPos({ target: tgt, azim, pitchDeg, dist, time: t, drift: 0.25 }) };
};
{ const c = checkContinuity(cam, { duration: END, fps: 24, maxPosStep: 1.2, maxDistStep: 1.2 }); if (!c.ok) console.warn('[film] camera jumps', JSON.stringify(c.issues.slice(0, 6))); }
H.setCameraController((t, dt, ctx) => {
  const c = cam(t);
  ctx.target.set(...c.tgt); ctx.camera.position.set(...c.pos); ctx.camera.lookAt(ctx.target);
  if (ctx.target.distanceTo(ctx.shadowAt) > 3) { ctx.shadowAt.copy(ctx.target); ctx.fitShadow(ctx.lights, ctx.target); }
});

// ---- 8. a living world ------------------------------------------------------------------------------------------
if (!flags.TEST) {
  const mk = (seed) => createLife({ scene: H.scene, camera: H.camera, heroHeight: H.heroHeight, seed, wind: [0.9, 0.4] });
  const sea = mk(3); sea.mist({ count: 9, size: [6, 9], y: 1.0, alpha: 0.12, color: '#c8d4e8', drift: 0.35, day: 1, night: 1 });
  const air = mk(5); air.flock({ size: 6, every: 16, cross: 12, height: 9, colors: ['#f6f1e6', '#e9e2d4'] });
  const bugs = mk(7); bugs.flyers({ count: 14, colors: ['#fff6e0', C.gold, C.kindle, '#e9a3b8'], anchors: LIFE.flowers.slice(0, 14), roam: 1.6 });
  const shade = mk(9); shade.cloudShadows({ count: 5 });
  const petals = mk(13); petals.fallers({ count: 70, cut: 'petal', colors: ['#f6dfe4', '#f3c0c8', C.cream, '#f7e3a8'], size: [0.14, 0.22], fall: [0.55, 1.0], sway: 0.65, land: 4.5 });
  const herd = mk(15); for (const h of LIFE.grazers) herd.critter(h.group, { behaviour: 'graze', roam: 1.4 });
  const lives = [[sea, 0, W.dryLand], [air, W.birds, END], [bugs, W.plants + 2, END], [shade, W.sky, END], [petals, W.fill, W.seventh + 4], [herd, W.wild + 2, END]];
  for (const L of lives) L[0].reset(H.target);
  H.onStep((t, dt) => { for (const [L, a, b] of lives) { const on = t >= a && t < b; L.group.visible = on; if (on) L.update(dt, H.target); } });
  H.onRestart(() => { for (const [L] of lives) L.reset(H.target); });
}

// ---- 9. the score: felt piano under the voice, harp on the acts, a bell for each new day ---------------------------
const SCORE = {
  bpm: 64, gain: 0.5, fadeIn: 3, fadeOut: 5, startOffset: 0.4,
  bars: [
    { chord: [50, 57, 62, 66], bass: [[0, 38]], melody: [[2, 69, 0.12]] },
    { chord: [47, 54, 59, 62], bass: [[0, 35]], melody: [[1, 66, 0.1], [3, 64, 0.1]] },
    { chord: [43, 50, 55, 59], bass: [[0, 31]], melody: [[2, 62, 0.1]] },
    { chord: [45, 52, 57, 61], bass: [[0, 33]], melody: [[1, 64, 0.1], [3, 61, 0.09]] },
    { chord: [50, 57, 62, 66], bass: [[0, 38]], melody: [[0, 66, 0.1], [2, 69, 0.12]] },
    { chord: [42, 49, 54, 57], bass: [[0, 30]], melody: [[2, 61, 0.1]] },
    { chord: [43, 50, 55, 59], bass: [[0, 31]], melody: [[1, 62, 0.1], [3, 59, 0.09]] },
    { chord: [45, 52, 57, 64], bass: [[0, 33]], melody: [[2, 61, 0.1]] },
  ],
  flourishes: [W.light, W.expanse, W.dryLand, W.trees, W.sun, W.stars, W.living, W.animals, W.breathed, W.treeLife, W.woman, W.atLast, W.veryGood].map((t, i) => ({ t: t - 0.15, notes: [62, 66, 69, 74, 78].map((m) => m + (i % 3 === 2 ? -2 : 0)), vel: 0.12 })),
  bells: [FRAMES[2], FRAMES[3], FRAMES[5], FRAMES[6], FRAMES[7], W.seventh, W.blessed6].map((t) => ({ t, midi: 74, vel: 0.09, dur: 3 })),
};
H.setMusicRenderer((sec, sr, from) => renderScoreOffline(SCORE, sec, { sampleRate: sr, from }));

H.start();
window.__film = { FRAMES, END, W, cam };
