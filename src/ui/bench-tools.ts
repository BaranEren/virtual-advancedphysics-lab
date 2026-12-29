// The student and the instructor build of a lab page.
//
// Both show the bench number in the top bar and have a Save bench file button
// under the notebook: the student hands the file in with the CSV files. The
// student build (STUDENT=1) has no Instructor key. In the instructor build the
// key opens a student's bench, by its number or from the bench file they
// handed in, and shows that bench's key with the clock paused.

import { benchFileText, readBenchFile } from '../bench/bench-file';
import { holdSaves, type SavedBench, type StoredSnapshot } from '../bench/persist';
import { saveText, toast } from './dom';

/**
 * The bench number, for the top bar of the student build (it is the seed in
 * the notebook and CSV headers). Changed from the physical chemistry repo,
 * which shows "Bench no. N" in both builds: here it reads "Bench N", and the
 * instructor build, whose top bar has the Instructor key button, leaves it
 * out (its key drawer names the bench), so that a lab's title and subtitle
 * stay whole in the top bar of a window 1440 px wide (docs/LAB_TEMPLATE.md,
 * "Title and subtitle").
 */
export function benchNumber(seed: number): string {
  if (!__STUDENT__) return '';
  return `<span class="saved muted bench-no" title="Your bench number. The header of your notebook and your CSV files gives the same number as the bench seed.">Bench ${seed}</span>`;
}

/** The Instructor key button for the top bar; none in the student build. */
export function keyButton(): string {
  return __STUDENT__ ? '' : '<button data-act="key" title="Hidden true values (for instructors)">Instructor key</button>';
}

/** The Save bench file button, under the notebook. */
export function saveBenchButton(): string {
  return '<button data-tool="saveBenchFile" title="A file with your bench and your readings, to hand in with your CSV files">Save bench file</button>';
}

/**
 * The Instructor key drawer. In the student build it is an empty drawer that
 * never opens (the page's drawer code expects it to be there).
 */
export function keyDrawer(seed: number): string {
  if (__STUDENT__) return '<aside class="drawer" id="key-drawer" hidden></aside>';
  return `<aside class="drawer" id="key-drawer" hidden>
    <div class="drawer-head"><strong>Instructor key</strong><button data-act="key" aria-label="Close">✕</button></div>
    <div class="subpanel open-bench">
      <div class="row wrap small">
        <label>Student's bench number <input id="open-seed" inputmode="numeric" size="12" placeholder="e.g. ${seed}"></label>
        <button data-tool="openSeed" class="primary">Open their bench</button>
      </div>
      <p class="hint">The student sees this number at the top of their page. It is also the bench seed in the header of their notebook and CSV files.</p>
      <div class="row wrap small">
        <button data-tool="openFile">Open bench file…</button>
        <input type="file" id="open-file" accept=".eab" hidden>
      </div>
      <p class="hint">Or open the bench file the student handed in: it also shows what they did, reading by reading.</p>
    </div>
    <p class="hint">Hidden true values for bench no. ${seed}. Students do not see this.</p>
    <div id="key-body"></div>
  </aside>`;
}

export interface BenchToolsOptions<T extends StoredSnapshot> {
  /** The lab's slug, as in the page address (#/slug). */
  slug: string;
  /** The bench as it is now, with the student's notes. */
  bench: () => SavedBench<T>;
  /** Where the lab keeps its benches in this browser. */
  save: (bench: SavedBench<T>) => boolean;
  /** The page's own save, which also takes in a knob still being turned. */
  persist: () => void;
}

/**
 * Wire the Save bench file button and, in the instructor build, the key's
 * Open their bench and Open bench file controls. Returns true when this page
 * was opened from the key to look at a student's bench: the caller then
 * pauses the clock and opens the key instead of the Introduction.
 */
export function wireBenchTools<T extends StoredSnapshot>(root: HTMLElement, o: BenchToolsOptions<T>): boolean {
  const tool = (name: string) => root.querySelector<HTMLElement>(`[data-tool="${name}"]`);

  tool('saveBenchFile')?.addEventListener('click', () => {
    o.persist();
    const bench = o.bench();
    saveText(`${o.slug}-bench-${bench.snapshot.seed}.eab`, benchFileText(o.slug, bench), 'application/octet-stream');
    toast('Bench file saved. Hand it in with your CSV files.');
  });
  if (__STUDENT__) return false;

  const open = (seed: number) => {
    const target = `#/${o.slug}?seed=${seed}&key=1`;
    if (location.hash === target) location.reload();
    else location.hash = target;
  };

  const seedBox = root.querySelector<HTMLInputElement>('#open-seed');
  const openSeed = () => {
    const n = Number(seedBox?.value.replace(/\D/g, ''));
    if (!(n > 0)) toast("Type the student's bench number.", 'warn');
    else open(n);
  };
  tool('openSeed')?.addEventListener('click', openSeed);
  seedBox?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') openSeed();
  });

  const fileInput = root.querySelector<HTMLInputElement>('#open-file');
  tool('openFile')?.addEventListener('click', () => fileInput?.click());
  fileInput?.addEventListener('change', async () => {
    const file = fileInput.files?.[0];
    fileInput.value = '';
    if (!file) return;
    const got = readBenchFile<T>(o.slug, await file.text());
    if ('error' in got) {
      toast(
        {
          format: 'This is not a bench file.',
          edited: 'This bench file has been changed and cannot be opened.',
          lab: 'This bench file is from another lab. Open that lab first.',
        }[got.error],
        'warn',
      );
      return;
    }
    // keep the student's bench where this page keeps benches, then open it with
    // its key; until the next page opens, nothing may save over it
    if (!o.save(got.bench)) {
      toast('The bench file cannot be opened: this browser does not let the page store data.', 'warn');
      return;
    }
    holdSaves(true);
    open(got.bench.snapshot.seed);
  });

  const forKey = /[?&]key=1(&|$)/.test(location.hash);
  if (forKey) toast(`Bench no. ${o.bench().snapshot.seed} is open with its key. The clock is paused.`);
  return forKey;
}
