// Seeded pseudo-random numbers. Every lab session has one seed; the hidden
// "true" properties of glassware, stocks and instruments come from a stream
// derived from that seed, so an instructor can reproduce a student's bench.

function hashString(s: string): number {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619) >>> 0;
  }
  return h >>> 0;
}

export class Rng {
  private current: number;
  private spare: number | null = null;

  constructor(seed: number) {
    this.current = seed >>> 0 || 0x9e3779b9;
  }

  /** Internal state, so a saved session can continue the same stream. */
  get state(): [number, number | null] {
    return [this.current, this.spare];
  }

  set state(v: [number, number | null]) {
    this.current = v[0] >>> 0;
    this.spare = v[1];
  }

  /** Independent stream derived from this seed and a label. */
  static derive(seed: number, label: string): Rng {
    return new Rng((seed ^ hashString(label)) >>> 0);
  }

  /** Uniform in [0, 1). mulberry32. */
  next(): number {
    let t = (this.current = (this.current + 0x6d2b79f5) >>> 0);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }

  uniform(a: number, b: number): number {
    return a + (b - a) * this.next();
  }

  /** Gaussian via Box-Muller. */
  normal(mean = 0, sd = 1): number {
    if (this.spare !== null) {
      const z = this.spare;
      this.spare = null;
      return mean + sd * z;
    }
    let u = 0;
    while (u <= 1e-12) u = this.next();
    const v = this.next();
    const r = Math.sqrt(-2 * Math.log(u));
    this.spare = r * Math.sin(2 * Math.PI * v);
    return mean + sd * r * Math.cos(2 * Math.PI * v);
  }

  chance(p: number): boolean {
    return this.next() < p;
  }
}

export function randomSeed(): number {
  return (Math.random() * 0xffffffff) >>> 0;
}

/** Every draw at its mean and nothing going wrong by chance: the bench of the key's careful student. */
export class QuietRng extends Rng {
  constructor() {
    super(1);
  }
  next(): number {
    return 0.5;
  }
  uniform(a: number, b: number): number {
    return (a + b) / 2;
  }
  normal(mean = 0): number {
    return mean;
  }
  chance(): boolean {
    return false;
  }
}
