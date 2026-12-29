# Eren Academic: Virtual Physics Labs (Advanced Physics Lab)

Browser-only virtual labs for students in their third year of physics or a
master course. Students run cryostats, scanning microscopes, spectrometers,
lasers, traps and particle detectors, take long series of data, and work out
what they say about solids, atoms, light and particles. Every bench carries
real-world imperfections, so the results scatter like real data.

These labs will share one website with the other Eren Academic lab series:
five more physics series (Introductory Physics Lab I: Mechanics; Introductory
Physics Lab II: Electricity and Magnetism; Waves, Optics and Thermodynamics
Lab; Modern Physics Lab; Electronics Lab) and eight chemistry series (Physical
Chemistry Lab I, II and III, Analytical Chemistry, General Chemistry,
Inorganic Chemistry, and Organic Chemistry Lab I and II). This repo is built
the same way as the others, and no lab here repeats one of theirs.

Not licensed for reuse: all rights reserved.

## Open it without installing anything

Double-click `offline/index.html`. It is a single self-contained file that
runs from disk, with no server and no internet connection. It is the
instructor build (see below).

## Develop

Requires Node.js (LTS).

    npm install
    npm run dev           # live-reloading local server
    npm test              # checks the simulations against the hidden true values
    npm run build:single  # rebuilds the one-file offline page into dist-single/
    npm run build:labs    # into dist-labs/: one offline file per lab (physics_adv_labN_…_student.html
                          # and …_instructor.html) plus the series' main page with all labs
                          # (physics_adv_main_student.html and physics_adv_main_instructor.html)
    npm run build         # normal static site in dist/ (for later hosting)

## Layout

    src/core/          random numbers, statistics and straight-line fits, peak picking, browser storage
    src/instruments/   balances, thermometers, digital multimeter, bench voltmeter, DC power supply, heater supply, pressure sensor and barometer
    src/bench/         saved benches and bench files
    src/labs/<lab>/    one folder per lab (see docs/LAB_TEMPLATE.md)
    src/ui/            plot, knob, small DOM helpers, the Introduction, Procedure and Instructor key drawers, the student and instructor bench tools
    tests/             simulation tests, and tests/site.test.ts, which keeps this repo's slugs, storage keys and file names apart from the other series' and each lab's number the same everywhere
    docs/              the lab template, the engine ledger, the survey's sources, and the lab lists of this series and of the thirteen others

The core, instrument, bench and UI code is copied from the Organic Chemistry
Lab II repo (BaranEren/virtual-orgchem-lab-ii), whose own came from the older
chemistry repos. [docs/ENGINES.md](docs/ENGINES.md) records every copied file
and where it came from, so that a fix made in one of those repos can be
brought over. No lab is copied.

Each lab page has an **Introduction**, which opens by itself the first time
the lab is opened. It also has a **Quick start** bar, the **Procedure**
handout, and an **Instructor key** with the hidden true values and what a
careful student should find. Each bench can be reproduced from its seed,
which is in the page URL. Any reading or run can be deleted from its table (a
✕ on its row), and the deletion writes a line in the lab notebook, as
crossing it out would in a paper notebook.

## Student and instructor builds

Every page comes in two builds, as in the other Eren Academic repos
(`npm run build:labs` makes both):

- **Student** (`STUDENT=1`): no Instructor key. The top bar shows the bench
  number (the seed in the notebook and CSV headers), and **Save bench file**
  under the notebook downloads `<lab>-bench-<number>.eab` to hand in with the
  CSV files. The file holds the saved bench and the notes only, never the
  page, and carries a check value so a file edited by hand is refused
  (`src/bench/bench-file.ts`). Each lab's `truth()` returns nothing in this
  build, so the key's tables are left out of the file.
- **Instructor** (the default, also `npm run dev` and `offline/index.html`):
  the Instructor key has a box for a student's bench number (**Open their
  bench**) and **Open bench file…**. Either opens that bench with its key
  showing and the clock paused (`#/<lab>?seed=N&key=1`); a bench file brings
  the student's readings and notes with it. This build leaves the bench
  number out of the top bar, which has the Instructor key button, so that
  the lab's title stays whole; the key names the bench.

A lab page wires this up with the helpers in `src/ui/bench-tools.ts`
(`benchNumber`, `keyButton`, `keyDrawer`, `saveBenchButton`,
`wireBenchTools`); `tests/bench-file.test.ts` checks that every lab does.

## The series

Advanced Physics Lab is one series of up to 28 labs, and each university chooses
the labs that fit its course. So every lab stands on its own: none needs the
results of another. The labs are numbered from 1 in a suggested order. A lab
keeps its number in its section below and in the name of its offline file. The
home page lists the labs in that order but, like the other series' home
pages, shows neither the numbers nor how many labs are still to come.

On the Eren Academic website, each lab series has a page of its own, linked
from the site's main page. The home page of this repo is the page of this
series.

The labs come from a survey of the physics lab courses at universities in
Germany, Switzerland and the United States. The list of this series is in
[docs/ADVANCED_LABS.md](docs/ADVANCED_LABS.md), the survey's numbered
bibliography is in [docs/SOURCES.md](docs/SOURCES.md), and each lab below
cites it in a "Based on" line.

<!-- Lab sections go below, one per lab, as described in docs/LAB_TEMPLATE.md. -->
