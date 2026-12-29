// The labs of this series will share one website with the other Eren Academic
// lab series: five more physics series and eight chemistry series. These
// checks keep them apart: no lab slug, series id, saved-bench key or offline
// file name of this repo may be one another series uses, and every lab folder
// is registered. They also hold every lab to the list Baran approved
// (docs/ADVANCED_LABS.md): its number, slug and title are the list's, and the
// number is the same in main.ts, in the README and in the names of its offline
// files. The file is the same in the six physics repos but for these lines and
// OWN_ID.
import { describe, expect, it } from 'vitest';
import mainRaw from '../src/main.ts?raw';
import indexHtml from '../index.html?raw';
import brand from '../src/ui/brand.ts?raw';
import readme from '../README.md?raw';
import buildLabsRaw from '../scripts/build-labs.mjs?raw';
import pchemDoc from '../docs/PCHEM_LABS.md?raw';
import pchem2Doc from '../docs/PCHEM2_LABS.md?raw';
import pchem3Doc from '../docs/PCHEM3_LABS.md?raw';
import analyticalDoc from '../docs/ANALYTICAL_LABS.md?raw';
import genchemDoc from '../docs/GENCHEM_LABS.md?raw';
import inorgchemDoc from '../docs/INORGCHEM_LABS.md?raw';
import orgchemDoc from '../docs/ORGCHEM_LABS.md?raw';
import orgchem2Doc from '../docs/ORGCHEM2_LABS.md?raw';
import mechanicsDoc from '../docs/MECHANICS_LABS.md?raw';
import electromagnetismDoc from '../docs/ELECTROMAGNETISM_LABS.md?raw';
import wavesDoc from '../docs/WAVES_LABS.md?raw';
import modernDoc from '../docs/MODERN_LABS.md?raw';
import electronicsDoc from '../docs/ELECTRONICS_LABS.md?raw';
import advancedDoc from '../docs/ADVANCED_LABS.md?raw';

/** This repo's series. */
const OWN_ID = 'phys-adv';

/** The six physics series. Their lists in docs/ hold every lab of the survey, with the slug kept for it. */
const PHYSICS = [
  { name: 'Mechanics', id: 'phys-mech', prefix: 'physmech.', files: 'physics_mech_', size: 28, doc: mechanicsDoc },
  { name: 'Electricity and Magnetism', id: 'phys-em', prefix: 'physem.', files: 'physics_em_', size: 27, doc: electromagnetismDoc },
  { name: 'Waves, Optics and Thermodynamics', id: 'phys-waves', prefix: 'physwaves.', files: 'physics_waves_', size: 28, doc: wavesDoc },
  { name: 'Modern Physics', id: 'phys-modern', prefix: 'physmodern.', files: 'physics_modern_', size: 23, doc: modernDoc },
  { name: 'Electronics', id: 'phys-elec', prefix: 'physelec.', files: 'physics_elec_', size: 21, doc: electronicsDoc },
  { name: 'Advanced Physics', id: 'phys-adv', prefix: 'physadv.', files: 'physics_adv_', size: 28, doc: advancedDoc },
];
const OWN = PHYSICS.find((s) => s.id === OWN_ID)!;

/** Every lab's handout, view and introduction, as written. */
const PAGES = import.meta.glob(['../src/labs/*/handout.ts', '../src/labs/*/view.ts', '../src/labs/*/intro.ts'], { query: '?raw', import: 'default', eager: true }) as Record<string, string>;

/** Physical Chemistry Lab I's slugs (the #/<slug> routes), as of its commit 7e8e8b3, in order. */
const PCHEM_SLUGS = [
  'crystal-violet', 'indicator-pka', 'methoxyphenol-pka', 'titration', 'calorimetry', 'conductivity', 'sucrose',
  'sucrose-room', 'emf', 'cryoscopy', 'vapour-pressure', 'bomb-calorimetry', 'partial-molar-volume', 'viscosity',
  'boiling-diagram', 'saponification', 'melting-diagram', 'partition', 'conjugated-dyes', 'enzyme-kinetics',
  'urease-conductivity', 'borax-solubility', 'critical-point', 'transference', 'n2o4-equilibrium', 'franck-hertz',
  'iodine-clock', 'three-component', 'activity', 'emf-cells', 'iodination', 'structure-optimisation',
];
/** Physical Chemistry Lab II's slugs (the #/<slug> routes), as of its commit f6d3f15, in order. */
const PCHEM2_SLUGS = [
  'hcl-dcl-ir', 'iodine-vapour', 'raman-ccl4', 'anthracene-triplet', 'quantum-yield', 'light-scattering',
  'dipole-moment', 'scanning-calorimetry', 'belousov-zhabotinsky', 'bromoethane-pyrolysis', 'dynamic-nmr',
  'tempo-esr', 'camphor-cd', 'lennard-jones',
];
/** Physical Chemistry Lab III's slugs (the #/<slug> routes), as of its commit d6ffa9c, in order. */
const PCHEM3_SLUGS = [
  'iodine-lif', 'jet-raman', 'tdlas-water', 'cyclopropane-falloff', 'nitrogen-recombination',
  'iodine-recombination', 'benzil-luminescence', 'fs-autocorrelation', 'carotenoid-pump-probe',
  'dcpip-stopped-flow', 'single-molecule-fret', 'hene-laser', 'vpt2-water', 'microwave-stark',
];
/** Analytical Chemistry's slugs (the #/<slug> routes), as of its commit e595d2f, in order. */
const ANALYTICAL_SLUGS = [
  'chloride-mohr', 'iodide-chloride', 'fluoride-ise', 'lead-cadmium-asv', 'quinine-fluorescence', 'dye-mixture',
  'plastics-ftir', 'aspirin-qnmr', 'myoglobin-esi', 'ethanol-gc', 'gcms-unknowns', 'caffeine-hplc', 'anions-ic',
  'analgesic-ce',
];
/** General Chemistry's slugs (the #/<slug> routes), as of its commit 785e56b, in order. */
const GENCHEM_SLUGS = [
  'measurement-density', 'separation', 'chromatography', 'hydrates', 'gravimetry', 'gas-laws', 'metal-calorimetry',
  'emission-spectra', 'beer-lambert', 'intermolecular-forces', 'acids-in-drinks', 'redox-reactions',
  'acetaminophen-ester', 'polymers', 'periodic-trends', 'solubility-product', 'peroxide-kinetics',
  'iron-thiocyanate', 'acids-bases-salts', 'buffers', 'metals-in-water', 'redox-titrations', 'galvanic-cells',
  'electrolysis', 'water-hardness', 'alum', 'hess-law', 'avogadro-number',
];
/** Inorganic Chemistry's slugs (the #/<slug> routes), as of its commit 56fe2cf, in order. */
const INORGCHEM_SLUGS = [
  'cation-analysis', 'anion-analysis', 'werner-ammines', 'isomers', 'chromium-complexes', 'acac-magnetism',
  'tin-iodide', 'acetylferrocene', 'cyclic-voltammetry', 'mesitylene-molybdenum', 'chromium-acetate', 'porphyrins',
  'superconductor', 'quantum-dots', 'ruthenium-luminescence', 'silicones', 'prussian-blue', 'metal-reduction',
];
/** Organic Chemistry Lab I's slugs (the #/<slug> routes), as of its commit 0467b56, in order. */
const ORGCHEM_SLUGS = [
  'recrystallisation', 'acid-base-extraction', 'distillation', 'column-chromatography', 'spectroscopic-unknown',
  'limonene', 'sn1-sn2', 'williamson-ether', 'alcohol-dehydration', 'stilbene-bromination', 'cyclohexanediols',
  'radical-chlorination', 'menthol-oxidation', 'borohydride-reduction', 'grignard', 'wittig-reaction',
  'dibenzylideneacetone', 'dimedone', 'diels-alder', 'bromobenzene-nitration', 'friedel-crafts-alkylation',
  'azo-dye', 'pinacol-rearrangement', 'acetal-protection', 'phenytoin', 'styrene-polymerisation',
  'two-component-unknown', 'benzilic-acid',
];
/** Organic Chemistry Lab II's slugs (the #/<slug> routes), as of its commit bf02349, in order. */
const ORGCHEM2_SLUGS = [
  'qualitative-analysis', 'sulfapyridine', 'asymmetric-diels-alder', 'asymmetric-dihydroxylation',
  'hwe-olefination', 'suzuki-coupling', 'phosphine-ligand', 'buchwald-hartwig', 'peptide-synthesis',
  'raft-polymerisation', 'claisen-condensation', 'indigo-malachite-green', 'catalytic-hydrogenation',
  'pyrylium-library',
];
/** Each chemistry series' slugs, with the docs table that lists them. */
const CHEMISTRY_LABS: [string, string[], string][] = [
  ['physical chemistry I', PCHEM_SLUGS, pchemDoc],
  ['physical chemistry II', PCHEM2_SLUGS, pchem2Doc],
  ['physical chemistry III', PCHEM3_SLUGS, pchem3Doc],
  ['analytical chemistry', ANALYTICAL_SLUGS, analyticalDoc],
  ['general chemistry', GENCHEM_SLUGS, genchemDoc],
  ['inorganic chemistry', INORGCHEM_SLUGS, inorgchemDoc],
  ['organic chemistry I', ORGCHEM_SLUGS, orgchemDoc],
  ['organic chemistry II', ORGCHEM2_SLUGS, orgchem2Doc],
];
/** The other series' ids. */
const CHEMISTRY_IDS = ['pchem-1', 'pchem-2', 'pchem-3', 'analytical', 'gen-chem', 'inorg-chem', 'org-chem-1', 'org-chem-2'];
const OTHER_SERIES = [...CHEMISTRY_IDS, ...PHYSICS.filter((s) => s !== OWN).map((s) => s.id)];
/** What the other series' browser storage keys start with (vlab. is physical chemistry I's and analytical chemistry's). */
const CHEMISTRY_PREFIXES = ['vlab.', 'pchem2.', 'pchem3.', 'genchem.', 'inorgchem.', 'orgchem1.', 'orgchem2.'];
const OTHER_PREFIXES = [...CHEMISTRY_PREFIXES, ...PHYSICS.filter((s) => s !== OWN).map((s) => s.prefix)];
/** What the other series' offline files start with, and eren_academic_, kept for the site's main page. */
const CHEMISTRY_FILES = ['phys_chem_', 'analytical_', 'gen_chem_', 'inorg_chem_', 'org_chem_', 'eren_academic_'];
const OTHER_FILES = [...CHEMISTRY_FILES, ...PHYSICS.filter((s) => s !== OWN).map((s) => s.files)];
/** Every key this repo's labs keep in browser storage starts with this. */
const PREFIX = OWN.prefix;
/** How many labs the series has, as Baran approved on 29 December 2026. */
const SERIES_SIZE = OWN.size;

const raw = (files: Record<string, unknown>) => files as Record<string, string>;
const LAB_FILES = raw(import.meta.glob('../src/labs/*/*.ts', { query: '?raw', import: 'default', eager: true }));
const folderOf = (path: string) => path.split('/')[3];
const LAB_FOLDERS = [...new Set(Object.keys(LAB_FILES).map(folderOf))];

/** main.ts without its comment lines, which show an example entry. */
const mainSource = mainRaw
  .split('\n')
  .filter((line) => !line.trim().startsWith('//'))
  .join('\n');
const all = (re: RegExp, s: string) => [...s.matchAll(re)].map((m) => m[1]);
const SLUGS = all(/slug: '([^']+)'/g, mainSource);
const SERIES_IDS = all(/^\s*id: '([^']+)'/gm, mainSource);
/** Each registered lab's slug, number and title, read from its entry({ … }) in main.ts. */
const ENTRIES = mainSource
  .split('entry({')
  .slice(1)
  .map((block) => ({
    slug: /slug: '([^']+)'/.exec(block)?.[1],
    number: Number(/number: (\d+),/.exec(block)?.[1]),
    title: /title:\s*(['"`])(.*?)(?<!\\)\1/s.exec(block)?.[2].replace(/\\(['"`])/g, '$1'),
  }));
/** The README's lab sections, `## Lab N: <title> (<instruments>)`, in the order they come. */
const SECTIONS = [...readme.matchAll(/^## Lab (\d+): (.+)$/gm)].map((m) => ({ number: Number(m[1]), heading: m[2] }));
/**
 * The offline files of scripts/build-labs.mjs, as [slug, file name without its
 * _student or _instructor build]; '' is the main file.
 */
const FILES = [...(/const FILES = \[([\s\S]*?)\n\];/.exec(buildLabsRaw)?.[1] ?? '').matchAll(/\['([^']*)', '([^']+)'\]/g)].map((m) => [m[1], m[2]]);
/** The builds every offline file comes in. */
const BUILDS = [...(/const BUILDS = \[([\s\S]*?)\n\];/.exec(buildLabsRaw)?.[1] ?? '').matchAll(/\['([a-z]+)', '[^']*'\]/g)].map((m) => m[1]);
/** The slugs in a docs table's second column (`| 1 | \`crystal-violet\` | …`). */
const docSlugs = (doc: string) => all(/^\| [0-9]+[a-z]? \| `([a-z0-9-]+)` \|/gm, doc);
/** A physics list's labs: number, slug and title (`| 1 | \`free-fall\` | Free fall | ball and timer | …`). */
const planned = (doc: string) => [...doc.matchAll(/^\| (\d+) \| `([a-z0-9-]+)` \| ([^|]+?) \|/gm)].map((m) => ({ number: Number(m[1]), slug: m[2], title: m[3] }));
/** A title with straight apostrophes, so that Newton’s and Newton's are the same. */
const plain = (title: string | undefined) => (title ?? '').replace(/’/g, "'");

describe('one website with the other lab series', () => {
  it('reads the lists it checks against', () => {
    expect(CHEMISTRY_LABS.map(([, slugs]) => slugs.length)).toEqual([32, 14, 14, 14, 28, 18, 28, 14]);
    for (const s of PHYSICS) expect(planned(s.doc).map((l) => l.number), s.name).toEqual(Array.from({ length: s.size }, (_, i) => i + 1));
    expect(SERIES_IDS).toEqual([OWN_ID]);
  });

  it('lists the same chemistry labs in the docs as here', () => {
    for (const [series, slugs, doc] of CHEMISTRY_LABS) {
      expect([...docSlugs(doc)].sort(), `the ${series} doc`).toEqual([...slugs].sort());
    }
  });

  it('keeps a slug of its own for every lab of all fourteen series', () => {
    const every = [...CHEMISTRY_LABS.flatMap(([, slugs]) => slugs), ...PHYSICS.flatMap((s) => docSlugs(s.doc))];
    expect(every.filter((s, i) => every.indexOf(s) !== i)).toEqual([]);
    for (const s of every) expect(s).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
  });

  it('uses a series id, a storage prefix and a file prefix of its own', () => {
    expect(OTHER_SERIES).toHaveLength(13);
    for (const id of SERIES_IDS) expect(OTHER_SERIES).not.toContain(id);
    // none may be the start of another, or one series would find the other's keys and files
    for (const list of [[PREFIX, ...OTHER_PREFIXES], [OWN.files, ...OTHER_FILES]]) {
      for (const a of list) for (const b of list) if (a !== b) expect(a.startsWith(b), `${a} starts with ${b}`).toBe(false);
      expect(new Set(list).size).toBe(list.length);
    }
  });

  it('gives every lab the slug and the title its number has in the list, and a folder named after the slug', () => {
    expect(new Set(SLUGS).size).toBe(SLUGS.length);
    const list = planned(OWN.doc);
    for (const e of ENTRIES) {
      const lab = list.find((l) => l.number === e.number);
      expect({ slug: e.slug, title: plain(e.title) }, `Lab ${e.number} against docs/ADVANCED_LABS.md`).toEqual({ slug: lab?.slug, title: plain(lab?.title) });
    }
    expect([...SLUGS].sort()).toEqual([...LAB_FOLDERS].sort());
  });

  it('keeps saved benches under the series prefix and the slug', () => {
    for (const folder of LAB_FOLDERS) {
      const persist = LAB_FILES[`../src/labs/${folder}/persist.ts`];
      expect(persist, `src/labs/${folder}/persist.ts`).toBeDefined();
      expect(all(/benchStore<\w+>\('([^']+)'\)/g, persist)).toEqual([`${PREFIX}${folder}`]);
    }
  });

  it('keeps every other browser storage key of a lab under them too', () => {
    const ownKey = new RegExp(`'(${PREFIX.replace('.', '\\.')}[^']*)'`, 'g');
    for (const [path, src] of Object.entries(LAB_FILES)) {
      const own = `${PREFIX}${folderOf(path)}.`;
      for (const other of OTHER_PREFIXES) {
        expect(src, `${path} uses another series' storage key (${other})`).not.toMatch(new RegExp(`['"\`]${other.replace('.', '\\.')}`));
      }
      // the page's introKey and quickstartKey, keys handed straight to load/save/remove
      // (src/core/storage.ts), and any other string that starts with the prefix
      const keys = [
        ...all(/\b(?:introKey|quickstartKey|seenKey|hiddenKey): '([^']+)'/g, src),
        ...all(/\b(?:load|save|remove)(?:<[^>]*>)?\('([^']+)'/g, src),
        ...all(ownKey, src).filter((k) => k !== PREFIX + folderOf(path)),
      ];
      for (const key of keys) expect(key.startsWith(own), `${path}: ${key}`).toBe(true);
    }
  });
});

describe('one series of numbered labs', () => {
  it('reads every lab entry', () => {
    expect(ENTRIES.map((e) => e.slug)).toEqual(SLUGS);
    expect(FILES.length).toBeGreaterThan(0);
  });

  it('numbers every lab within the series, each number once', () => {
    for (const e of ENTRIES) {
      expect(Number.isInteger(e.number) && e.number >= 1 && e.number <= SERIES_SIZE, `${e.slug}: number ${e.number}`).toBe(true);
    }
    const numbers = ENTRIES.map((e) => e.number);
    expect(new Set(numbers).size).toBe(numbers.length);
  });

  it('gives every lab its README section under its number, in number order', () => {
    const numbers = SECTIONS.map((s) => s.number);
    expect(numbers, 'README lab sections out of order').toEqual([...numbers].sort((a, b) => a - b));
    expect(numbers).toEqual(ENTRIES.map((e) => e.number).sort((a, b) => a - b));
    for (const e of ENTRIES) {
      const section = SECTIONS.find((s) => s.number === e.number);
      expect(plain(section?.heading).startsWith(`${plain(e.title)} (`), `README "## Lab ${e.number}:" is not "${e.title} (…)"`).toBe(true);
    }
  });

  it('names every offline file after its lab number, in a student and an instructor build', () => {
    expect(BUILDS).toEqual(['student', 'instructor']);
    expect(FILES[0]).toEqual(['', `${OWN.files}main`]);
    for (const [, name] of FILES) {
      for (const other of OTHER_FILES) expect(name.startsWith(other), `${name} is named like another series' files`).toBe(false);
    }
    const labFiles = FILES.slice(1);
    expect(labFiles.map(([slug]) => slug).sort()).toEqual([...SLUGS].sort());
    for (const [slug, name] of labFiles) {
      const e = ENTRIES.find((x) => x.slug === slug)!;
      expect(name).toMatch(new RegExp(`^${OWN.files}lab${e.number}_[a-z0-9]+(_[a-z0-9]+)*$`));
    }
  });
});

describe('the pages', () => {
  it('wear the physics orange, with none of the chemistry purple left', () => {
    // (the styles are not checked: Vitest reads a CSS file as empty)
    expect(brand).toContain('fill="#b93f0a"');
    expect(indexHtml).toContain("fill='%23b93f0a'");
    for (const src of [brand, indexHtml, mainRaw, ...Object.values(LAB_FILES)]) expect(src).not.toMatch(/5b2bb0|a483ea|160b2b/i);
    expect(brand).toContain("'Virtual Physics Labs'");
  });

  it('keep symbols in their own case in the uppercase headings', () => {
    // every lab has its handout, view and introduction
    expect(Object.keys(PAGES).length).toBeGreaterThanOrEqual(3 * SLUGS.length);
    for (const [file, raw] of Object.entries(PAGES)) {
      for (const h of raw.match(/<h3[^>]*>[\s\S]*?<\/h3>/g) ?? []) {
        // what h3 { text-transform: uppercase } turns to capitals, outside a formula's span and the select menus (which keep their case)
        const capitalised = h.replace(/<span class="formula">[^<]*<\/span>/g, '').replace(/<select[\s\S]*?<\/select>/g, '');
        expect(capitalised, `${file}: ${h} (put the symbol in <span class="formula">)`).not.toMatch(/[₀-₉]/);
      }
    }
  });
});
