# Lab template

Every lab here is built the way the Eren Academic chemistry labs are built.
The best single example to read is physical chemistry Lab 27
(`src/labs/iodination/` in BaranEren/virtual-pchem-lab, with its
`procedure.ts` and `key.ts`); the newest are the labs of
BaranEren/virtual-orgchem-lab-ii. Read one of them end to end, with its test,
before you build a first lab here. This file is the checklist.

## One series of labs

Advanced Physics Lab is one lab series of up to 28 labs, numbered from 1
in a suggested order. Each university chooses the labs that fit its course,
so the series is never split into courses or halves. The Eren Academic main
page will link to each lab series on a page of its own, and the home page of
this repo is the page of this series: the labs as cards, in number order. As
on the other home pages, the cards show no lab numbers, and the page does not
say how many labs are still to come.

## Before you start

- Build a lab only once Baran has asked for it. Each lab has its own branch
  and its own pull request, and is built at extra effort (xhigh).
- A supervisor thread, at max effort, then walks through the finished lab on
  the real page, reports what it finds to the thread that built it, checks
  each fix on the pull request, and writes one PDF manual. The walkthrough
  and the PDF are never done where the lab is built.
- Take the lab's number, slug, title, scope and course sources from
  [ADVANCED_LABS.md](ADVANCED_LABS.md), the list Baran approved on 29 December
  2026. It comes from the survey "Physics lab series: survey and proposed
  labs" (https://claude.ai/artifact/QbCpAnKuktUS6y3VKBCHZe). A lab never comes
  from a topic alone.
- The source numbers are the ones in [SOURCES.md](SOURCES.md). The survey
  matched experiments by their titles, so open the manuals behind a lab's
  numbers and cite only those that show what the lab takes from them. The
  experiment titles behind every number are in the project's files,
  `survey/credits.md`. The survey's "Gaps before publication" names the older
  and undated pages: where a lab rests on one, check that the course still
  runs the experiment, or cite a second source.
- Check the labs of the other series, listed in `docs/`:
  physics: [MECHANICS_LABS.md](MECHANICS_LABS.md),
  [ELECTROMAGNETISM_LABS.md](ELECTROMAGNETISM_LABS.md),
  [WAVES_LABS.md](WAVES_LABS.md), [MODERN_LABS.md](MODERN_LABS.md),
  [ELECTRONICS_LABS.md](ELECTRONICS_LABS.md); chemistry:
  [PCHEM_LABS.md](PCHEM_LABS.md), [PCHEM2_LABS.md](PCHEM2_LABS.md),
  [PCHEM3_LABS.md](PCHEM3_LABS.md), [ANALYTICAL_LABS.md](ANALYTICAL_LABS.md),
  [GENCHEM_LABS.md](GENCHEM_LABS.md), [INORGCHEM_LABS.md](INORGCHEM_LABS.md),
  [ORGCHEM_LABS.md](ORGCHEM_LABS.md), [ORGCHEM2_LABS.md](ORGCHEM2_LABS.md).
  All of them will be on one website, so a lab here must not repeat one of
  theirs: not the same system measured for the same result. The list's "Kept
  clear of" column names the nearest lab and how this one differs from it.
  The physical chemistry series already hold the Franck–Hertz experiment, the
  helium–neon laser, light scattering, the critical point, Raman spectra and
  other physics; the survey's "Left out for overlap" table has them all. A lab
  may copy any of those repos' engines (see [ENGINES.md](ENGINES.md)).
- Settle open questions with web searches. What cannot be settled that way
  waits for the pilot classes, never for Baran.

## Files

Each lab lives in `src/labs/<slug>/`.

| File | What it holds |
| --- | --- |
| `physics.ts` | The model: the true values and the equations (`chemistry.ts` in the chemistry repos). It opens with a comment citing every literature value it uses. |
| `lab.ts` | The bench. It is a class built from a seed (`new XLab(seed)`), with `snapshot()` and a static `restore(snap)`. It holds the hidden errors of the apparatus and the instruments, the lab clock and the notebook. Every reading or run the student records can be deleted from its table (a ✕ on its row, a Delete run button for a run), after the page asks; deleting it writes a line in the notebook, and whatever was worked out from it loses it too. Its `truth()`, the Instructor key, starts with `if (__STUDENT__) return [];`. |
| `view.ts` | The page: `mountX(root, opts)` returns a cleanup function. It has the Introduction, Quick start and Procedure buttons from `src/ui/drawers.ts`, and the bench tools from `src/ui/bench-tools.ts`: the bench number, the Instructor key button and drawer, and Save bench file (see "Student and instructor builds" below). |
| `intro.ts` | `INTRO`, the student introduction: the goals, the experiment and every tool on the bench, with the lab time. It is orientation only, with no theory. It opens by itself the first time the lab is opened. |
| `handout.ts` | `HANDOUT`, the procedure handout. It has a "Before you start" list (with safety), Parts A, B, C… with the lab time of each, and an Analysis part. Its numbers come from `procedure.ts`, so the two cannot drift apart. |
| `procedure.ts` | The handout as code: `runHandout(lab, options)` does what a careful student does. The Instructor key runs it on a noise-free copy of the bench, and the tests run it with and without the usual slips. |
| `analysis.ts` | The fits and calculations that the Data panel, the key and the tests share. |
| `key.ts` | The Instructor key: what a careful student should find on this bench, the true values, the hidden errors, and `HOW_CLOSE`, which says how close a careful student lands and what each usual slip does. |
| `persist.ts` | `benchStore<Snapshot>('physadv.<slug>')`. |
| `tests/<slug>.test.ts` | Tests that the model matches the literature, that a snapshot restores, that the handout run on many seeds lands within `HOW_CLOSE` of the key, what each slip does, and that deleting a reading or a run writes its notebook line. |

## Page layout

The page keeps the frame of the chemistry labs, so all the series look like
one site. The physics series have a look of their own on that frame, the same
in all six repos, and a lab changes none of it: orange for purple (`--accent`
in `src/styles.css`), their own logo (`src/ui/brand.ts`), headings in Zilla
Slab, and graph paper behind the home page. A lab's styles use the variables of
`src/styles.css`, never a colour of the theme itself, and leave the font of
`h1`, `h2` and `.lab-title` alone. Of the Greek letters the font has only Δ,
Σ, π and the micro sign (µ, U+00B5): keep the others, Ω too, out of an `h2`
and the title.

- **A lab with an instrument or an apparatus** has three panels: **Bench** |
  the **station** | **Data**. The station is the middle panel, `<section
  class="panel instrument-col">`, and its heading names what is in it:
  "Cryostat", "Scanning head", "Optical table" or "Detector and electronics".
- **A bench-only lab** uses `<main class="lab-grid two-col">`: a wider
  **Bench** | **Data**.
- The accent is close to `--series-2`, the orange of the plots. Where a plot
  puts series 2 next to marks in the accent colour and the two read alike,
  change the order of the series in that plot, not the palette.

A new instrument goes in `src/instruments/`, with a test of its own. A lab's
own styles go at the end of `src/styles.css`, under a header like the ones of
the other repos (`/* ---------- Lab 3: Free fall */`), with a class prefix of
their own. The file starts with the shared base and has no chemistry lab's
styles, so a lab that lifts a bench from a lab of another repo lifts that
lab's section of its `src/styles.css` with it.

## Student and instructor builds

Every page is built twice, as in the other repos: a student build
without the Instructor key, and an instructor build whose key opens a
student's bench by its number or from the bench file the student hands in.
A lab page does it the way the other repos' pages do, with the helpers in
`src/ui/bench-tools.ts`:

- in the top bar, `${benchNumber(lab.seed)}` before the `#saved` note and
  `${keyButton()}` in place of an Instructor key button of its own;
- `${saveBenchButton()}` under Download notebook, and `${keyDrawer(lab.seed)}`
  in place of a key drawer of its own;
- `MountOptions` has the lab's `slug`, and at the end of `mountX` the page
  calls `wireBenchTools(root, { slug: opts.slug, bench, save: saveBench,
  persist })`. When it returns true, the instructor has opened a student's
  bench: the page pauses the clock and opens the key instead of the
  Introduction.

`truth()` returns nothing in the student build, so the key is left out of
that file. `tests/bench-file.test.ts` checks every lab for all of this.

## Title and subtitle

Keep them short, as in the other series. The top bar of the page shows the
title and, in grey after it, a subtitle that names the apparatus or the
method: the "Apparatus" column of [ADVANCED_LABS.md](ADVANCED_LABS.md) is a
first proposal for it. The two together should fit the top bar of a window
1440 px wide, which leaves about 300 px, or roughly 40 characters, for them.
The home-page card, the README heading, the Introduction, the Procedure and
the pull request use the same title; the card's technique line and the README
heading's brackets may name the tools in full.

## Names and keys

These keep the repos apart on one website. `tests/site.test.ts` checks them.

| Series | Series id | Storage keys | Offline files |
| --- | --- | --- | --- |
| **Advanced Physics** (this repo) | `phys-adv` | `physadv.` | `physics_adv_` |
| Mechanics | `phys-mech` | `physmech.` | `physics_mech_` |
| Electricity and Magnetism | `phys-em` | `physem.` | `physics_em_` |
| Waves, Optics and Thermodynamics | `phys-waves` | `physwaves.` | `physics_waves_` |
| Modern Physics | `phys-modern` | `physmodern.` | `physics_modern_` |
| Electronics | `phys-elec` | `physelec.` | `physics_elec_` |
| Physical Chemistry I | `pchem-1` | `vlab.` | `phys_chem_one_` |
| Physical Chemistry II | `pchem-2` | `pchem2.` | `phys_chem_two_` |
| Physical Chemistry III | `pchem-3` | `pchem3.` | `phys_chem_three_` |
| Analytical Chemistry | `analytical` | `vlab.` | `analytical_` |
| General Chemistry | `gen-chem` | `genchem.` | `gen_chem_` |
| Inorganic Chemistry | `inorg-chem` | `inorgchem.` | `inorg_chem_` |
| Organic Chemistry I | `org-chem-1` | `orgchem1.` | `org_chem_one_` |
| Organic Chemistry II | `org-chem-2` | `orgchem2.` | `org_chem_two_` |

- **Slug**: short kebab-case, the same as the folder name. Every physics lab
  of the survey has its slug already, in the six physics lists, so that labs
  built at the same time in different repos cannot clash. Should a slug or a
  title have to change, change it in the list too, in every physics repo.
- **Browser storage**: `physadv.<slug>` for the saved benches, plus
  `physadv.<slug>.introSeen` and `physadv.<slug>.quickstartHidden`.
  Never another series' prefix from the table. One key is shared between the
  series on purpose: `vlab.tabBench`, the tab's copy of its last bench in
  session storage (`src/bench/persist.ts`). Leave it as it is.
- **Series**: every lab is in the one series, whose id is `phys-adv`
  (`SERIES` in `src/main.ts`). A lab's entry has its `number` in the series,
  from 1 to 28.
- **Number**: a lab's number is the same in its list, in its README heading
  `## Lab N:` and in its offline file name. It orders the home page, which
  does not show it.
- **Offline files**: `physics_adv_labN_<topic>_student.html` and
  `physics_adv_labN_<topic>_instructor.html`, with N the lab's number. The
  main page with every lab is `physics_adv_main_student.html` and
  `physics_adv_main_instructor.html`. `eren_academic_main` is kept for the
  site's main page.

## Engines from the other repos

- Copy the engines you need into this repo, from any of the other repos.
  Never import them from another repo, and never copy a whole lab. A lab may
  lift a model out of another lab's files into its own folder.
- Copy each one to the same path it has there, and add it to
  [ENGINES.md](ENGINES.md) with the repo and the commit it came from.
- Keep copied files unchanged where you can, so that fixes made in the
  other repos port cleanly. When you do change one, say so in `ENGINES.md`.
- An instrument that another physics series will need too (an oscilloscope, a
  signal generator, a photogate, a Geiger counter) is written to be shared:
  in `src/instruments/`, with no lab's names in it, a test of its own and a
  row under "Engines written here". Look in the other physics repos first: it
  may be there already.

## Registering a lab

1. Add the three imports and an `entry({...})` with the lab's `number` to
   `src/main.ts`, guarded by `__ONLY_LAB__` as the comment there shows. The
   home page lists the labs by number, wherever the entry sits. With the
   first lab, delete the `void entry;` line there.
2. Add `['<slug>', 'physics_adv_labN_<topic>']` to `scripts/build-labs.mjs`,
   which builds the student and the instructor file.
3. Add the README section described below, between the sections of the
   labs numbered below and above it.
4. Rebuild the offline page with `npm run build:single`, then copy
   `dist-single/index.html` over `offline/index.html`.

Labs built at the same time in separate pull requests each add their own
lines to `src/main.ts`, `scripts/build-labs.mjs`, `src/styles.css`,
`docs/ENGINES.md`, `docs/SOURCES.md` and the README; when one merges, the
next merges main in, keeps both, and rebuilds `offline/index.html`.

## README section

Each lab gets a section headed `## Lab N: <title> (<instruments>)`, with
these parts:

1. **What students do.** One paragraph on the parts of the lab and the lab
   time they take.
2. **Sources of imperfection built in.** A list covering the apparatus, the
   instruments, the surroundings and technique.
3. **Values used.** The literature values the model rests on, cited in short
   form (author, journal, volume, page and year, or a data source such as
   CODATA, the NIST databases or the CRC Handbook), and the key's `HOW_CLOSE`
   figures.
4. **Based on.** The courses the lab draws on, by their numbers in
   [SOURCES.md](SOURCES.md), with a short label for each, in the form
   "Based on: <course> [n]; <course> [n, m]."

## Citations

The work may be published, so every source must be citable.

- **Literature values**, such as constants, material properties,
  cross-sections, half-lives and spectra, are cited in the opening comment of
  `physics.ts` and again in the README's "Values used". Each citation gives
  the author or data source, the title or journal, the year, and a DOI or URL
  where there is one. Prefer primary data sources: CODATA, the NIST databases,
  the CRC Handbook. Read a value in the paper that is cited, not in another
  paper that quotes it.
- **Course sources** go in the README's "Based on" line, as numbers from
  `docs/SOURCES.md`. A source the survey does not have is added at the end
  of `SOURCES.md` with its number, its URL and the date it was accessed,
  under a heading "Added for Lab N" in number order. The survey has [1] to
  [132]; the labs start at [133], each in a block of five: Lab 1 [133]–[137],
  Lab 2 [138]–[142], and so on, Lab N from [128 + 5N], to Lab 28
  [268]–[272]. A lab that needs more than five takes the next free
  numbers after [272]. Numbers are never changed or reused.
- Check that each citation really says what it is credited with.
- Nothing is copied from a source: no text, figures or procedures. The
  handouts are written from scratch.

## Level and style

- The labs are for students in their third year of physics or a master course.
  The students have finished the introductory and modern physics lab courses:
  non-linear fits with a covariance matrix, counting statistics and Fourier
  transforms are what a lab can count on. A lab fits one lab session; the
  Introduction and each part of the handout give the lab time. The
  introduction names and explains every tool on the bench, because students
  come from many different courses.
- Safety belongs in each "Before you start" list, as the lab needs it: liquid
  nitrogen and helium (cold burns, lack of oxygen), laser beams, radioactive
  sources, high voltage, strong magnets, vacuum vessels, and hot surfaces.
- Each lab stands on its own. Universities choose which labs they run, and
  in what order, so a lab never needs the results of another lab, here or in
  another series, or assumes a tool was met in an earlier one.
- The writing matches the other series, since all are on one website. That
  means British spelling (colour, standardise, metre), short plain
  sentences, SI units, and Unicode sub- and superscripts (m s⁻², T₁, ²³⁸U).
- The theory lives in the course material, not in the handout.

## What the chemistry series learnt

Each of these cost a round of corrections there. Build them in from the start.

- **Real benches.** The checks against real classes found the science sound
  but the benches too fast, too clean and too forgiving. A lab needs real
  scatter, real drift, real systematic errors, and a run that a student
  sometimes has to repeat. No constant is fitted to the answer.
- **How close.** Every `HOW_CLOSE` figure bounds the largest error over the
  benches, not a percentile of it, rounded outward and tested at full
  precision. Slips are run on as many benches as the careful run. When the
  figures are widened after a check, they are tested again on fresh benches.
- **Time steps.** The page steps the model one frame (1/60 s) at a time;
  `procedure.ts` steps it in waits of seconds. The results must not depend on
  the step, and a reading taken at 10× or 60× page speed must not come late.
- **The handout against the bench.** Read every sentence that says what the
  student will see, or asks them to check a reading, against what the bench
  shows and what `procedure.ts` does.
- **Balances.** Energy, momentum, charge or mass must add up after every
  action, also when actions come in a random order. List every refusal the
  code has, and make sure each can be met.
- **Inputs.** Try every number box by keyboard: empty, letters, a decimal
  comma. Measure the title in the top bar against its box at 1440 px, after a
  save and after a reload.
- **Studies.** Never name a study's environment variable `MODE`: Vitest
  overwrites it. Run the whole test suite only while no long study runs, since
  a test can pass its 5 s limit under load.

## Before the PR

- Run `npx tsc --noEmit` and `npm test`, which includes `tests/site.test.ts`.
  It checks the slugs and storage keys, that the lab is the one its list has
  under that number, and that the number matches the README heading and the
  offline file names. `tests/bench-file.test.ts` checks the student and
  instructor builds of the page.
- Rebuild `offline/index.html`.
- Title the PR and its squashed commit `Add Lab N: <title> (<technique>)`, as
  in the other repos. It is merged only on Baran's own yes.
