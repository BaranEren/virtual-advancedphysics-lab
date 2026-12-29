// Ordinary least-squares straight line with standard errors, as reported by
// typical instrument software and spreadsheet LINEST.

export interface LineFit {
  slope: number;
  intercept: number;
  seSlope: number;
  seIntercept: number;
  r2: number;
  n: number;
}

/** Below this share of the largest |y|, what is left of a value is the computer's rounding. */
const ROUNDING = 1e-12;
/** The sum of the squares left over by a fit: 0 when the points lie on the line and only rounding is left. */
function leftOver(ys: number[], fitted: (i: number) => number): { ssr: number; tiny: number } {
  const tiny = ROUNDING * ys.reduce((m, y) => Math.max(m, Math.abs(y)), 0);
  const ssr = ys.reduce((a, y, i) => a + (y - fitted(i)) ** 2, 0);
  return { ssr: ssr <= ys.length * tiny ** 2 ? 0 : ssr, tiny };
}

export function linearFit(xs: number[], ys: number[]): LineFit | null {
  const n = xs.length;
  if (n < 3) return null;
  let mx = 0;
  let my = 0;
  for (let i = 0; i < n; i++) {
    mx += xs[i];
    my += ys[i];
  }
  mx /= n;
  my /= n;
  let sxx = 0;
  let sxy = 0;
  let syy = 0;
  for (let i = 0; i < n; i++) {
    const dx = xs[i] - mx;
    const dy = ys[i] - my;
    sxx += dx * dx;
    sxy += dx * dy;
    syy += dy * dy;
  }
  if (sxx === 0) return null;
  const slope = sxy / sxx;
  let intercept = my - slope * mx;
  const { ssr, tiny } = leftOver(ys, (i) => intercept + slope * xs[i]);
  if (ssr === 0 && Math.abs(intercept) <= tiny) intercept = 0;
  const s2 = ssr / (n - 2);
  return {
    slope,
    intercept,
    seSlope: Math.sqrt(s2 / sxx),
    seIntercept: Math.sqrt(s2 * (1 / n + (mx * mx) / sxx)),
    r2: syy > 0 ? 1 - ssr / syy : 1,
    n,
  };
}

/** Least-squares line through the origin, y = slope·x (intercept and its error are zero). */
export function originFit(xs: number[], ys: number[]): LineFit | null {
  const n = xs.length;
  if (n < 2) return null;
  let sxx = 0;
  let sxy = 0;
  let syy = 0;
  for (let i = 0; i < n; i++) {
    sxx += xs[i] * xs[i];
    sxy += xs[i] * ys[i];
    syy += ys[i] * ys[i];
  }
  if (sxx === 0) return null;
  const slope = sxy / sxx;
  const { ssr } = leftOver(ys, (i) => slope * xs[i]);
  return { slope, intercept: 0, seSlope: Math.sqrt(ssr / (n - 1) / sxx), seIntercept: 0, r2: syy > 0 ? 1 - ssr / syy : 1, n };
}

/**
 * Standard error of the point x0 = −intercept/slope where a fitted line
 * crosses zero. Slope and intercept are correlated (their covariance is
 * −x̄·seSlope²), so their relative errors cannot simply be added:
 * σ(x0)² = (seIntercept² + seSlope²·x0·(x0 − 2x̄)) / slope².
 */
export function zeroCrossingError(fit: LineFit, xMean: number, x0 = -fit.intercept / fit.slope): number {
  return Math.sqrt(Math.max(0, fit.seIntercept ** 2 + fit.seSlope ** 2 * x0 * (x0 - 2 * xMean))) / Math.abs(fit.slope);
}

/** Typographic minus for display. */
export const minus = (text: string): string => text.replace(/-/g, '−');

/** "value ± error" with the error to two significant figures, in shared scientific notation when needed. */
export function formatPM(value: number, err: number): string {
  return minus(formatPMRaw(value, err));
}

function formatPMRaw(value: number, err: number): string {
  if (!Number.isFinite(value)) return '—';
  if (!(err > 0) || !Number.isFinite(err)) return value.toPrecision(4);
  const errExp = Math.floor(Math.log10(err)) - 1; // keep two digits of the error
  // a value smaller than its error is written on the error's scale
  const valExp = Math.floor(Math.log10(Math.max(Math.abs(value), err)));
  const fixed = (x: number, d: number) => x.toFixed(d).replace(/^-(0\.?0*)$/, '$1');
  if (valExp >= -2 && valExp < 4) {
    const d = Math.max(0, -errExp);
    return `${fixed(value, d)} ± ${err.toFixed(d)}`;
  }
  const scale = Math.pow(10, valExp);
  const d = Math.max(0, valExp - errExp);
  return `(${fixed(value / scale, d)} ± ${(err / scale).toFixed(d)}) × 10${superscript(valExp)}`;
}

const SUP: Record<string, string> = { '-': '⁻', '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' };
export function superscript(n: number): string {
  return String(n)
    .split('')
    .map((c) => SUP[c] ?? c)
    .join('');
}
