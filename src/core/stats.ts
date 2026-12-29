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
  const intercept = my - slope * mx;
  let ssr = 0;
  for (let i = 0; i < n; i++) {
    const r = ys[i] - (intercept + slope * xs[i]);
    ssr += r * r;
  }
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
  let ssr = 0;
  for (let i = 0; i < n; i++) ssr += (ys[i] - slope * xs[i]) ** 2;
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
  const valExp = value === 0 ? 0 : Math.floor(Math.log10(Math.abs(value)));
  if (valExp >= -2 && valExp < 4) {
    const d = Math.max(0, -errExp);
    return `${value.toFixed(d)} ± ${err.toFixed(d)}`;
  }
  const scale = Math.pow(10, valExp);
  const d = Math.max(0, valExp - errExp);
  return `(${(value / scale).toFixed(d)} ± ${(err / scale).toFixed(d)}) × 10${superscript(valExp)}`;
}

const SUP: Record<string, string> = { '-': '⁻', '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' };
export function superscript(n: number): string {
  return String(n)
    .split('')
    .map((c) => SUP[c] ?? c)
    .join('');
}
