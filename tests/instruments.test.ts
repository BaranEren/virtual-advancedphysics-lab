// The instruments copied from the chemistry repos (docs/ENGINES.md), each held
// to what its opening comment promises, on many benches. There they are tested
// inside the labs that use them; here no lab does yet, so they have a test of
// their own.
import { describe, expect, it } from 'vitest';
import { findPeaks, halfWidth } from '../src/core/peaks';
import { QuietRng, Rng } from '../src/core/rng';
import { formatPM, linearFit, originFit, zeroCrossingError } from '../src/core/stats';
import { Balance, TopPanBalance } from '../src/instruments/balance';
import { DcSupply } from '../src/instruments/dc-supply';
import { Multimeter, range } from '../src/instruments/multimeter';
import { PowerSupply } from '../src/instruments/power-supply';
import { Barometer, PressureSensor, formatSensor } from '../src/instruments/pressure-sensor';
import { DigitalThermometer, GlassThermometer, PrecisionThermometer } from '../src/instruments/thermometer';
import { Voltmeter, formatVolts } from '../src/instruments/voltmeter';

const BENCHES = 300;
/** Every bench's instrument with its own hidden errors, and a stream of noise. */
function benches<T>(make: (setup: Rng) => T, check: (it: T, noise: Rng, seed: number) => void): void {
  for (let seed = 1; seed <= BENCHES; seed++) check(make(Rng.derive(seed, 'setup')), Rng.derive(seed, 'noise'), seed);
}
const mean = (xs: number[]) => xs.reduce((a, b) => a + b, 0) / xs.length;

describe('random numbers', () => {
  it('repeat for a seed, differ between labels, and go on from a saved state', () => {
    const a = Rng.derive(42, 'a');
    const again = Rng.derive(42, 'a');
    const b = Rng.derive(42, 'b');
    const xs = Array.from({ length: 5 }, () => a.normal());
    expect(Array.from({ length: 5 }, () => again.normal())).toEqual(xs);
    expect(Array.from({ length: 5 }, () => b.normal())).not.toEqual(xs);
    const later = new Rng(1);
    later.state = a.state;
    expect(later.normal()).toBe(a.normal());
  });

  it('have the mean and the spread asked for, and none in the quiet stream', () => {
    const r = new Rng(7);
    const xs = Array.from({ length: 20000 }, () => r.normal(3, 2));
    const m = mean(xs);
    expect(Math.abs(m - 3)).toBeLessThan(0.06);
    expect(Math.abs(Math.sqrt(mean(xs.map((x) => (x - m) ** 2))) - 2)).toBeLessThan(0.05);
    const q = new QuietRng();
    expect([q.normal(3), q.uniform(2, 4), q.chance()]).toEqual([3, 3, false]);
  });
});

describe('statistics', () => {
  it('fit a straight line with the errors of the textbook formulas', () => {
    // by hand: x̄ = 3, ȳ = 6, Sxx = 10, Sxy = 20, so y = 2x, and the residuals' squares sum to 0.16
    const f = linearFit([1, 2, 3, 4, 5], [2.2, 3.7, 6.1, 7.9, 10.1])!;
    expect(f.slope).toBeCloseTo(2, 10);
    expect(f.intercept).toBeCloseTo(0, 10);
    expect(f.seSlope).toBeCloseTo(Math.sqrt(0.16 / 3 / 10), 10);
    expect(f.seIntercept).toBeCloseTo(Math.sqrt((0.16 / 3) * (1 / 5 + 9 / 10)), 10);
    expect(zeroCrossingError(f, 3)).toBeGreaterThan(0);
    expect(linearFit([1, 2], [1, 2])).toBeNull();
    expect(originFit([1, 2, 3], [2, 4, 6])!.slope).toBeCloseTo(2, 12);
  });

  it('give no error to a line that its points lie on: what is left over is rounding', () => {
    const xs = [0, 0.1, 0.3, 0.7, 1.1];
    for (const [a, b] of [[0.979, 0], [1.3, 0.2], [-7e-7, 3e-7], [6.1e9, 0]]) {
      const f = linearFit(xs, xs.map((x) => a * x + b))!;
      expect([f.seSlope, f.seIntercept, f.r2]).toEqual([0, 0, 1]);
      expect(f.slope / a).toBeCloseTo(1, 10);
      if (b === 0) expect(f.intercept).toBe(0);
      else expect(f.intercept / b).toBeCloseTo(1, 10);
    }
    expect(originFit(xs, xs.map((x) => 0.979 * x))!.seSlope).toBe(0);
    expect(formatPM(0.979, 0)).toBe('0.9790');
    // a real scatter counts, however small
    expect(linearFit(xs, xs.map((x, i) => x + (i % 2) * 1e-9))!.seSlope).toBeGreaterThan(1e-10);
  });

  it('write a value with its error to two figures', () => {
    expect(formatPM(9.8123, 0.0234)).toBe('9.812 ± 0.023');
    expect(formatPM(-1.7588e11, 2.3e8)).toBe('(−1.7588 ± 0.0023) × 10¹¹');
    // a value smaller than its error keeps the error's scale, and no minus on a nought
    expect(formatPM(-0.0002, 0.0637)).toBe('0.000 ± 0.064');
    expect(formatPM(0.004, 0.0637)).toBe('0.004 ± 0.064');
    expect(formatPM(0, 2.1e-5)).toBe('(0.0 ± 2.1) × 10⁻⁵');
  });

  it('find a peak and its width', () => {
    const pts = Array.from({ length: 201 }, (_, i) => ({ x: i, y: Math.exp(-0.5 * ((i - 83.4) / 9) ** 2) }));
    const [p, ...rest] = findPeaks(pts);
    expect(rest).toEqual([]);
    expect(p.x).toBeCloseTo(83.4, 1);
    expect(halfWidth(pts, p)!.nm).toBeCloseTo(9 * 2.3548, 1);
  });
});

describe('balances', () => {
  it('weigh by difference to a few tenths of a milligram', () => {
    benches((s) => new Balance(s), (b, noise) => {
      for (let t = 0; t < 60; t++) b.step(1, noise);
      const d = b.read(52.3456, noise) - b.read(50, noise);
      expect(Math.abs(d - 2.3456)).toBeLessThan(0.0011);
      b.tare();
      expect(Math.abs(b.read(0, noise))).toBeLessThanOrEqual(0.0004);
    });
  });

  it('weigh a kilogram to half a gram on the top-pan balance', () => {
    benches((s) => new TopPanBalance(s), (b, noise) => expect(Math.abs(b.read(1000, noise) - 1000)).toBeLessThanOrEqual(0.5));
  });
});

describe('thermometers', () => {
  it('follow the temperature around them and read near it', () => {
    benches((s) => [new DigitalThermometer(s, 20), new GlassThermometer(s, 20), new PrecisionThermometer(s, 20)] as const, ([d, g, p], noise) => {
      d.step(5, 40, 5);
      expect(d.T).toBeCloseTo(40 - 20 / Math.E, 9);
      for (let t = 0; t < 300; t++) {
        d.step(1, 40, 5);
        g.step(1, 40);
        p.step(1, 40, 5, noise);
      }
      expect(Math.abs(d.read(noise) - 40)).toBeLessThan(0.7);
      expect(Math.abs(g.read(noise) - 40)).toBeLessThan(0.4);
      expect(Math.abs(p.read(noise) - 40)).toBeLessThan(0.4);
    });
  });
});

describe('electrical meters and supplies', () => {
  it('the multimeter stays inside ±(0.5 % + 2 digits) on volts and ±(1 % + 2 digits) on amperes', () => {
    benches((s) => new Multimeter(s), (m, noise) => {
      for (const [id, x, limit] of [['V20', 12.34, 0.005], ['mV2000', 1.234, 0.005], ['mA20', 0.01234, 0.01], ['mA200', 0.1234, 0.01]] as const) {
        m.range = id;
        const got = m.read(x, 100, noise);
        expect(got.value).not.toBeNull();
        expect(Math.abs(got.value! - x), `${id}: ${got.shown}`).toBeLessThanOrEqual(limit * x + 2 * range(id).count);
      }
      m.range = 'mV200';
      expect(m.read(0.5, 100, noise)).toEqual({ shown: 'OL', value: null });
      expect(m.read(-0.5, 100, noise).shown).toBe('−OL');
    });
  });

  it('the bench voltmeter reads a cell to a few tenths of a millivolt, and short when it loads the source', () => {
    benches((s) => new Voltmeter(s), (v, noise) => {
      expect(Math.abs(v.read(1.1, 10, noise) - 1.1)).toBeLessThan(0.0005);
      const loaded = v.read(1.1, 1e5, noise);
      v.hiZ = true;
      expect(v.read(1.1, 1e5, noise) - loaded).toBeGreaterThan(0.009);
    });
    expect(formatVolts(1.10372)).toBe(' 1.10372');
    expect(formatVolts(-3)).toBe('−OL');
  });

  it('the DC supply holds the voltage, then the current at its limit', () => {
    benches((s) => new DcSupply(s), (p, noise) => {
      const R = 10;
      p.vSet = 5;
      p.iSet = 1;
      expect(p.output((I) => I * R, 0, false)).toEqual({ V: 0, I: 0, mode: 'off' });
      p.on = true;
      const cv = p.output((I) => I * R, 0, false);
      expect(cv.mode).toBe('CV');
      expect(Math.abs(cv.V - 5)).toBeLessThan(0.05);
      expect(cv.I).toBeCloseTo(cv.V / R, 6);
      const shown = p.show(cv, noise);
      expect(Math.abs(shown.V - cv.V)).toBeLessThan(0.05);
      p.iSet = 0.2;
      const cc = p.output((I) => I * R, 0, false);
      expect(cc.mode).toBe('CC');
      expect(Math.abs(cc.I - 0.2)).toBeLessThan(0.005);
      expect(cc.V).toBeCloseTo(cc.I * R, 9);
      expect(p.output((I) => I * R, 0, true)).toEqual({ V: p.vTrue(), I: 0, mode: 'CV' });
    });
  });

  it('the heater supply loses a little of its power in the leads', () => {
    benches((s) => new PowerSupply(s), (p, noise) => {
      const { V, I } = p.output();
      const m = p.readMeters(noise);
      expect(Math.abs(m.V * m.I - V * I) / (V * I)).toBeLessThan(0.02);
      const lost = 1 - p.heaterPower() / (V * I);
      expect(lost).toBeGreaterThan(0.005);
      expect(lost).toBeLessThan(0.03);
    });
  });
});

describe('pressure sensor and barometer', () => {
  it('read near the true pressure and show overload', () => {
    benches((s) => [new PressureSensor(s), new Barometer(s)] as const, ([p, b], noise) => {
      expect(Math.abs(p.read(1013, noise) - 1013)).toBeLessThan(3 + 0.008 * 1013 + 0.5);
      expect(Math.abs(b.read(1013, noise) - 1013)).toBeLessThan(1);
      expect(Math.abs(b.readT(21, noise) - 21)).toBeLessThan(0.7);
    });
    expect(formatSensor(2100)).toBe('OL');
    expect(formatSensor(-0.4)).toBe('−0.4');
  });
});
