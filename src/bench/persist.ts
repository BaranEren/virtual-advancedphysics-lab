// Keeps the most recent benches of a lab in browser storage so a student can
// close the page and carry on later. Lab time is frozen while the page is closed.

import { load, remove, save } from '../core/storage';

const KEEP = 5;

/**
 * The tab also keeps a copy of the bench it saved last, in session storage.
 * Chromium sometimes shows a page opened from a file (the offline HTML files)
 * an empty local storage after a reload, when something reads the storage the
 * moment the page starts (seen with a test harness; a browser extension could
 * do the same). The tab's copy survives that, and the next save writes the
 * bench back to local storage.
 */
const TAB_COPY = 'vlab.tabBench';

/**
 * Set while a bench from a bench file is being opened (instructor build): the
 * page being left must not write its own bench over it. The next lab page
 * clears it (see route() in main.ts).
 */
let held = false;

/** Hold every save, or let them through again. */
export function holdSaves(on: boolean): void {
  held = on;
}

/** What every saved bench carries, whatever the lab. */
export interface StoredSnapshot {
  version: 1;
  seed: number;
  savedAt: number;
}

interface Entry {
  seed: number;
  savedAt: number;
}

export interface SavedBench<T extends StoredSnapshot = StoredSnapshot> {
  snapshot: T;
  notes: string;
}

interface TabCopy<T extends StoredSnapshot> {
  prefix: string;
  bench: SavedBench<T>;
}

export interface BenchStore<T extends StoredSnapshot> {
  loadBench(seed: number): SavedBench<T> | null;
  lastBenchSeed(): number | null;
  saveBench(bench: SavedBench<T>): boolean;
}

/** Storage for one lab's benches under keys starting with `prefix` (e.g. vlab.cv). */
export function benchStore<T extends StoredSnapshot>(prefix: string): BenchStore<T> {
  const index = `${prefix}.benches`;
  const keyFor = (seed: number) => `${prefix}.bench.${seed}`;
  const valid = (b: SavedBench<T> | null | undefined, seed: number) => (b && b.snapshot?.version === 1 && b.snapshot.seed === seed ? b : null);
  const tabCopy = () => {
    const c = load<TabCopy<T>>(TAB_COPY, 'session');
    return c?.prefix === prefix ? c.bench : null;
  };
  return {
    loadBench(seed) {
      const stored = valid(load<SavedBench<T>>(keyFor(seed)), seed);
      const copy = valid(tabCopy(), seed);
      // the newer of the two: normally they are the same save
      return copy && (!stored || copy.snapshot.savedAt > stored.snapshot.savedAt) ? copy : stored;
    },
    lastBenchSeed() {
      const list = load<Entry[]>(index) ?? [];
      return list.length ? list[0].seed : (tabCopy()?.snapshot.seed ?? null);
    },
    saveBench(bench) {
      if (held) return false;
      save(TAB_COPY, { prefix, bench }, 'session');
      const seed = bench.snapshot.seed;
      if (!save(keyFor(seed), bench)) return false;
      const list = (load<Entry[]>(index) ?? []).filter((e) => e.seed !== seed);
      list.unshift({ seed, savedAt: bench.snapshot.savedAt });
      for (const old of list.splice(KEEP)) remove(keyFor(old.seed));
      save(index, list);
      return true;
    },
  };
}
