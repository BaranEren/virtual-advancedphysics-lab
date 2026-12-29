// A handheld 3½-digit digital multimeter with a rotary switch, as on the
// benches of first-year labs: manual DC voltage ranges (200 mV, 2000 mV,
// 20 V) and DC current ranges (200 µA, 2000 µA, 20 mA, 200 mA), a red lead in
// the VΩmA socket and a black lead in COM. Written here for Lab 23: the
// physical chemistry repo has a 5½-digit bench voltmeter
// (src/instruments/voltmeter.ts), not a handheld multimeter.
//
// What makes its numbers imperfect, all on purpose (the bench's own meter
// stays inside the usual specification of such meters, ±(0.5 % + 2 digits)
// on DC volts and ±(1 % + 2 digits) on DC current):
//  - a hidden gain error and zero offset on the voltage ranges, and another
//    pair on the current ranges
//  - a 10 MΩ input on the voltage ranges, which draws a little current: a
//    source with internal resistance R reads short by E·R/(R + 10 MΩ)
//  - a shunt on each current range (1 kΩ on 200 µA down to 1 Ω on 200 mA),
//    which is itself the load the current flows through: its burden is
//    0.2 V at full scale
//  - the last digit flickers, and with nothing between the leads (or a
//    source of very high resistance) the voltage ranges pick up hum and
//    wander by a few millivolts
//  - beyond the range the display shows OL; it updates 2.5 times a second

import type { Rng } from '../core/rng';

export type RangeId = 'off' | 'mV200' | 'mV2000' | 'V20' | 'uA200' | 'uA2000' | 'mA20' | 'mA200';

export interface RangeSpec {
  id: RangeId;
  kind: 'off' | 'V' | 'A';
  /** The dial's label, the range's name ("2000 mV DC") and the unit the display shows. */
  label: string;
  name: string;
  unit: string;
  /** The value of one count of the display, in volts or amperes, and the unit's size in volts or amperes. */
  count: number;
  scale: number;
  /** Decimals the display shows in its unit. */
  decimals: number;
  /** The meter's resistance between its leads on this range, Ω (Infinity when off). */
  r: number;
}

/** The input resistance on the voltage ranges, Ω. */
export const R_IN = 10e6;
/** Seconds of lab time between two updates of the display. */
export const UPDATE_S = 0.4;
/** The largest count the display shows: 1999. */
export const MAX_COUNT = 1999;

export const RANGES: RangeSpec[] = [
  { id: 'off', name: 'OFF', kind: 'off', label: 'OFF', unit: '', count: 1, scale: 1, decimals: 0, r: Infinity },
  { id: 'mV200', name: '200 mV DC', kind: 'V', label: '200m', unit: 'mV', count: 1e-4, scale: 1e-3, decimals: 1, r: R_IN },
  { id: 'mV2000', name: '2000 mV DC', kind: 'V', label: '2000m', unit: 'mV', count: 1e-3, scale: 1e-3, decimals: 0, r: R_IN },
  { id: 'V20', name: '20 V DC', kind: 'V', label: '20', unit: 'V', count: 1e-2, scale: 1, decimals: 2, r: R_IN },
  { id: 'uA200', name: '200 µA DC', kind: 'A', label: '200µ', unit: 'µA', count: 1e-7, scale: 1e-6, decimals: 1, r: 1000 },
  { id: 'uA2000', name: '2000 µA DC', kind: 'A', label: '2000µ', unit: 'µA', count: 1e-6, scale: 1e-6, decimals: 0, r: 100 },
  { id: 'mA20', name: '20 mA DC', kind: 'A', label: '20m', unit: 'mA', count: 1e-5, scale: 1e-3, decimals: 2, r: 10 },
  { id: 'mA200', name: '200 mA DC', kind: 'A', label: '200m', unit: 'mA', count: 1e-4, scale: 1e-3, decimals: 1, r: 1 },
];

export const range = (id: RangeId): RangeSpec => RANGES.find((r) => r.id === id) ?? RANGES[0];

/** The range's name: "2000 mV DC". */
export const rangeName = (id: RangeId): string => range(id).name;

export interface MultimeterState {
  range: RangeId;
  /** What the display shows now, and the value it stands for (V or A; null: OL or off). */
  shown: string;
  value: number | null;
  /** The lab time of the last update. */
  at: number;
  /** The slow wander of open leads, V. */
  float: number;
}

/** One update of the display: what it reads, from the true voltage or current at the meter's input. */
export interface Display {
  shown: string;
  value: number | null;
}

export class Multimeter {
  /** Hidden: relative gain errors and zero offsets (V, and A). */
  readonly gainV: number;
  readonly offsetV: number;
  readonly gainA: number;
  readonly offsetA: number;

  range: RangeId = 'off';
  shown = '';
  value: number | null = null;
  at = -Infinity;
  float = 0;

  constructor(setup: Rng) {
    const clip = (x: number, m: number) => Math.max(-m, Math.min(m, x));
    this.gainV = clip(setup.normal(0, 0.0012), 0.0035);
    this.offsetV = clip(setup.normal(0, 30e-6), 80e-6);
    this.gainA = clip(setup.normal(0, 0.0025), 0.007);
    this.offsetA = clip(setup.normal(0, 0.03e-6), 0.1e-6);
  }

  get spec(): RangeSpec {
    return range(this.range);
  }

  /** Let the open-lead wander follow the clock: a slow random walk that relaxes to zero. */
  step(dt: number, noise: Rng): void {
    const tau = 20;
    this.float += -this.float * Math.min(1, dt / tau) + noise.normal(0, 0.004 * Math.sqrt((2 * Math.min(dt, tau)) / tau));
  }

  /**
   * What the display shows for a true input `x` (V across the leads on a
   * voltage range, A through the meter on a current range), with `rSource`
   * the resistance the leads see (Ω; Infinity for open leads).
   */
  read(x: number, rSource: number, noise: Rng): Display {
    const r = this.spec;
    if (r.kind === 'off') return { shown: '', value: null };
    let v: number;
    if (r.kind === 'V') {
      // hum and the wander of open leads reach the input through the source's resistance
      const pick = Number.isFinite(rSource) ? rSource / (rSource + 1e6) : 1;
      v = x * (1 + this.gainV) + this.offsetV + pick * (this.float + noise.normal(0, 0.0015));
    } else {
      v = x * (1 + this.gainA) + this.offsetA;
    }
    const counts = Math.round(v / r.count + noise.normal(0, 0.3));
    if (Math.abs(counts) > MAX_COUNT) return { shown: counts < 0 ? '−OL' : 'OL', value: null };
    const inUnit = (counts * r.count) / r.scale;
    const text = Math.abs(inUnit).toFixed(r.decimals);
    return { shown: `${counts < 0 ? '−' : ''}${text}`, value: counts * r.count };
  }

  state(): MultimeterState {
    return { range: this.range, shown: this.shown, value: this.value, at: this.at, float: this.float };
  }

  restore(s: MultimeterState): void {
    this.range = s.range;
    this.shown = s.shown;
    this.value = s.value;
    this.at = s.at;
    this.float = s.float;
  }
}
