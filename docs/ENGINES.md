# Engines copied from the other repos

The physics labs reuse engines from the other Eren Academic lab repos by
copying them here. They never import them across repos. This ledger records
what was copied, from which repo and from which commit, so that when an engine
is fixed in one of those repos, the fix can be found and brought over.

**Copied from:** commit `bf02349` of BaranEren/virtual-orgchem-lab-ii
(29 December 2026), the Organic Chemistry Lab II repo, its main when this repo
was set up. Each file sits at the same path as there. Only shared code was
copied, never a lab, and of the shared code only what a physics lab can use.
That repo had its framework from BaranEren/virtual-orgchem-lab (`0467b56`),
which had it from virtual-inorgchem-lab (`56fe2cf`), virtual-genchem-lab
(`785e56b`) and in the end virtual-pchem-lab (`ee63098`), the reference
implementation. The six physics repos were set up together with the same
shared code.

## Rules

- Copy an engine to the same path it has in the repo it comes from, and add
  it to the tables below with the repo and the commit it came from. Where a
  file is the same in several repos, any of them is the source.
- Copy engines, never labs. A lab's own files (`src/labs/<lab>/`) in another
  repo are not copied whole. A lab here can lift a model out of one into a
  file of its own, and that file is recorded in "Models lifted into the labs
  here".
- Keep copied files as they are where you can, so that fixes port cleanly.
  When a lab here needs a change in a copied file, make it, and say in the
  table what changed.
- The comments in some copied files name the chemistry labs they were written
  for. Those names are left as they are.
- The chemistry repos are only for reading. An engine bug found there is
  reported to Baran, never fixed there.

## Bringing over a fix

When an engine is fixed in another repo, compare that repo's copy with the
commit above:

    git -C ../virtual-orgchem-lab-ii diff bf02349..main -- src/core src/instruments src/bench src/ui
    git -C ../virtual-genchem-lab diff 785e56b..main -- src/core src/instruments src/bench src/ui
    git -C ../virtual-pchem-lab diff ee63098..main -- src/core src/instruments src/bench src/ui

Apply the fix here and run `npm test`. Then update the commit above, or note
the new commit against each file you brought over. The other physics repos
have the same files, so they need the fix too.

## Known caveats

- The physical chemistry repo changed some shared files after `ee63098`, and
  they are not here: its PRs #76 and #77 (commits `27c86f2` and `3016ecb`,
  30 November 2026) added `src/ui/number-keys.ts` (the up and down arrows
  step the digit at the cursor in a number box, which becomes
  `<input data-num>`), `src/ui/glass-label.ts` and `src/bench/labels.ts`
  (labels a student writes on glassware), with changes to `src/ui/drawers.ts`,
  `src/main.ts`, `src/styles.css` and the UV-Vis bench. The general,
  inorganic and organic repos do not have them either; the physical
  chemistry II and III and the analytical repos do. Bring them over in one
  change for every page, not lab by lab, so that the number boxes of the labs
  here stay alike.
- The burette engine is not here. Should a lab copy it
  (`src/instruments/burette.ts`): it clamps its calibration bias at 0.045 mL,
  but the wobble of the bore adds up to 0.024 mL more, so on a few benches in
  a thousand two graduations differ by more than the Class A ±0.05 mL. The
  labs that use it scale the error back in a subclass of their own (general
  chemistry's `src/labs/<lab>/burette.ts`).
- `src/instruments/power-supply.ts` drives one fixed heater from a set
  voltage. For a circuit, use `src/instruments/dc-supply.ts`, which has a
  current limit and works on any load.

## Copied files

| File | What it is | Changes here |
| --- | --- | --- |
| `src/core/rng.ts` | Seeded pseudo-random numbers, a stream per label, and `QuietRng`, the noise-free one of the Instructor key. | none |
| `src/core/stats.ts` | Straight-line fits with standard errors (with and without an intercept), the error of a zero crossing, and value ± error as text. | a value smaller than its error is written on the error's scale; points that lie exactly on a line give errors of 0 instead of the computer's rounding |
| `src/core/storage.ts` | Browser storage that never throws. | none |
| `src/core/peaks.ts` | Peak picking on a scanned curve, with parabolic refinement, and the width at half height. | none |
| `src/instruments/balance.ts` | Analytical balance (0.1 mg) and top-pan balance (0.1 g, up to 4 kg). | none |
| `src/instruments/thermometer.ts` | Digital (0.01 °C), glass (0.1 °C divisions) and precision (0.001 or 0.0001 °C) thermometers. | none |
| `src/instruments/multimeter.ts` | Handheld digital multimeter, 3½ digits: DC voltage from 200 mV to 20 V and DC current from 200 µA to 200 mA. | none |
| `src/instruments/voltmeter.ts` | Bench digital voltmeter, 5½ digits: the 2 V range read to 10 µV. | none |
| `src/instruments/dc-supply.ts` | Laboratory DC power supply, 0–30 V and 0–1 A, with constant voltage and constant current. | none |
| `src/instruments/power-supply.ts` | Supply for a calorimeter's heater, with a voltmeter and an ammeter. | none |
| `src/instruments/pressure-sensor.ts` | Gas pressure sensor (0–2000 hPa) and a wall barometer with a room thermometer. | none |
| `src/bench/persist.ts` | Keeps the most recent benches of a lab in browser storage. | none |
| `src/bench/bench-file.ts` | A bench saved as a file, for the student to hand in. | none |
| `src/bench/types.ts` | The shapes every lab shares: `LogEntry`, a line of the notebook, and `KeySection`, a table of the Instructor key. | none; from commit `f6d3f15` of BaranEren/virtual-pchem-lab-II (in virtual-orgchem-lab-ii they are in the UV-Vis bench, so a file lifted from there imports them from `src/bench/types.ts` here) |
| `src/build-flags.d.ts` | `__STUDENT__`, which the build fills in. | none |
| `src/ui/bench-tools.ts` | The student and the instructor build of a lab page. | none |
| `src/ui/dom.ts` | Small DOM helpers. | none |
| `src/ui/knob.ts` | A rotary knob. | none |
| `src/ui/plot.ts` | Canvas scatter and line plot with axes, a fitted line and a hover read-out. | `Point` is defined here; there it comes from the UV-Vis bench, which is not copied |
| `src/ui/drawers.ts` | The Quick start bar and the Introduction, Procedure and Instructor key drawers. | the Introduction's note on what differs from bench to bench names the apparatus and the instruments, not glassware and reagents |
| `src/ui/brand.ts` | Site name and logo. | the subtitle "Virtual Physics Labs", and a logo of its own: the E with waves for its beams, on orange (`#b93f0a`) |
| `src/styles.css` | The shared base: lines 1–595 of the file there. | the accent colour, orange for purple: `--accent` `#b93f0a` (light) and `#fb8a4a` (dark), `--accent-ink` `#2a1104` in the dark; `--alert-ink`, dark text in the dark on the refusal message and the red button, which were white on amber and on light red; and the look of the physics series: the `@font-face` at the top and the section "the physics look" before "top bar" |
| `src/main.ts` | The home page and the router. | the series, the home page's opening words, and no labs yet |
| `index.html` | The page. | the title, and the physics logo as the icon |
| `vite.config.ts`, `tsconfig.json`, `.gitignore` | The build. | none |
| `package.json`, `package-lock.json` | The packages. | the name |
| `scripts/build-labs.mjs` | Builds the student and instructor file of each lab and of the main page. | the file names, and no labs yet |
| `tests/persist.test.ts` | Tests of the bench storage. | none |
| `tests/bench-file.test.ts` | Tests of the bench file and of the two builds of every lab page. | the storage key, and no UV-Vis bench |
| `tests/site.test.ts` | Keeps the series apart and the labs numbered. | this series and the thirteen others, and the list of the survey that every lab must come from |

Not copied: the chemistry stations and engines (solutions, equilibria,
glassware, burettes, chromatographs, spectrometers, NMR, melting points,
stills, the UV-Vis bench), and the labs' own tests.

The heading font, `src/fonts/ZillaSlab-SemiBold.woff2`, is Zilla Slab SemiBold
by the Mozilla Foundation, from the Google Fonts repo (github.com/google/fonts,
`ofl/zillaslab`), cut down to the characters a heading needs. It is under the
SIL Open Font License, `src/fonts/OFL.txt`, which has to stay beside it.

## Engines written here

A lab here that writes an engine for later labs or other physics series to
share adds it to this table. The chemistry repos have no test of the copied
instruments by themselves, only inside their labs' tests, so
`tests/instruments.test.ts` was written here for them.

| File | What it is | Written for |
| --- | --- | --- |

## Models lifted into the labs here

Each lab file that takes a model from another repo's lab gets a row.

| Lab file | What it takes, and from where |
| --- | --- |

## In the other repos, not copied

Instruments a physics lab may want, at the commits of the lists in `docs/`:

- BaranEren/virtual-orgchem-lab-ii: `src/core/xrd.ts` (powder X-ray
  diffraction from a crystal structure), `src/instruments/nmr.ts` (the free
  induction decay, noise, shim and Fourier transform of a 400 MHz
  spectrometer), `magnetic-balance.ts`, `spectroscope.ts` (a hand grating
  spectroscope), `manometer.ts`, `viscometer.ts` (with a hand stopwatch),
  `refractometer.ts`, `polarimeter.ts` and `potentiostat.ts`.
- BaranEren/virtual-pchem-lab-III: `src/instruments/lock-in.ts`,
  `diode-laser.ts`, `monochromator.ts`, `rf-analyser.ts`,
  `stark-spectrometer.ts`, `ti-sapphire.ts`, `flash-photometer.ts` (with an
  8-bit oscilloscope that averages) and `fibre-spectrometer.ts`; and the
  Levenberg–Marquardt fit `levmar` in `src/labs/fs-autocorrelation/analysis.ts`.
- BaranEren/virtual-pchem-lab-II: `src/instruments/esr.ts`, `raman.ts`,
  `goniometer.ts`, `capacitance-cell.ts`, `furnace.ts`, `redox-logger.ts` and
  `vt-unit.ts`.
- BaranEren/virtual-pchem-lab: the Franck–Hertz tube with its data logger
  (`src/labs/franck-hertz/`) and the pressure cell of the critical point
  (`src/labs/critical-point/`).
- BaranEren/virtual-analytical-lab: `src/instruments/esi-ms.ts` and
  `gc-ms.ts` (mass spectrometers).
