import { gearProfile, meshPhase, tipRadius } from "./gear";
import { clamp } from "../hooks/motion";

// One part, four ways to make it. `stage` runs from 0 to 3:
//   0  a <div>: flat square with selection handles on a pixel grid
//   1  a game block: extruded, on a level floor with a move gizmo
//   2  a graph: nodes and edges, walked one step at a time
//   3  a machined gear: centre lines, dimensions, meshed with a pinion
// Everything between those is a real in-between of the same outline.

const TAU = Math.PI * 2;
const TEETH = 12;
const PINION = 8;
const PITCH = 0.86;
const SIDE = 0.74; // half the square's side

const mix = (a, b, t) => a + (b - a) * t;
const smooth = (t) => {
  const c = clamp(t);
  return c * c * (3 - 2 * c);
};
const keyed = (values, s) => {
  const i = Math.min(values.length - 2, Math.floor(s));
  return mix(values[i], values[i + 1], smooth(s - i));
};
// 1 at stage n, gone by `reach` stages away.
const near = (s, n, reach = 0.42) => smooth(1 - Math.abs(s - n) / reach);

// Solid colour for a violet face, darkened by `shade`. Mixed here rather than
// layered so neighbouring facets join without seams.
// `fade` blends the result into the page colour `paper` instead of using alpha,
// for the same reason.
const face = (shade, fade = 0, paper = [0, 0, 0]) =>
  `rgb(${[139, 92, 246].map((v, i) =>
    Math.round(mix(mix(v, [8, 4, 15][i], shade), paper[i], fade))
  )})`;
const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));

const OUTLINE = gearProfile(TEETH, PITCH).map(({ a, r }) => ({
  cos: Math.cos(a),
  sin: Math.sin(a),
  gear: r,
  square: SIDE / Math.max(Math.abs(Math.cos(a)), Math.abs(Math.sin(a))),
}));

const NODES = Array.from({ length: 11 }, (_, i) =>
  i === 0
    ? { x: 0, y: 0 }
    : i < 4
    ? { x: Math.cos((i * TAU) / 3 - 0.5) * 0.46, y: Math.sin((i * TAU) / 3 - 0.5) * 0.46 }
    : { x: Math.cos((i * TAU) / 7) * 0.98, y: Math.sin((i * TAU) / 7) * 0.98 }
);
const EDGES = [];
NODES.forEach((n, i) => {
  if (!i) return;
  // Link each node to its nearest neighbour nearer the middle: a tree.
  let best = 0;
  let bestD = Infinity;
  const limit = i < 4 ? 1 : 4;
  for (let j = i < 4 ? 0 : 1; j < limit; j++) {
    const d = Math.hypot(n.x - NODES[j].x, n.y - NODES[j].y);
    if (d < bestD) {
      bestD = d;
      best = j;
    }
  }
  EDGES.push([best, i]);
});

export function readPartColors(el) {
  const css = getComputedStyle(el);
  const get = (name) => css.getPropertyValue(name).trim();
  return {
    text: get("--text"),
    muted: get("--muted"),
    accent: get("--accent"),
    violet: get("--violet"),
    sky: get("--sky"),
    bg: get("--bg"),
    font: get("--font"),
    dark: document.documentElement.getAttribute("data-theme") === "dark",
  };
}

/**
 * Draws the part into a 2D context.
 * @param {number} w,h   CSS pixels
 * @param {number} stage 0 to 3
 * @param {object} c     colours from readPartColors
 * @param {object} opts  turn: extra gear rotation; labels: draw text; scale;
 *   page: at stage 0, sketch the web page the element belongs to
 */
export function drawPart(ctx, w, h, stage, c, opts = {}) {
  const { turn = 0, labels = true, scale = 1, page = false } = opts;
  const s = clamp(stage, 0, 3);
  const unit = Math.min(w, h) * scale * keyed([0.31, 0.265, 0.33, 0.31], s);
  const gearness = smooth((s - 2.1) / 0.8);
  const graph = near(s, 2, 0.6);

  // Pose
  const tilt = keyed([0, 0.98, 0.5, 0], s);
  const spin =
    keyed([0, Math.PI / 4, Math.PI / 2.4, Math.PI / 2], s) + turn * gearness;
  const depth = keyed([0, SIDE * 1.62, 0.0, 0.0], s);
  const cx = w / 2 - unit * 0.42 * gearness;
  const cy = h / 2 + unit * keyed([0, 0.18, 0, 0.06], s);
  const ct = Math.cos(tilt);
  const st = Math.sin(tilt);
  const cz = Math.cos(spin);
  const sz = Math.sin(spin);

  const project = (x, y, z) => {
    const rx = x * cz - y * sz;
    const ry = x * sz + y * cz;
    return [cx + rx * unit, cy + (ry * ct - z * st) * unit];
  };
  const trace = (pts, close = true) => {
    pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    if (close) ctx.closePath();
  };
  const line = (color, width, alpha = 1) => {
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.globalAlpha = alpha;
    ctx.stroke();
    ctx.globalAlpha = 1;
  };
  const fill = (color, alpha = 1) => {
    ctx.fillStyle = color;
    ctx.globalAlpha = alpha;
    ctx.fill();
    ctx.globalAlpha = 1;
  };
  const text = (str, x, y, alpha, color = c.muted) => {
    if (!labels) return;
    ctx.globalAlpha = alpha;
    ctx.fillStyle = color;
    ctx.font = `500 ${clamp(unit * 0.08, 11.5, 20)}px ${c.font}`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(str, x, y);
    ctx.globalAlpha = 1;
  };

  ctx.clearRect(0, 0, w, h);
  ctx.lineJoin = "round";
  ctx.lineCap = "round";

  // ---- Stage 0: pixel grid ------------------------------------------------
  const web = near(s, 0, 0.2);
  const grid = near(s, 0, 0.5);
  if (grid > 0) {
    const gap = unit * 0.247;
    const reach = 6;
    ctx.fillStyle = c.text;
    for (let i = -reach; i <= reach; i++) {
      for (let j = -reach; j <= reach; j++) {
        const fade = 1 - Math.hypot(i, j) / (reach + 0.6);
        if (fade <= 0) continue;
        ctx.globalAlpha = grid * fade * 0.7;
        ctx.fillRect(cx + i * gap - 0.9, cy + j * gap - 0.9, 1.8, 1.8);
      }
    }
    ctx.globalAlpha = 1;
  }

  // ---- Stage 1: level floor and neighbouring blocks -----------------------
  const game = near(s, 1, 0.62);
  if (game > 0) {
    const cell = SIDE * 2;
    const z0 = -depth / 2;
    ctx.beginPath();
    for (let i = -2.5; i <= 2.5; i++) {
      trace([project(i * cell, -2.5 * cell, z0), project(i * cell, 2.5 * cell, z0)], false);
      trace([project(-2.5 * cell, i * cell, z0), project(2.5 * cell, i * cell, z0)], false);
    }
    // The floor fades out well before the edge of the canvas.
    const [fx, fy] = project(0, 0, z0);
    const reach = Math.min(w / 2, h * 0.52);
    const fade = ctx.createRadialGradient(fx, fy, reach * 0.25, fx, fy, reach);
    fade.addColorStop(0, c.dark ? "rgba(243,240,249,1)" : "rgba(27,21,38,1)");
    fade.addColorStop(1, c.dark ? "rgba(243,240,249,0)" : "rgba(27,21,38,0)");
    line(fade, 1, game * 0.3);
  }
  const block = (bx, by, half, top, bottom, alpha) => {
    if (alpha <= 0.01) return;
    const at = (x, y, z) => project(bx + x * half, by + y * half, z);
    // The two sides that face the viewer at this pose.
    [
      [[1, -1], [1, 1], 0.34],
      [[1, 1], [-1, 1], 0.56],
    ].forEach(([p, q, shade]) => {
      ctx.beginPath();
      trace([at(p[0], p[1], top), at(q[0], q[1], top), at(q[0], q[1], bottom), at(p[0], p[1], bottom)]);
      fill(face(shade), alpha);
    });
    ctx.beginPath();
    trace([at(-1, -1, top), at(1, -1, top), at(1, 1, top), at(-1, 1, top)]);
    fill(face(0), alpha);
  };
  if (game > 0) {
    const z0 = -depth / 2;
    const rise = smooth((game - 0.25) / 0.75);
    const half = SIDE * 0.5;
    block(-SIDE * 1.5, SIDE * 0.5, half, z0 + depth * 0.5 * rise, z0, game * 0.6);
    block(-SIDE * 0.5, -SIDE * 1.5, half, z0 + depth * rise, z0, game * 0.6);
    block(SIDE * 0.5, -SIDE * 1.5, half, z0 + depth * 0.5 * rise, z0, game * 0.6);
  }

  // ---- The part ------------------------------------------------------------
  const pts = OUTLINE.map((p) => {
    const ring = mix(p.square, 0.98, smooth((s - 1.25) / 0.6));
    const r = mix(ring, p.gear, gearness);
    return [p.cos * r, p.sin * r];
  });
  const top = pts.map(([x, y]) => project(x, y, depth / 2));
  const solid = keyed([1, 1, 0, 0], s);

  if (depth > 0.01 && solid > 0.01) {
    const base = pts.map(([x, y]) => project(x, y, -depth / 2));
    // Neighbouring facets that face the same way become one wall, so a flat
    // side is a single shape with no strips to show through.
    const walls = [];
    const paper = rgb(c.bg);
    const same = (a, b) => a && Math.abs(a.nx - b.nx) < 0.004;
    // Corners of the square hold several outline points in one place.
    const corners = pts
      .map((_, i) => i)
      .filter((i) => {
        const next = pts[(i + 1) % pts.length];
        return Math.hypot(next[0] - pts[i][0], next[1] - pts[i][1]) > 1e-6;
      });
    for (let k = 0; k < corners.length; k++) {
      const i = corners[k];
      const j = corners[(k + 1) % corners.length];
      const ex = pts[j][0] - pts[i][0];
      const ey = pts[j][1] - pts[i][1];
      const len = Math.hypot(ex, ey);
      const nx = (ey * cz + ex * sz) / len; // outward normal, after spin
      const ny = (ey * sz - ex * cz) / len;
      if (ny <= 0.001) continue;
      const last = walls[walls.length - 1];
      if (same(last, { nx }) && last.run[last.run.length - 1] === i) last.run.push(j);
      else walls.push({ run: [i, j], nx });
    }
    const [first, last] = [walls[0], walls[walls.length - 1]];
    if (first !== last && same(first, last) && first.run[0] === last.run[last.run.length - 1]) {
      first.run = [...last.run, ...first.run.slice(1)];
      walls.pop();
    }
    walls.forEach((wall) => {
      wall.y = (top[wall.run[0]][1] + top[wall.run[wall.run.length - 1]][1]) / 2;
    });
    walls.sort((a, b) => a.y - b.y);
    walls.forEach(({ run, nx }) => {
      ctx.beginPath();
      trace([...run.map((k) => top[k]), ...run.map((k) => base[k]).reverse()]);
      const color = face(0.45 - nx * 0.16, 1 - solid, paper);
      fill(color);
      line(color, 0.8); // closes hairlines between facets
    });
  }

  const hole = 0.24 * smooth((s - 2.45) / 0.5);
  const holes = () => {
    if (hole <= 0.004) return;
    const [hx, hy] = project(0, 0, 0);
    ctx.moveTo(hx + hole * unit, hy);
    ctx.arc(hx, hy, hole * unit, 0, TAU);
    for (let i = 0; i < 6; i++) {
      const a = (i * TAU) / 6;
      const [px, py] = project(Math.cos(a) * 0.5, Math.sin(a) * 0.5, 0);
      ctx.moveTo(px + hole * 0.44 * unit, py);
      ctx.arc(px, py, hole * 0.44 * unit, 0, TAU);
    }
  };
  ctx.beginPath();
  trace(top);
  holes();
  if (solid > 0.01) {
    ctx.fillStyle = c.violet;
    ctx.globalAlpha = solid;
    ctx.fill("evenodd");
    ctx.fillStyle = "#fff";
    ctx.globalAlpha = solid * 0.13 * near(s, 1, 0.8);
    ctx.fill("evenodd");
  }
  if (gearness > 0) {
    ctx.fillStyle = c.violet;
    ctx.globalAlpha = gearness * (c.dark ? 0.3 : 0.2);
    ctx.fill("evenodd");
  }
  ctx.globalAlpha = 1;
  line(c.accent, mix(1.2, 2, gearness), Math.max(gearness, graph * 0.28, (1 - solid) * 0.5));

  // ---- Stage 0: selection box ---------------------------------------------
  if (web > 0 && page) {
    const at = (x, y) => [cx + x * unit, cy + y * unit];
    const bar = (x, y, length) => {
      ctx.moveTo(...at(x, y));
      ctx.lineTo(...at(x + length, y));
    };
    ctx.beginPath();
    ctx.roundRect?.(...at(-2.25, -1.62), 4.5 * unit, 3.24 * unit, 0.1 * unit);
    bar(-2.25, -1.32, 4.5);
    line(c.text, 1, web * 0.3);
    ctx.beginPath();
    bar(-2.07, -1.47, 0.5);
    [1.2, 1.52, 1.84].forEach((x) => bar(x, -1.47, 0.2));
    line(c.text, 0.05 * unit, web * 0.34);
    ctx.beginPath();
    [0.98, 0.82, 0.94, 0.56].forEach((length, i) => bar(-2.03, -0.3 + i * 0.2, length));
    [0.9, 0.98, 0.7].forEach((length, i) => bar(1.05, -0.3 + i * 0.2, length));
    line(c.text, 0.05 * unit, web * 0.2);
    ctx.beginPath();
    bar(-2.0, -0.62, 0.7);
    bar(1.08, -0.62, 0.6);
    line(c.accent, 0.1 * unit, web * 0.8);
  }
  if (web > 0) {
    const o = SIDE * unit;
    ctx.beginPath();
    ctx.rect(cx - o, cy - o, o * 2, o * 2);
    line(c.sky, 1.5, web);
    ctx.fillStyle = c.bg;
    ctx.strokeStyle = c.sky;
    ctx.globalAlpha = web;
    for (let i = -1; i <= 1; i++) {
      for (let j = -1; j <= 1; j++) {
        if (!i && !j) continue;
        ctx.beginPath();
        ctx.rect(cx + i * o - 4, cy + j * o - 4, 8, 8);
        ctx.fill();
        ctx.stroke();
      }
    }
    ctx.globalAlpha = 1;
    text("<div>", cx, cy - o - 24, web);
    text(`${Math.round(o * 2)} × ${Math.round(o * 2)}`, cx, cy + o + 25, web);
  }

  // ---- Stage 1: move gizmo -------------------------------------------------
  const gizmo = near(s, 1);
  if (gizmo > 0) {
    const z = depth / 2;
    const o = project(0, 0, z);
    [
      [project(1.25, 0, z), c.sky, "x"],
      [project(0, 1.25, z), "#f0a35e", "y"],
      [project(0, 0, z + 1.05), c.dark ? "#fff" : "#1b1526", "z"],
    ].forEach(([p, color, name]) => {
      const a = Math.atan2(p[1] - o[1], p[0] - o[0]);
      ctx.beginPath();
      ctx.moveTo(...o);
      ctx.lineTo(...p);
      line(color, 3, gizmo);
      ctx.beginPath();
      ctx.moveTo(p[0] + Math.cos(a) * 13, p[1] + Math.sin(a) * 13);
      ctx.lineTo(p[0] + Math.cos(a + 2.2) * 8, p[1] + Math.sin(a + 2.2) * 8);
      ctx.lineTo(p[0] + Math.cos(a - 2.2) * 8, p[1] + Math.sin(a - 2.2) * 8);
      ctx.closePath();
      fill(color, gizmo);
      text(name, p[0] + Math.cos(a) * 27, p[1] + Math.sin(a) * 27, gizmo, color);
    });
  }

  // ---- Stage 2: graph --------------------------------------------------------
  if (graph > 0) {
    const at = NODES.map((n) => project(n.x, n.y, 0));
    const walked = clamp((s - 1.6) / 0.62) * (NODES.length + 0.5);
    EDGES.forEach(([a, b]) => {
      const t = clamp(walked - b);
      ctx.beginPath();
      ctx.moveTo(...at[a]);
      ctx.lineTo(...at[b]);
      line(c.text, 1.4, graph * 0.3);
      if (t > 0) {
        ctx.beginPath();
        ctx.moveTo(...at[a]);
        ctx.lineTo(mix(at[a][0], at[b][0], t), mix(at[a][1], at[b][1], t));
        line(c.accent, 2.6, graph);
      }
    });
    at.forEach(([x, y], i) => {
      const seen = walked > i;
      const r = unit * (i ? 0.088 : 0.11);
      ctx.beginPath();
      ctx.arc(x, y, r, 0, TAU);
      fill(c.bg, graph);
      if (seen) fill(c.violet, graph);
      line(seen ? c.accent : c.muted, 1.6, graph);
      if (labels) {
        ctx.globalAlpha = graph;
        ctx.fillStyle = seen ? "#fff" : c.muted;
        ctx.font = `600 ${Math.max(10, unit * 0.085)}px ${c.font}`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(i + 1, x, y + 0.5);
        ctx.globalAlpha = 1;
      }
    });
  }

  // ---- Stage 3: pinion, centre lines, dimensions ---------------------------
  const drawing = smooth((s - 2.5) / 0.5);
  if (drawing > 0) {
    const dir = -0.42;
    const pp = (PITCH * PINION) / TEETH;
    const travel = (PITCH + pp) * unit + (1 - drawing) * unit * 1.4;
    const px = cx + Math.cos(dir) * travel;
    const py = cy + Math.sin(dir) * travel;
    const phase = meshPhase(TEETH, PINION, spin, dir);
    ctx.beginPath();
    trace(
      gearProfile(PINION, pp * unit, phase).map(({ a, r }) => [
        px + Math.cos(a) * r,
        py + Math.sin(a) * r,
      ])
    );
    const bore = 0.15 * unit;
    ctx.moveTo(px + bore, py);
    ctx.arc(px, py, bore, 0, TAU);
    ctx.fillStyle = c.sky;
    ctx.globalAlpha = drawing * (c.dark ? 0.2 : 0.24);
    ctx.fill("evenodd");
    ctx.globalAlpha = 1;
    line(c.sky, 2, drawing);

    // Pitch circles and centre lines
    ctx.setLineDash([9, 4, 2, 4]);
    ctx.beginPath();
    ctx.arc(cx, cy, PITCH * unit, 0, TAU);
    ctx.moveTo(px + pp * unit, py);
    ctx.arc(px, py, pp * unit, 0, TAU);
    const ext = 1.2 * unit;
    ctx.moveTo(cx - ext, cy);
    ctx.lineTo(cx + ext, cy);
    ctx.moveTo(cx, cy - ext);
    ctx.lineTo(cx, cy + ext * 0.98);
    line(c.text, 1, drawing * 0.36);
    ctx.setLineDash([]);

    // Overall diameter, below the part
    const tip = tipRadius(TEETH, PITCH) * unit;
    const dy = cy + 1.34 * unit;
    ctx.beginPath();
    [-1, 1].forEach((k) => {
      ctx.moveTo(cx + k * tip, cy + 0.25 * unit);
      ctx.lineTo(cx + k * tip, dy + 7);
      ctx.moveTo(cx + k * 34, dy);
      ctx.lineTo(cx + k * (tip - 1), dy);
      ctx.lineTo(cx + k * (tip - 10), dy - 4);
      ctx.moveTo(cx + k * (tip - 1), dy);
      ctx.lineTo(cx + k * (tip - 10), dy + 4);
    });
    line(c.text, 1, drawing * 0.6);
    // Module 5: tip diameter = 5 x (teeth + 2 x 0.86)
    text(`⌀ ${(5 * (TEETH + 1.72)).toFixed(1)}`, cx, dy, drawing);
    text(`${TEETH} teeth`, cx - 1.02 * unit, cy - 1.12 * unit, drawing);
    text(`${PINION} teeth`, px, py - (pp + 0.36) * unit, drawing);
  }
}
