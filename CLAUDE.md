# Notes for Claude

- This repo is Advanced Physics Lab (series id `phys-adv`), one of six physics
  lab series. The others are virtual-mechanics-lab (`phys-mech`),
  virtual-electromagnetism-lab (`phys-em`), virtual-waves-optics-thermo-lab
  (`phys-waves`), virtual-modernphysics-lab (`phys-modern`) and
  virtual-electronics-lab (`phys-elec`).
- Read docs/LAB_TEMPLATE.md before you build or change a lab. It covers the
  files, the names and storage keys, how to register a lab, the README
  section, the citation rules and what the chemistry series learnt.
- The labs are built like the Eren Academic chemistry labs. The physical
  chemistry repo, BaranEren/virtual-pchem-lab, is the reference
  implementation (its Lab 27, `src/labs/iodination/`, is the best single
  example), and this repo's scaffold came from BaranEren/virtual-orgchem-lab-ii,
  whose labs are the newest examples. All eight chemistry repos are only for
  reading: never change them, and push, open or comment nothing there.
- Engines from the other repos are copied here, never imported. Record each
  copy, with its repo and commit, in docs/ENGINES.md.
- All the lab series will be on one website, so no lab here may repeat a lab
  of another series, chemistry or physics (the lists in docs/).
  tests/site.test.ts keeps the slugs, the series id, the browser storage keys
  (`physadv.<slug>`) and the offline file names (`physics_adv_…`) apart.
- Every lab comes from the survey of university physics lab courses. Its
  number, slug and title are in docs/ADVANCED_LABS.md, and it is built only once
  Baran has asked for it.
- Every source must be citable, because the work may be published. Cite
  literature values in the opening comment of `physics.ts` and in the
  README's "Values used". Cite course sources in a "Based on" line, using
  the numbers in docs/SOURCES.md.
- Before you push, run `npx tsc --noEmit` and `npm test`. A PR that adds or
  changes a lab also rebuilds `offline/index.html`. Merge only on Baran's
  own yes.
