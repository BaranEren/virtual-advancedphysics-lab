// Bench power supply driving the calibration heater in the calorimeter, with
// a voltmeter across the supply terminals and an ammeter in series.
//
// Its imperfections: the output differs a little from the set voltage and
// wanders slowly; both meters have small gain errors and last-digit noise;
// and the voltmeter reads the voltage at the supply, so the power lost in the
// leads (about 1–2 %) is counted as if it reached the calorimeter.

import type { Rng } from '../core/rng';

export const MAX_VOLTS = 15;
export const MAX_AMPS = 2;

export class PowerSupply {
  /** Heater resistance, Ω (hidden). */
  readonly R: number;
  /** Resistance of the leads and connections, Ω (hidden). */
  readonly leads: number;
  /** Relative error of the output against the set voltage. */
  readonly setError: number;
  readonly voltGain: number;
  readonly ampGain: number;
  /** Slow relative wander of the output. */
  drift = 0;
  /** Set voltage, V. */
  set = 10;

  constructor(setup: Rng) {
    this.R = setup.uniform(7.5, 8.5);
    this.leads = setup.uniform(0.08, 0.18);
    this.setError = setup.normal(0, 0.008);
    this.voltGain = setup.normal(0, 0.002);
    this.ampGain = setup.normal(0, 0.004);
  }

  step(dt: number, noise: Rng): void {
    const tau = 300;
    this.drift += -this.drift * (dt / tau) + noise.normal(0, 0.002 * Math.sqrt((2 * dt) / tau));
  }

  /** True output voltage, V, and current, A. */
  output(): { V: number; I: number } {
    const V = Math.max(0, this.set * (1 + this.setError + this.drift));
    const I = Math.min(MAX_AMPS, V / (this.R + this.leads));
    return { V: I * (this.R + this.leads), I };
  }

  /** Power reaching the heater element in the calorimeter, W. */
  heaterPower(): number {
    const { I } = this.output();
    return I * I * this.R;
  }

  /** What the two meters show while current flows. */
  readMeters(noise: Rng): { V: number; I: number } {
    const { V, I } = this.output();
    return {
      V: Math.round((V * (1 + this.voltGain) + noise.normal(0, 0.004)) * 100) / 100,
      I: Math.round((I * (1 + this.ampGain) + noise.normal(0, 0.0006)) * 1000) / 1000,
    };
  }
}
