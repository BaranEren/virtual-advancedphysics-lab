// Bench digital voltmeter, 5½ digits: 2 V range read to 10 µV.
//
// What makes its numbers imperfect, all on purpose:
//  - a zero offset of some µV and a gain error of order 0.01 %
//  - reading noise of about 8 µV, more when the source has a high resistance
//    (the leads pick up mains hum)
//  - the input resistance: 10 MΩ after power-up, as on most meters, or more
//    than 10 GΩ with the high-impedance setting. At 10 MΩ the meter draws a
//    little current, and the reading falls short by E·R_cell/(R_in + R_cell)
//  - with nothing connected between the leads the reading floats: it wanders
//    by hundreds of mV at high impedance, and sits near zero at 10 MΩ

import type { Rng } from '../core/rng';

export const R_IN_LOW = 10e6;
export const R_IN_HIGH = 10e9;

export class Voltmeter {
  /** Zero offset, V (hidden). */
  readonly offset: number;
  /** Relative gain error (hidden). */
  readonly gain: number;
  /** High-impedance input (> 10 GΩ) instead of 10 MΩ. */
  hiZ = false;
  /** Floating voltage of open leads, V. */
  float = 0;

  constructor(setup: Rng) {
    this.offset = setup.normal(0, 12e-6);
    this.gain = setup.normal(0, 8e-5);
  }

  get rIn(): number {
    return this.hiZ ? R_IN_HIGH : R_IN_LOW;
  }

  step(dt: number, noise: Rng): void {
    // open leads pick up charge: a slow random walk that relaxes to zero
    const tau = 90;
    this.float += -this.float * (dt / tau) + noise.normal(0, 0.25 * Math.sqrt((2 * dt) / tau));
  }

  /**
   * Displayed voltage (V, 5 decimals) for a source of EMF `emf` and internal
   * resistance `rCell` (Ω); `emf` null means an open circuit.
   */
  read(emf: number | null, rCell: number, noise: Rng): number {
    let v: number;
    if (emf === null) {
      v = this.hiZ ? this.float : this.float * 2e-4 + noise.normal(0, 2e-5);
    } else {
      v = (emf * this.rIn) / (this.rIn + rCell);
      v += noise.normal(0, 8e-6 + 4e-6 * (rCell / 1e4));
    }
    v = v * (1 + this.gain) + this.offset;
    return Math.round(v * 1e5) / 1e5;
  }
}

/** The display: "1.10372", or "OL" beyond ±1.99999 V. */
export function formatVolts(v: number): string {
  if (!Number.isFinite(v) || Math.abs(v) > 1.999995) return v < 0 ? '−OL' : 'OL';
  return `${v < 0 ? '−' : ' '}${Math.abs(v).toFixed(5)}`;
}
