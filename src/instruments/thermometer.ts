// Thermometers for the calorimetry, galvanic cell, vapour-pressure and
// freezing-point labs.
//
// Digital thermometer (thermistor probe, or the Pt100 in the vapour-pressure
// lab, 0.01 °C display): a fixed offset of
// a tenth of a degree or two, a small gain error that scales every
// temperature difference, ±0.005 °C of noise and a response time of a few
// seconds (longer in still liquid).
//
// Glass thermometer (0.1 °C divisions, read by eye to about 0.05 °C): its own
// calibration offset, so the two thermometers disagree slightly, and a slower
// response.

import type { Rng } from '../core/rng';

export class DigitalThermometer {
  /** Hidden calibration: reading = T + gain·(T − 20) + offset. */
  readonly offset: number;
  readonly gain: number;
  /** Temperature of the sensor itself, °C. */
  T: number;

  constructor(setup: Rng, T: number) {
    this.offset = setup.normal(0, 0.12);
    this.gain = setup.normal(0, 0.002);
    this.T = T;
  }

  /** Let the sensor follow the temperature around it. */
  step(dt: number, around: number, tau: number): void {
    this.T = around + (this.T - around) * Math.exp(-dt / tau);
  }

  /** Display reading, °C to 0.01. `extra` is added noise from poor mixing. */
  read(noise: Rng, extra = 0): number {
    const t = this.T + noise.normal(0, 0.004 + extra);
    return Math.round((t + this.gain * (t - 20) + this.offset) * 100) / 100;
  }
}

export class GlassThermometer {
  readonly offset: number;
  T: number;

  constructor(setup: Rng, T: number) {
    this.offset = Math.max(-0.3, Math.min(0.3, setup.normal(0, 0.12)));
    this.T = T;
  }

  step(dt: number, around: number): void {
    this.T = around + (this.T - around) * Math.exp(-dt / 18);
  }

  /** Where the thread stands on the scale, °C (before the student reads it). */
  get shown(): number {
    return this.T + this.offset;
  }

  /** A reading by eye: to the nearest 0.05 °C, with some parallax. */
  read(noise: Rng): number {
    return Math.round((this.shown + noise.normal(0, 0.02)) * 20) / 20;
  }
}

// Precision thermometer for the freezing-point lab (Pt100 probe, 0.001 °C
// display): an offset of a few hundredths of a degree, so only temperature
// differences can be trusted, a gain error of a few tenths of a per cent on
// every difference, a zero that wanders by a millikelvin or two over the
// hours, ±0.0015 °C of noise and a response time of a few seconds (much
// longer in an unstirred liquid).
//
// The bomb calorimeter's thermistor thermometer is the same with a display
// to 0.0001 °C, ±0.0004 °C of noise and a zero that wanders by about half a
// millikelvin.
export interface PrecisionOptions {
  /** Decimals on the display, reading noise and size of the zero's wander, °C. */
  digits: number;
  noise: number;
  wander: number;
}

const PT100: PrecisionOptions = { digits: 3, noise: 0.0015, wander: 0.002 };
export const THERMISTOR: PrecisionOptions = { digits: 4, noise: 0.0004, wander: 0.0005 };

export class PrecisionThermometer {
  /** Hidden calibration: reading = T·(1 + gain) + offset + drift. */
  readonly offset: number;
  readonly gain: number;
  /** Slow wander of the zero right now, °C. */
  drift: number;
  /** Temperature of the sensor itself, °C. */
  T: number;
  readonly opts: PrecisionOptions;

  constructor(setup: Rng, T: number, opts: PrecisionOptions = PT100) {
    this.offset = setup.normal(0, 0.04);
    this.gain = Math.max(-0.005, Math.min(0.005, setup.normal(0, 0.002)));
    this.drift = 0;
    this.T = T;
    this.opts = opts;
  }

  /** Let the sensor follow the temperature around it, with time constant tau (s). */
  step(dt: number, around: number, tau: number, noise: Rng): void {
    this.T = around + (this.T - around) * Math.exp(-dt / tau);
    // Ornstein-Uhlenbeck wander (about 2 mK for the Pt100), correlated over two hours
    const tw = 7200;
    this.drift += -this.drift * (dt / tw) + noise.normal(0, this.opts.wander * Math.sqrt((2 * dt) / tw));
  }

  /** Display reading, °C to 0.001 (0.0001 for the thermistor). `extra` is added noise from poor mixing. */
  read(noise: Rng, extra = 0): number {
    const t = this.T + noise.normal(0, this.opts.noise + extra);
    const f = 10 ** this.opts.digits;
    return Math.round((t * (1 + this.gain) + this.offset + this.drift) * f) / f;
  }
}
