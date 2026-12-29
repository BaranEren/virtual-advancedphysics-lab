import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { benchStore, type StoredSnapshot } from '../src/bench/persist';

/** A minimal in-memory Storage, as the browser's local and session storage. */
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
const bench = (seed: number, savedAt: number, notes = '') => ({ snapshot: { version: 1 as const, seed, savedAt }, notes });

describe('saved benches', () => {
  beforeEach(() => {
    g.localStorage = new MemoryStorage();
    g.sessionStorage = new MemoryStorage();
  });
  afterEach(() => {
    delete g.localStorage;
    delete g.sessionStorage;
  });

  it('loads what it saved, and keeps the five most recent benches', () => {
    const store = benchStore<StoredSnapshot>('vlab.t');
    for (let s = 1; s <= 7; s++) expect(store.saveBench(bench(s, 1000 + s))).toBe(true);
    expect(store.lastBenchSeed()).toBe(7);
    expect(store.loadBench(7)?.snapshot.savedAt).toBe(1007);
    expect(store.loadBench(3)).not.toBeNull();
    expect(store.loadBench(2)).toBeNull();
  });

  it('gets the bench back from the tab copy when local storage comes up empty on a reload', () => {
    const store = benchStore<StoredSnapshot>('vlab.t');
    store.saveBench(bench(42, 2000, 'my notes'));
    g.localStorage!.clear();
    expect(store.loadBench(42)?.notes).toBe('my notes');
    expect(store.lastBenchSeed()).toBe(42);
    // the next save writes it back
    store.saveBench(store.loadBench(42)!);
    expect(g.localStorage!.getItem('vlab.t.bench.42')).not.toBeNull();
  });

  it('takes the newer of the stored bench and the tab copy', () => {
    const store = benchStore<StoredSnapshot>('vlab.t');
    store.saveBench(bench(5, 3000, 'tab'));
    // another tab saved the same bench later
    g.localStorage!.setItem('vlab.t.bench.5', JSON.stringify(bench(5, 4000, 'other tab')));
    expect(store.loadBench(5)?.notes).toBe('other tab');
    g.localStorage!.setItem('vlab.t.bench.5', JSON.stringify(bench(5, 2000, 'older')));
    expect(store.loadBench(5)?.notes).toBe('tab');
  });

  it("never hands one lab or bench another one's tab copy", () => {
    benchStore<StoredSnapshot>('vlab.a').saveBench(bench(9, 1000));
    g.localStorage!.clear();
    expect(benchStore<StoredSnapshot>('vlab.b').loadBench(9)).toBeNull();
    expect(benchStore<StoredSnapshot>('vlab.b').lastBenchSeed()).toBeNull();
    expect(benchStore<StoredSnapshot>('vlab.a').loadBench(8)).toBeNull();
  });

  it('still keeps the tab copy when local storage is full', () => {
    const store = benchStore<StoredSnapshot>('vlab.t');
    g.localStorage!.setItem = () => {
      throw new Error('QuotaExceededError');
    };
    expect(store.saveBench(bench(11, 5000))).toBe(false);
    expect(store.loadBench(11)?.snapshot.savedAt).toBe(5000);
  });

  it('works without any browser storage at all', () => {
    delete g.localStorage;
    delete g.sessionStorage;
    const store = benchStore<StoredSnapshot>('vlab.t');
    expect(store.saveBench(bench(1, 1))).toBe(false);
    expect(store.loadBench(1)).toBeNull();
    expect(store.lastBenchSeed()).toBeNull();
  });
});
