// Gas pressure sensor and wall barometer, for the gas laws lab.
//
// Gas pressure sensor: a piezoresistive absolute pressure sensor, 0–2000 hPa,
// the kind a teaching lab plugs into a data logger, with a short tube and a
// rubber stopper. Its display shows 0.1 hPa. Its imperfections: a zero offset
// (σ 1.2 hPa, at most 3), a gain error (σ 0.3 %, at most 0.8 %) and ±0.1 hPa
// of noise. Above 2000 hPa it shows overload.
//
// Digital barometer on the wall, with a thermometer for the room: 0.1 hPa
// and 0.1 °C on the display, off by up to 0.8 hPa (σ 0.3) and 0.5 K (σ 0.2).

import type { Rng } from '../core/rng';

/** Above this the sensor shows overload, hPa. */
export const SENSOR_MAX = 2000;

const clip = (v: number, m: number) => Math.max(-m, Math.min(m, v));

export class PressureSensor {
  /** Hidden calibration: reading = p·(1 + gain) + offset. */
  readonly offset: number;
  readonly gain: number;

  constructor(setup: Rng) {
    this.offset = clip(setup.normal(0, 1.2), 3);
    this.gain = clip(setup.normal(0, 0.003), 0.008);
  }

  /** What the display shows for a true pressure p (hPa), to 0.1 hPa. */
  read(p: number, noise: Rng): number {
    return Math.round((p * (1 + this.gain) + this.offset + noise.normal(0, 0.06)) * 10) / 10;
  }
}

export class Barometer {
  /** Hidden: the pressure reads high by this, hPa; the room thermometer by this, K. */
  readonly offset: number;
  readonly tOffset: number;

  constructor(setup: Rng) {
    this.offset = clip(setup.normal(0, 0.3), 0.8);
    this.tOffset = clip(setup.normal(0, 0.2), 0.5);
  }

  /** The pressure display, hPa to 0.1. */
  read(p: number, noise: Rng): number {
    return Math.round((p + this.offset + noise.normal(0, 0.03)) * 10) / 10;
  }

  /** The temperature display, °C to 0.1. */
  readT(t: number, noise: Rng): number {
    return Math.round((t + this.tOffset + noise.normal(0, 0.02)) * 10) / 10;
  }
}

/** The display text: one decimal, a typographic minus, OL above the range. */
export function formatSensor(p: number): string {
  if (p > SENSOR_MAX) return 'OL';
  return p.toFixed(1).replace('-', '−');
}
