// The student and instructor builds, as in the chemistry repos: the bench
// file a student hands in, and the shared bench tools that every lab page
// uses.
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { benchFileText, readBenchFile } from '../src/bench/bench-file';
import { benchStore, holdSaves } from '../src/bench/persist';

const bench = (seed: number, savedAt = 1000, notes = '') => ({ snapshot: { version: 1 as const, seed, savedAt, readings: [1.5, 2.25] }, notes });

describe('bench files', () => {
  it('open again exactly as they were saved, notes included', () => {
    const b = bench(3089206474, 1234, 'Crucible 2 cooled on the tile — weighed again.');
    const got = readBenchFile('lab-a', benchFileText('lab-a', b));
    expect(got).toEqual({ bench: b });
  });

  it('still open when the line endings were changed on the way (e-mail, Windows)', () => {
    const text = benchFileText('lab-b', bench(42)).replace(/\n/g, '\r\n') + '\r\n';
    expect(readBenchFile('lab-b', text)).toEqual({ bench: bench(42) });
  });

  it('are refused when a single character was edited', () => {
    const text = benchFileText('lab-a', bench(77));
    const [magic, body, check] = text.split('\n');
    const i = Math.floor(body.length / 2);
    const swapped = body[i] === 'A' ? 'B' : 'A';
    expect(readBenchFile('lab-a', [magic, body.slice(0, i) + swapped + body.slice(i + 1), check].join('\n'))).toEqual({ error: 'edited' });
    expect(readBenchFile('lab-a', [magic, body, check.replace(/.$/, (c) => (c === '0' ? '1' : '0'))].join('\n'))).toEqual({ error: 'edited' });
  });

  it('are refused by another lab, and other files are not bench files', () => {
    expect(readBenchFile('lab-c', benchFileText('lab-a', bench(5)))).toEqual({ error: 'lab' });
    expect(readBenchFile('lab-a', 'time,value\n1,2\n')).toEqual({ error: 'format' });
    expect(readBenchFile('lab-a', '')).toEqual({ error: 'format' });
  });

  it('hold the data only, not the page', () => {
    const text = benchFileText('lab-a', bench(9));
    expect(text).not.toMatch(/<|script|function/i);
    expect(text.split('\n')).toHaveLength(3);
  });
});

/** A minimal in-memory Storage. */
class MemoryStorage {
  private items = new Map<string, string>();
  get length(): number {
    return this.items.size;
  }
  key(i: number): string | null {
    return [...this.items.keys()][i] ?? null;
  }
  getItem(k: string): string | null {
    return this.items.get(k) ?? null;
  }
  setItem(k: string, v: string): void {
    this.items.set(k, String(v));
  }
  removeItem(k: string): void {
    this.items.delete(k);
  }
  clear(): void {
    this.items.clear();
  }
}
const g = globalThis as unknown as { localStorage?: MemoryStorage; sessionStorage?: MemoryStorage };

describe('opening a bench file', () => {
  beforeEach(() => {
    g.localStorage = new MemoryStorage();
    g.sessionStorage = new MemoryStorage();
  });
  afterEach(() => {
    holdSaves(false);
    delete g.localStorage;
    delete g.sessionStorage;
  });

  it("keeps the student's bench: the page being left cannot save over it", () => {
    const store = benchStore<ReturnType<typeof bench>['snapshot']>('physadv.test');
    store.saveBench(bench(11, 500, 'the instructor’s own bench'));
    // the student's bench, from their file, has the same number
    expect(store.saveBench(bench(11, 100, 'student'))).toBe(true);
    holdSaves(true);
    expect(store.saveBench(bench(11, 900, 'the page that is being left'))).toBe(false);
    expect(store.loadBench(11)?.notes).toBe('student');
    holdSaves(false);
    expect(store.saveBench(bench(11, 1000, 'later'))).toBe(true);
    expect(store.loadBench(11)?.notes).toBe('later');
  });
});

describe('student and instructor builds', () => {
  const raw = (files: Record<string, string>) => Object.entries(files).map(([f, src]) => ({ f: f.replace('../', ''), src }));
  const views = raw(import.meta.glob<string>('../src/labs/*/view.ts', { query: '?raw', import: 'default', eager: true }));
  const labs = raw(import.meta.glob<string>('../src/labs/*/lab.ts', { query: '?raw', import: 'default', eager: true }));
  const keys = raw(import.meta.glob<string>('../src/labs/*/key.ts', { query: '?raw', import: 'default', eager: true }));

  it('every lab page uses the shared bench tools (key button, key drawer, bench file)', () => {
    expect(views.length).toBe(labs.length);
    for (const { f, src } of views) {
      for (const use of ['${benchNumber(lab.seed)}', '${keyButton()}', '${keyDrawer(lab.seed)}', '${saveBenchButton()}', 'wireBenchTools(root, { slug: opts.slug']) expect(src, `${f}: ${use}`).toContain(use);
      expect(src, `${f}: an Instructor key button of its own`).not.toContain('>Instructor key</button>');
      expect(src, `${f}: a key drawer of its own`).not.toContain('id="key-drawer"');
    }
  });

  it('the student build leaves out the key of every lab', () => {
    let n = 0;
    for (const { f, src } of labs) {
      const defs: string[] = [...(src.match(/truth\(\): KeySection\[\] \{\n.*/g) ?? [])];
      if (!defs.length) {
        // a lab without truth() of its own shows keySections() of its key.ts
        const key = keys.find((k) => k.f === f.replace(/lab\.ts$/, 'key.ts'))?.src ?? '';
        const own = key.match(/export function keySections\([^)]*\): KeySection\[\] \{\n.*/g) ?? [];
        expect(own.length, `${f}: no truth() and no keySections() in its key.ts`).toBe(1);
        defs.push(...own);
      }
      for (const d of defs) expect(d, f).toContain('if (__STUDENT__) return [];');
      n += defs.length;
    }
    expect(n).toBe(labs.length);
  });

  it('no lab page shows the key except through truth() or its key.ts', () => {
    // a page that built key tables some other way would still show them in the student build
    for (const { f, src } of views) {
      const uses = [...src.matchAll(/setKeyHtml\(/g)].length;
      if (!uses) continue;
      expect(/\.truth\(\)|keySections\(lab\)/.test(src), f).toBe(true);
    }
  });
});
