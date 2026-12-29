// A laboratory DC power supply, 0–30 V and 0–1 A, as on the benches of
// first-year labs: a voltage knob and a current-limit knob, an output switch,
// and two displays (volts to 0.01 V, as 15.00; amperes to 0.001 A, as
// 0.150). It holds the voltage set (constant voltage, CV) until the load
// would draw more than the current limit; then it holds the current at the
// limit and lets the voltage fall to what that current needs (constant
// current, CC). A lamp shows which. Like most bench supplies it can only
// source current: a load with a voltage of its own above the setting (a
// charged cell) draws nothing and holds the terminals at its own voltage.
// Written here for Lab 24: the physical chemistry repo's power supply
// (power-supply.ts) drives a fixed heater resistance at a set voltage, with
// no current limit.
//
// What makes its numbers imperfect, all on purpose:
//  - the output differs a little from each knob's setting (the voltage by
//    up to about ±0.5 % and 20 mV, the current limit by up to about ±1 %
//    and 2 mA), and wanders slowly by about ±0.1 %
//  - each display has its own small gain error and zero offset, and shows
//    the voltage only to 0.01 V and the current only to 0.001 A
//  - the last digit flickers

import type { Rng } from '../core/rng';

export const SUPPLY_V_MAX = 30;
export const SUPPLY_I_MAX = 1;

export type SupplyMode = 'off' | 'CV' | 'CC';

export interface SupplyState {
  vSet: number;
  iSet: number;
  on: boolean;
  drift: number;
}

export interface SupplyOutput {
  /** The true voltage at the terminals, V, and the current, A. */
  V: number;
  I: number;
  mode: SupplyMode;
}

const clip = (x: number, m: number) => Math.max(-m, Math.min(m, x));

export class DcSupply {
  /** Hidden: relative and absolute errors of the output against each knob, and of each display. */
  readonly vGainErr: number;
  readonly vOffset: number;
  readonly iGainErr: number;
  readonly iOffset: number;
  readonly vShowGain: number;
  readonly vShowOffset: number;
  readonly iShowGain: number;
  readonly iShowOffset: number;

  /** The knobs: the voltage, V, and the current limit, A. */
  vSet = 0;
  iSet = 0.1;
  on = false;
  /** The slow relative wander of the output. */
  drift = 0;

  constructor(setup: Rng) {
    this.vGainErr = clip(setup.normal(0, 0.002), 0.005);
    this.vOffset = clip(setup.normal(0, 0.008), 0.02);
    this.iGainErr = clip(setup.normal(0, 0.004), 0.01);
    this.iOffset = clip(setup.normal(0, 0.0008), 0.002);
    this.vShowGain = clip(setup.normal(0, 0.002), 0.005);
    this.vShowOffset = clip(setup.normal(0, 0.004), 0.01);
    this.iShowGain = clip(setup.normal(0, 0.003), 0.008);
    this.iShowOffset = clip(setup.normal(0, 0.0006), 0.0015);
  }

  /** Let the output wander: a slow random walk that relaxes to zero. */
  step(dt: number, noise: Rng): void {
    const tau = 300;
    const f = Math.min(1, dt / tau);
    this.drift += -this.drift * f + noise.normal(0, 0.0008 * Math.sqrt(2 * f));
  }

  /** The true voltage the knob gives, V. */
  vTrue(): number {
    return Math.max(0, this.vSet * (1 + this.vGainErr + this.drift) + (this.vSet > 0 ? this.vOffset : 0));
  }

  /** The true current limit, A. */
  iTrue(): number {
    return Math.max(0, this.iSet * (1 + this.iGainErr + this.drift) + (this.iSet > 0 ? this.iOffset : 0));
  }

  /**
   * Where the supply settles on a load. `needs(I)` is the voltage the load
   * needs at its terminals to carry a current I (A), rising with I; `emf` is
   * the voltage the load holds by itself with no current, V; `open` is true
   * when nothing completes the circuit.
   */
  output(needs: (I: number) => number, emf: number, open: boolean): SupplyOutput {
    if (!this.on) return { V: open ? 0 : Math.max(0, emf), I: 0, mode: 'off' };
    const v = this.vTrue();
    if (open) return { V: v, I: 0, mode: 'CV' };
    if (needs(0) >= v) return { V: Math.max(v, needs(0)), I: 0, mode: 'CV' };
    const lim = this.iTrue();
    if (needs(lim) <= v) return { V: needs(lim), I: lim, mode: 'CC' };
    // constant voltage: the current at which the load needs just the voltage set, sought on a
    // logarithmic scale (a cell below its decomposition voltage takes next to nothing)
    let lo = lim * 1e-45;
    let hi = lim;
    if (needs(lo) > v) return { V: v, I: 0, mode: 'CV' };
    for (let k = 0; k < 64; k++) {
      const m = Math.sqrt(lo * hi);
      if (needs(m) > v) hi = m;
      else lo = m;
    }
    return { V: v, I: Math.sqrt(lo * hi), mode: 'CV' };
  }

  /** What the two displays show for a true output. */
  show(out: SupplyOutput, noise: Rng): { V: number; I: number } {
    return {
      V: Math.max(0, Math.round((out.V * (1 + this.vShowGain) + this.vShowOffset + noise.normal(0, 0.002)) * 100) / 100),
      I: Math.max(0, Math.round((out.I * (1 + this.iShowGain) + (out.I > 0 ? this.iShowOffset : 0) + noise.normal(0, 0.0002)) * 1000) / 1000),
    };
  }

  state(): SupplyState {
    return { vSet: this.vSet, iSet: this.iSet, on: this.on, drift: this.drift };
  }

  restore(s: SupplyState): void {
    this.vSet = s.vSet;
    this.iSet = s.iSet;
    this.on = s.on;
    this.drift = s.drift;
  }
}
