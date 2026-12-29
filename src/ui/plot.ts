// Canvas scatter/line plot with "nice" axes, up to three series, an optional
// fitted line, and a hit test for hover tooltips.

/** A point of a series, in the units of the axes. (In the chemistry repos this comes from the UV-Vis bench.) */
export interface Point {
  x: number;
  y: number;
}

export interface Series {
  name: string;
  points: Point[];
  /** CSS custom property holding the series colour, e.g. --series-1. */
  colour: string;
  joined: boolean;
}

export interface FitLine {
  x1: number;
  x2: number;
  slope: number;
  intercept: number;
}

export interface PlotSpec {
  xLabel: string;
  yLabel: string;
  series: Series[];
  fit?: FitLine | null;
  /** Further dashed lines, e.g. fore- and after-period fits extrapolated. */
  lines?: FitLine[];
  /** Shaded x ranges, e.g. the windows those lines were fitted over. */
  bands?: [number, number][];
  /** Vertical marker lines at these x values. */
  marks?: number[];
  /** Let the y axis start away from zero (default: always show zero). */
  freeY?: boolean;
  /** The y axis never starts below this, e.g. 0 for a quantity that cannot be negative. */
  minY?: number;
  /** Widen the x range by this fraction on each side, so points do not sit on the frame. */
  padX?: number;
  /** Always show x = 0, e.g. for a line through the origin. */
  zeroX?: boolean;
  /** A fixed x range, e.g. a mole fraction from 0 to 1 with a little room on each side. */
  xLimits?: [number, number];
  /** A fixed y range, the same way. */
  yLimits?: [number, number];
  /** The smallest y range shown, so that noise on a flat line does not fill the plot. */
  minSpanY?: number;
  /** Draw the x axis from high to low, as infrared spectra are (the wavenumber falls to the right). */
  reverseX?: boolean;
}

export interface Hit {
  series: number;
  index: number; // among the plotted (finite) points
  cx: number;
  cy: number;
  x: number;
  y: number;
}

export interface PlotHandle {
  nearest(px: number, py: number): Hit | null;
  /** The x value under a pixel column, or null outside the plot area. */
  xAt(px: number): number | null;
}

function niceStep(range: number, target: number): number {
  const raw = range / target;
  const mag = Math.pow(10, Math.floor(Math.log10(raw)));
  const r = raw / mag;
  const nice = r < 1.5 ? 1 : r < 3 ? 2 : r < 7 ? 5 : 10;
  return nice * mag;
}

function cssVar(el: Element, name: string, fallback: string): string {
  return getComputedStyle(el).getPropertyValue(name).trim() || fallback;
}

export function drawPlot(canvas: HTMLCanvasElement, spec: PlotSpec, hover: Hit | null = null): PlotHandle {
  const none: PlotHandle = { nearest: () => null, xAt: () => null };
  const dpr = window.devicePixelRatio || 1;
  const w = canvas.clientWidth;
  const h = canvas.clientHeight;
  if (w === 0 || h === 0) return none;
  if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
  }
  const ctx = canvas.getContext('2d')!;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);

  const ink = cssVar(canvas, '--ink', '#111');
  const ink2 = cssVar(canvas, '--ink-2', '#555');
  const grid = cssVar(canvas, '--line', '#ddd');
  const surface = cssVar(canvas, '--panel', '#fff');
  ctx.font = '12px system-ui, sans-serif';

  const series = spec.series.map((s) => ({ ...s, pts: s.points.filter((p) => Number.isFinite(p.y) && Number.isFinite(p.x)) }));
  const all = series.flatMap((s) => s.pts);
  const top = 12, bottom = 40;
  const ph = h - top - bottom;

  let xmin = 0, xmax = 1, ymin = 0, ymax = 1;
  if (all.length) {
    xmin = Math.min(...all.map((p) => p.x));
    xmax = Math.max(...all.map((p) => p.x));
    if (spec.zeroX) xmin = Math.min(0, xmin);
    const lo = Math.min(...all.map((p) => p.y));
    const hi = Math.max(...all.map((p) => p.y));
    ymin = spec.freeY ? lo : Math.min(0, lo);
    ymax = spec.freeY ? hi : Math.max(0, hi);
    if (xmax - xmin < 1e-9) xmax = xmin + 1;
    if (spec.minSpanY && ymax - ymin < spec.minSpanY) {
      const mid = (ymax + ymin) / 2;
      ymin = mid - spec.minSpanY / 2;
      ymax = mid + spec.minSpanY / 2;
    }
    if (spec.padX) {
      const px = (xmax - xmin) * spec.padX;
      xmin -= px;
      xmax += px;
      if (spec.zeroX && xmin < 0 && all.every((p) => p.x >= 0)) xmin = 0;
    }
    if (ymax - ymin < 1e-9) ymax = ymin + 0.1;
    const pad = (ymax - ymin) * 0.05;
    if (spec.freeY) {
      ymax += pad;
      ymin -= pad;
    } else {
      if (ymax > 0) ymax += pad;
      if (ymin < 0) ymin -= pad;
    }
    if (spec.minY !== undefined && ymin < spec.minY) ymin = spec.minY;
  }
  if (spec.yLimits) [ymin, ymax] = spec.yLimits;
  const ys = niceStep(ymax - ymin, Math.max(3, Math.floor(ph / 40)));
  if (!spec.yLimits) {
    ymin = Math.floor(ymin / ys + 1e-9) * ys;
    ymax = Math.ceil(ymax / ys - 1e-9) * ys;
  }
  const yFirst = spec.yLimits ? Math.ceil(ymin / ys - 1e-9) * ys : ymin;
  const yLast = spec.yLimits ? ymax + ys * 1e-6 : ymax + ys / 2;
  const dec = (s: number) => Math.max(0, -Math.floor(Math.log10(s) + 1e-9));
  const yText = (y: number) => (Math.abs(y) < ys / 1e6 ? 0 : y).toFixed(dec(ys)).replace('-', '−');
  // room on the left for the widest y tick label and the axis title
  let widest = 0;
  for (let y = yFirst; y <= yLast; y += ys) widest = Math.max(widest, ctx.measureText(yText(y)).width);
  const left = Math.max(60, Math.ceil(widest) + 28);
  if (spec.xLimits) [xmin, xmax] = spec.xLimits;
  const x0 = xmin, x1 = xmax;
  /** Round x ticks for a plot width; a fixed range keeps its ends, with ticks only at the round values inside it. */
  const xScale = (width: number) => {
    const step = niceStep(x1 - x0, Math.max(3, Math.floor(width / 80)));
    if (spec.xLimits) return { step, lo: x0, hi: x1, first: Math.ceil(x0 / step - 1e-9) * step, last: x1 + step * 1e-6 };
    const lo = Math.floor(x0 / step) * step, hi = Math.ceil(x1 / step) * step;
    return { step, lo, hi, first: lo, last: hi + step / 2 };
  };
  // room on the right for the half of the last x tick label that sticks out past the plot
  // (on a reversed axis the lowest tick is on the right)
  let right = 14;
  let sc = xScale(w - left - right);
  const tail = (width: number) => {
    const tick = spec.reverseX ? sc.first : sc.first + Math.floor((sc.last - sc.first) / sc.step + 1e-9) * sc.step;
    const inside = ((spec.reverseX ? tick - sc.lo : sc.hi - tick) / (sc.hi - sc.lo)) * width;
    return ctx.measureText(tick.toFixed(dec(sc.step))).width / 2 + 4 - inside;
  };
  const need = Math.ceil(tail(w - left - right));
  if (need > right) {
    right = need;
    sc = xScale(w - left - right);
    right = Math.max(right, Math.ceil(tail(w - left - right)));
  }
  const pw = w - left - right;
  const xs = sc.step, xFirst = sc.first, xLast = sc.last;
  xmin = sc.lo;
  xmax = sc.hi;
  const X = (x: number) => left + ((spec.reverseX ? xmax - x : x - xmin) / (xmax - xmin)) * pw;
  const Y = (y: number) => top + ph - ((y - ymin) / (ymax - ymin)) * ph;

  // recessive grid and tick labels
  ctx.strokeStyle = grid;
  ctx.fillStyle = ink2;
  ctx.lineWidth = 1;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'top';
  for (let x = xFirst; x <= xLast; x += xs) {
    ctx.beginPath();
    ctx.moveTo(Math.round(X(x)) + 0.5, top);
    ctx.lineTo(Math.round(X(x)) + 0.5, top + ph);
    ctx.stroke();
    ctx.fillText(x.toFixed(dec(xs)), X(x), top + ph + 6);
  }
  ctx.textAlign = 'right';
  ctx.textBaseline = 'middle';
  for (let y = yFirst; y <= yLast; y += ys) {
    ctx.beginPath();
    ctx.moveTo(left, Math.round(Y(y)) + 0.5);
    ctx.lineTo(left + pw, Math.round(Y(y)) + 0.5);
    ctx.stroke();
    ctx.fillText(yText(y), left - 6, Y(y));
  }
  ctx.textAlign = 'center';
  ctx.textBaseline = 'bottom';
  ctx.fillText(spec.xLabel, left + pw / 2, h - 2);
  ctx.save();
  ctx.translate(13, top + ph / 2);
  ctx.rotate(-Math.PI / 2);
  ctx.textBaseline = 'middle';
  ctx.fillText(spec.yLabel, 0, 0);
  ctx.restore();

  if (!all.length) {
    ctx.textBaseline = 'middle';
    ctx.fillText('No data yet', left + pw / 2, top + ph / 2);
    return none;
  }

  ctx.save();
  ctx.beginPath();
  ctx.rect(left, top, pw, ph);
  ctx.clip();

  // fit window and line under the data
  if (spec.fit) {
    const f = spec.fit;
    ctx.fillStyle = grid;
    ctx.globalAlpha = 0.45;
    ctx.fillRect(Math.min(X(f.x1), X(f.x2)), top, Math.abs(X(f.x2) - X(f.x1)), ph);
    ctx.globalAlpha = 1;
  }

  ctx.fillStyle = grid;
  ctx.globalAlpha = 0.45;
  for (const [a, b] of spec.bands ?? []) ctx.fillRect(Math.min(X(a), X(b)), top, Math.abs(X(b) - X(a)), ph);
  ctx.globalAlpha = 1;

  const multi = series.length > 1;
  series.forEach((s) => {
    const colour = cssVar(canvas, s.colour, '#2a78d6');
    ctx.strokeStyle = colour;
    ctx.fillStyle = colour;
    if (s.joined) {
      ctx.lineWidth = 2;
      ctx.lineJoin = 'round';
      ctx.beginPath();
      s.pts.forEach((p, i) => (i ? ctx.lineTo(X(p.x), Y(p.y)) : ctx.moveTo(X(p.x), Y(p.y))));
      ctx.stroke();
    } else {
      const r = s.pts.length > 80 ? 2.6 : 3.6;
      for (const p of s.pts) {
        ctx.beginPath();
        ctx.arc(X(p.x), Y(p.y), r, 0, Math.PI * 2);
        ctx.fill();
        if (multi) {
          ctx.lineWidth = 1;
          ctx.strokeStyle = surface;
          ctx.stroke();
        }
      }
    }
  });

  ctx.strokeStyle = ink;
  ctx.lineWidth = 2;
  ctx.setLineDash([6, 4]);
  for (const f of [...(spec.fit ? [spec.fit] : []), ...(spec.lines ?? [])]) {
    ctx.beginPath();
    ctx.moveTo(X(f.x1), Y(f.intercept + f.slope * f.x1));
    ctx.lineTo(X(f.x2), Y(f.intercept + f.slope * f.x2));
    ctx.stroke();
  }
  ctx.lineWidth = 1;
  ctx.setLineDash([2, 3]);
  for (const x of spec.marks ?? []) {
    ctx.beginPath();
    ctx.moveTo(Math.round(X(x)) + 0.5, top);
    ctx.lineTo(Math.round(X(x)) + 0.5, top + ph);
    ctx.stroke();
  }
  ctx.setLineDash([]);

  if (hover) {
    const s = series[hover.series];
    const p = s?.pts[hover.index];
    if (p) {
      ctx.strokeStyle = ink;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(X(p.x), Y(p.y), 6, 0, Math.PI * 2);
      ctx.stroke();
    }
  }
  ctx.restore();

  return {
    nearest(px: number, py: number): Hit | null {
      let best: Hit | null = null;
      let bestD = 18 * 18;
      series.forEach((s, si) => {
        s.pts.forEach((p, i) => {
          const cx = X(p.x);
          const cy = Y(p.y);
          const d = (cx - px) ** 2 + (cy - py) ** 2;
          if (d < bestD) {
            bestD = d;
            best = { series: si, index: i, cx, cy, x: p.x, y: p.y };
          }
        });
      });
      return best;
    },
    xAt(px: number): number | null {
      if (px < left || px > left + pw) return null;
      const u = (px - left) / pw;
      return spec.reverseX ? xmax - u * (xmax - xmin) : xmin + u * (xmax - xmin);
    },
  };
}
