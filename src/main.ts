import './styles.css';
import { randomSeed } from './core/rng';
import { LOGO_SVG, SITE_NAME, SITE_SUBTITLE } from './ui/brand';
import { holdSaves, type BenchStore, type StoredSnapshot } from './bench/persist';
// Each lab adds its three imports here, as in the other Eren Academic repos:
//   import { mountX } from './labs/<slug>/view';
//   import { XLab } from './labs/<slug>/lab';
//   import * as xStore from './labs/<slug>/persist';

interface MountArgs<L> {
  lab: L;
  slug: string;
  notes: string;
  restored: boolean;
  onNewSession: () => void;
}

// The lab series this site offers. Advanced Physics Lab is one series of
// numbered labs, in a suggested order, and each university chooses the labs
// it runs. The page shows neither the numbers nor how many labs are still to
// come. The Eren Academic main page will link to each lab series on a page of
// its own (this one; the five other physics series, 'phys-mech', 'phys-em',
// 'phys-waves', 'phys-modern', 'phys-elec'; and the eight chemistry series,
// 'pchem-1', 'pchem-2', 'pchem-3', 'analytical', 'gen-chem', 'inorg-chem',
// 'org-chem-1' and 'org-chem-2'), so the id must be this series' own.
const SERIES = {
  id: 'phys-adv',
  title: 'Advanced Physics Lab',
  blurb:
    'The advanced physics lab course: solid-state physics and low temperatures, microscopes for atoms, magnetic resonance, lasers and cold atoms, single photons, noise and chaos, and nuclear and particle physics. Each lab stands on its own, so a course can choose the labs it runs.',
} as const;

interface LabEntry<L = unknown, S extends StoredSnapshot = StoredSnapshot> {
  slug: string;
  /** The lab's number in the series, as in its README section and offline file name. It orders the home page but is not shown there. */
  number: number;
  title: string;
  technique: string;
  blurb: string;
  store: BenchStore<S>;
  create(seed: number): L;
  restore(snap: S): L;
  mount(root: HTMLElement, args: MountArgs<L>): () => void;
}

function entry<L, S extends StoredSnapshot>(e: LabEntry<L, S>): LabEntry {
  return e as unknown as LabEntry;
}

// `npm run build:labs` sets __ONLY_LAB__ to build a file with just one lab
// (the other labs are left out of the bundle); empty means all labs.
declare const __ONLY_LAB__: string;

// One entry per lab (docs/LAB_TEMPLATE.md), each with its number in the series.
// The home page lists them by number, wherever an entry sits here. Number, slug
// and title are the ones in docs/ADVANCED_LABS.md (tests/site.test.ts checks this).
//   (__ONLY_LAB__ === '' || __ONLY_LAB__ === '<slug>') &&
//     entry({ slug: '<slug>', number: N, title, technique, blurb, store, create, restore, mount }),
const LABS: LabEntry[] = ([
] as (LabEntry | false)[])
  .filter((l): l is LabEntry => !!l)
  .sort((a, b) => a.number - b.number);
// `entry` has no caller until the first lab is added: delete this line then.
void entry;

const app = document.getElementById('app')!;
let cleanup: (() => void) | null = null;

function labCard(l: LabEntry): string {
  const resume = l.store.lastBenchSeed() !== null;
  return `<div class="lab-card">
    <span class="tech">${l.technique}</span>
    <h2>${l.title}</h2>
    <p>${l.blurb}</p>
    <div class="card-links">
      <a class="go" href="#/${l.slug}">${resume ? 'Continue your bench →' : 'Open the lab →'}</a>
      ${resume ? `<a href="#/${l.slug}?new=1">Start a new bench</a>` : ''}
    </div>
  </div>`;
}

// The home page is the page of the one series: its labs in number order.
function home(): void {
  app.innerHTML = `
    <div class="home">
      <header class="home-head">
        <div class="home-brand">${LOGO_SVG}<div><h1>${SITE_NAME}</h1><div class="home-sub">${SITE_SUBTITLE}</div></div></div>
        <p>Physics labs on a virtual bench. Every bench has its own imperfect apparatus and its own instrument errors, so no two students get the same numbers.</p>
      </header>
      <section class="course" id="${SERIES.id}">
        <h2 class="course-title">${SERIES.title}</h2>
        <p class="course-blurb">${SERIES.blurb}</p>
        <div class="lab-cards">
          ${LABS.map(labCard).join('')}
        </div>
      </section>
    </div>`;
}

function route(): void {
  cleanup?.();
  cleanup = null;
  const hash = location.hash.replace(/^#\/?/, '');
  const [path, query] = hash.split('?');
  const params = new URLSearchParams(query ?? '');
  const lab = LABS.find((l) => l.slug === path);
  if (lab) {
    // ?seed=N opens that bench; no seed resumes the last bench; ?new=1 starts fresh
    let seed = Number(params.get('seed'));
    if (!Number.isFinite(seed) || seed <= 0) {
      seed = (!params.has('new') && lab.store.lastBenchSeed()) || randomSeed();
      history.replaceState(null, '', `#/${lab.slug}?seed=${seed}`);
    }
    const saved = lab.store.loadBench(seed);
    let bench: unknown;
    try {
      bench = saved ? lab.restore(saved.snapshot) : lab.create(seed);
    } catch {
      bench = lab.create(seed);
    }
    document.title = `${lab.title} · ${SITE_NAME}`;
    // the page left behind has saved its bench (or held it back, see holdSaves)
    holdSaves(false);
    cleanup = lab.mount(app, {
      lab: bench,
      slug: lab.slug,
      notes: saved?.notes ?? '',
      restored: !!saved,
      onNewSession: () => {
        location.hash = `#/${lab.slug}?seed=${randomSeed()}`;
      },
    });
    // a long title is cut short in a narrow top bar: show it in full on hover
    const title = app.querySelector<HTMLElement>('.lab-title');
    if (title) title.title = title.textContent?.replace(/\s+/g, ' ').trim() ?? '';
  } else {
    document.title = `${SERIES.title} · ${SITE_NAME}`;
    home();
  }
}

window.addEventListener('hashchange', route);
route();
