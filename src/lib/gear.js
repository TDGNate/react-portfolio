// Gear geometry shared by the hero SVG and the canvas part.

const PRESSURE = (25 * Math.PI) / 180;
const ADDENDUM = 0.86; // tooth height above and below the pitch circle, in modules
const DEDENDUM = 1.08;
const involute = (angle) => Math.tan(angle) - angle;

/** Tip radius of a gear with this many teeth. */
export const tipRadius = (teeth, pitch) =>
  pitch + ((pitch * 2) / teeth) * ADDENDUM;

/**
 * Outline of a spur gear, centred on 0,0, with one tooth centred on `phase`.
 * `pitch` is the pitch radius. The flanks are true involutes, so two gears of
 * the same module roll against each other without overlapping.
 * Returns [{ a, r }] in polar form.
 */
export function gearProfile(teeth, pitch, phase = 0) {
  const step = (Math.PI * 2) / teeth;
  const module = (pitch * 2) / teeth;
  const tip = tipRadius(teeth, pitch);
  const root = pitch - module * DEDENDUM;
  const base = pitch * Math.cos(PRESSURE);
  // Half the tooth's angle at radius r, with a little backlash at the pitch.
  const half = (r) =>
    step * 0.243 +
    involute(PRESSURE) -
    involute(Math.acos(Math.min(1, base / Math.max(r, base))));

  const from = Math.max(base, root);
  const flank = [root];
  for (let i = root < base ? 0 : 1; i <= 4; i++) {
    flank.push(from + ((tip - from) * i) / 4);
  }
  const out = [];
  for (let i = 0; i < teeth; i++) {
    const c = phase + i * step;
    flank.forEach((r) => out.push({ a: c - half(r), r }));
    out.push({ a: c, r: tip });
    for (let k = flank.length - 1; k >= 0; k--) {
      out.push({ a: c + half(flank[k]), r: flank[k] });
    }
    out.push({ a: c + step / 2, r: root });
  }
  return out;
}

export const gearPath = (teeth, pitch, phase) =>
  gearProfile(teeth, pitch, phase)
    .map(
      ({ a, r }, i) =>
        `${i ? "L" : "M"}${(Math.cos(a) * r).toFixed(2)} ${(
          Math.sin(a) * r
        ).toFixed(2)}`
    )
    .join("") + "Z";

/**
 * Phase of gear B so it meshes with gear A. A has a tooth at angle `rotA`; B
 * sits in the direction `dir` from A.
 */
export const meshPhase = (teethA, teethB, rotA, dir) =>
  dir + Math.PI + Math.PI / teethB - ((rotA - dir) * teethA) / teethB;
