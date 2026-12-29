// Analytical balance, readability 0.1 mg.
//
// Its imperfections: a small sensitivity (span) error, a zero point that
// wanders by a few tenths of a mg, and ±0.1 mg of reading noise. Weighing by
// difference cancels the zero point but not the span error.

import type { Rng } from '../core/rng';

export class Balance {
  /** Relative span error (hidden). */
  readonly span: number;
  /** Zero point right now, g. */
  zero: number;

  constructor(setup: Rng) {
    this.span = setup.normal(0, 4e-5);
    this.zero = setup.normal(0, 0.0003);
  }

  step(dt: number, noise: Rng): void {
    const tau = 600;
    this.zero += -this.zero * (dt / tau) + noise.normal(0, 0.0003 * Math.sqrt((2 * dt) / tau));
  }

  tare(): void {
    this.zero = 0;
  }

  /** Displayed mass of an object of true mass m (g), to 0.1 mg. */
  read(m: number, noise: Rng): number {
    return Math.round((m * (1 + this.span) + this.zero + noise.normal(0, 0.00006)) * 10000) / 10000;
  }
}

// Top-pan balance for the calorimeter bucket, readability 0.1 g, up to 4 kg:
// a span error of about a hundredth of a per cent and ±0.05 g of reading
// noise. The bucket is tared before it is filled.
export class TopPanBalance {
  /** Relative span error (hidden). */
  readonly span: number;

  constructor(setup: Rng) {
    this.span = setup.normal(0, 1e-4);
  }

  /** Displayed mass of water of true mass m (g) in the tared bucket, to 0.1 g. */
  read(m: number, noise: Rng): number {
    return Math.round((m * (1 + this.span) + noise.normal(0, 0.03)) * 10) / 10;
  }
}
