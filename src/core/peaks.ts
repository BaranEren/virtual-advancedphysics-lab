// Peak picking on a scanned spectrum, as instrument software does it: local
// maxima that stand out from the valleys on both sides by at least a
// threshold, each refined by a least-squares parabola through the points
// around it. The maxima and valleys are looked for on a lightly smoothed copy
// (a 7-point running mean), so that noise on a flat stretch is not taken for
// peaks; the positions and heights come from the parabola through the
// measured points. Also the full width at half height of a band.

export interface XY {
  x: number;
  y: number;
}

export interface Peak {
  /** Position from the parabola, and the height of the parabola there. */
  x: number;
  y: number;
  /** How far the peak stands out above the higher of its two neighbouring valleys. */
  prominence: number;
}

/** Points 3 either side are used for the parabola. */
const HALF = 3;

/**
 * Least-squares parabola through pts[i-HALF..i+HALF]: its vertex, or null if it
 * does not curve down. With `reach`, only the points within that distance in x
 * (and at least the two next to it) are used, so that a coarse scan (a point
 * every 4 nm) is not fitted over ±12 nm.
 */
function vertex(pts: XY[], i: number, reach?: number): { x: number; y: number } | null {
  let lo = Math.max(0, i - HALF);
  let hi = Math.min(pts.length - 1, i + HALF);
  const x0 = pts[i].x;
  if (reach !== undefined) {
    const r = Math.max(reach, i > 0 ? x0 - pts[i - 1].x : 0, i < pts.length - 1 ? pts[i + 1].x - x0 : 0);
    while (lo < i && x0 - pts[lo].x > r + 1e-9) lo++;
    while (hi > i && pts[hi].x - x0 > r + 1e-9) hi--;
  }
  if (hi - lo < 2) return null;
  let s0 = 0, s1 = 0, s2 = 0, s3 = 0, s4 = 0, t0 = 0, t1 = 0, t2 = 0;
  for (let k = lo; k <= hi; k++) {
    const u = pts[k].x - x0;
    const y = pts[k].y;
    s0 += 1;
    s1 += u;
    s2 += u * u;
    s3 += u * u * u;
    s4 += u * u * u * u;
    t0 += y;
    t1 += u * y;
    t2 += u * u * y;
  }
  // normal equations for y = a + b u + c u²
  const M = [
    [s0, s1, s2],
    [s1, s2, s3],
    [s2, s3, s4],
  ];
  const det = (m: number[][]) => m[0][0] * (m[1][1] * m[2][2] - m[1][2] * m[2][1]) - m[0][1] * (m[1][0] * m[2][2] - m[1][2] * m[2][0]) + m[0][2] * (m[1][0] * m[2][1] - m[1][1] * m[2][0]);
  const D = det(M);
  if (D === 0) return null;
  const col = (j: number, v: number[]) => M.map((row, r) => row.map((x, c) => (c === j ? v[r] : x)));
  const t = [t0, t1, t2];
  const a = det(col(0, t)) / D;
  const b = det(col(1, t)) / D;
  const c = det(col(2, t)) / D;
  if (!(c < 0)) return null;
  const u = -b / (2 * c);
  if (Math.abs(u) > 1.5 * Math.abs(pts[Math.min(pts.length - 1, i + 1)].x - x0 || 1)) return null;
  return { x: x0 + u, y: a + b * u + c * u * u };
}

/** Peaks of a spectrum (points in order of x) that stand out by at least `threshold`; `reach` limits the parabola (see vertex). */
export function findPeaks(points: XY[], threshold = 0.01, reach?: number): Peak[] {
  const pts = points.filter((p) => Number.isFinite(p.y)).sort((a, b) => a.x - b.x);
  const sm = pts.map((_, i) => {
    let s = 0;
    let n = 0;
    for (let k = Math.max(0, i - HALF); k <= Math.min(pts.length - 1, i + HALF); k++) {
      s += pts[k].y;
      n++;
    }
    return s / n;
  });
  const out: Peak[] = [];
  let lastTop = -1;
  for (let i = 1; i < pts.length - 1; i++) {
    const y = sm[i];
    // the highest point of the smoothed curve within HALF either side (the first of equal ones)
    let top = true;
    for (let k = Math.max(0, i - HALF); k <= Math.min(pts.length - 1, i + HALF); k++) {
      if (k === i) continue;
      if (sm[k] > y || (sm[k] === y && k < i)) {
        top = false;
        break;
      }
    }
    if (!top) continue;
    // the valley on each side: the lowest point before the curve rises above this peak
    let left = y;
    for (let k = i - 1; k >= 0 && sm[k] <= y; k--) left = Math.min(left, sm[k]);
    let right = y;
    for (let k = i + 1; k < pts.length && sm[k] <= y; k++) right = Math.min(right, sm[k]);
    const prominence = y - Math.max(left, right);
    if (prominence < threshold) continue;
    // the parabola goes through the measured points around the highest of them
    let j = i;
    for (let k = Math.max(0, i - HALF); k <= Math.min(pts.length - 1, i + HALF); k++) if (pts[k].y > pts[j].y) j = k;
    // two maxima of the smoothed curve around the same measured point are one peak
    if (j === lastTop) continue;
    lastTop = j;
    const v = vertex(pts, j, reach);
    out.push({ x: v ? v.x : pts[j].x, y: v ? v.y : pts[j].y, prominence });
  }
  return out;
}

/** The highest peak of a spectrum, or null. */
export function mainPeak(points: XY[], threshold = 0.01): Peak | null {
  const ps = findPeaks(points, threshold);
  return ps.length ? ps.reduce((a, b) => (b.y > a.y ? b : a)) : null;
}

/**
 * Full width at half height of the band around a peak: where the spectrum
 * falls to half the peak's height on either side (linear interpolation
 * between points), in nm and in cm⁻¹. Null if it does not fall that far
 * within the scan.
 */
export function halfWidth(points: XY[], peak: { x: number; y: number }, base = 0): { lo: number; hi: number; nm: number; cm: number } | null {
  const pts = points.filter((p) => Number.isFinite(p.y)).sort((a, b) => a.x - b.x);
  if (!pts.length) return null;
  const half = base + (peak.y - base) / 2;
  // the point nearest the peak
  let p = 0;
  for (let k = 1; k < pts.length; k++) if (Math.abs(pts[k].x - peak.x) < Math.abs(pts[p].x - peak.x)) p = k;
  const cross = (a: XY, b: XY) => a.x + ((half - a.y) / (b.y - a.y)) * (b.x - a.x);
  let lo: number | null = null;
  for (let k = p; k > 0; k--) {
    if (pts[k - 1].y < half) {
      lo = cross(pts[k - 1], pts[k]);
      break;
    }
  }
  let hi: number | null = null;
  for (let k = p; k < pts.length - 1; k++) {
    if (pts[k + 1].y < half) {
      hi = cross(pts[k], pts[k + 1]);
      break;
    }
  }
  if (lo === null || hi === null) return null;
  return { lo, hi, nm: hi - lo, cm: 1e7 / lo - 1e7 / hi };
}
