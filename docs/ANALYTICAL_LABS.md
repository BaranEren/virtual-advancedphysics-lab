# The analytical chemistry labs

The physics labs will share one website with the labs of the analytical
chemistry repo (BaranEren/virtual-analytical-lab). No physics lab may repeat
one of them. A physics lab can copy an engine from that repo, such as an
instrument model (see [ENGINES.md](ENGINES.md)). But it must not run the same
experiment, which means the same system measured for the same result.

Few of these labs are close to physics. The nearest use a physical instrument
to analyse a sample: ATR-FTIR (Lab 7), quantitative NMR (Lab 8) and mass
spectrometers (Labs 9 and 11).

Their slugs (the `#/<slug>` routes) are taken. `tests/site.test.ts` fails if a
lab here uses one of them, and checks that this table lists the same slugs as
the test. The table is as of that repo's commit e595d2f (13 December 2026),
with its 14 labs. The experiment is each lab's title with its technique line,
and the last column is its home-page card.

| Lab | Slug | Experiment (technique) | What students do and find |
| --- | --- | --- | --- |
| 1 | `chloride-mohr` | Chloride by Mohr titration (Silver nitrate and burette) | Standardise silver nitrate against dried sodium chloride, measure the indicator blank and find the chloride in an unknown from the first faint red-brown of silver chromate. Optional: the salinity of seawater. |
| 2 | `iodide-chloride` | Iodide and chloride by potentiometric titration (Silver electrode and burette) | Make up silver nitrate from the weighed primary standard and titrate a mixture of iodide and chloride, reading a silver electrode after every portion. The two jumps of the curve give both halides. |
| 3 | `fluoride-ise` | Fluoride in toothpaste with an ion-selective electrode (Fluoride electrode and TISAB) | Make fluoride standards from dried sodium fluoride, calibrate a fluoride electrode and check its Nernstian slope, then find the fluoride in a toothpaste from the calibration line and by standard addition. |
| 4 | `lead-cadmium-asv` | Lead and cadmium in tap water by stripping voltammetry (Bismuth-film electrode and potentiostat) | Collect the lead and cadmium of a tap water sample into a bismuth film on a glassy carbon electrode and strip them out again. Additions of a standard to the sample give both metals at a few micrograms per litre. |
| 5 | `quinine-fluorescence` | Quinine in tonic water by fluorescence (Spectrofluorometer) | Make quinine standards in dilute sulfuric acid from the weighed salt, record the excitation and emission spectra, then find the quinine in a degassed, diluted tonic water from the calibration line. Optional: how chloride dims the glow. |
| 6 | `dye-mixture` | Two food dyes in a sports drink by UV-Vis (UV-Vis spectrophotometer) | Make standards of tartrazine and Allura Red from the weighed powders, scan their overlapping spectra, then read an orange sports drink at the two absorption maxima and solve for both dyes. Optional: least squares over the whole spectrum. |
| 7 | `plastics-ftir` | Identifying plastics by ATR-FTIR (FTIR spectrometer with diamond ATR) | Check the spectrometer with a polystyrene film, record the infrared spectra of seven pieces of household plastic and give each its recycling code. Then find the plasticiser in a soft PVC tube from five PVC films of known content. |
| 8 | `aspirin-qnmr` | Aspirin in a tablet by quantitative NMR (400 MHz NMR spectrometer) | Grind aspirin tablets, weigh the powder with maleic acid as an internal standard into DMSO-d6, and record quantitative ¹H NMR spectra. From the ratio of two integrals, find the aspirin per tablet. Optional: measure T1 by inversion recovery. |
| 9 | `myoglobin-esi` | Myoglobin by electrospray mass spectrometry (Electrospray single-quadrupole mass spectrometer) | Desalt myoglobin and spray it from a denaturing and from a native solution. Calibrate the m/z scale on caesium iodide, work out the charge states and the mass of the protein with and without its heme, and find the heme from the difference. Optional: the cone voltage. |
| 10 | `ethanol-gc` | Ethanol in vodka by gas chromatography (Gas chromatograph with a flame ionisation detector) | Make ethanol standards and a diluted vodka with 1-propanol as an internal standard, set up the chromatograph and inject by hand. Name the peaks, calibrate on the ratio of their areas and find the alcoholic strength. Optional: the plate height against the speed of the carrier gas. |
| 11 | `gcms-unknowns` | Identifying the compounds of a fragrance oil by GC-MS (Gas chromatograph with a quadrupole mass spectrometer) | Dilute an unknown fragrance oil and run it with a ladder of n-alkanes on a GC-MS. Name each peak from a library search of its spectrum and from its retention index, and find two compounds that share one peak with ion chromatograms. |
| 12 | `caffeine-hplc` | Caffeine in an energy drink by HPLC (Liquid chromatograph with a C18 column and a UV detector) | Make caffeine standards and a degassed, diluted energy drink, set the mobile phase and let the column take it on, then inject through a fixed loop. Name the caffeine peak, calibrate on its area and height and find the caffeine in the can. Optional: how the methanol moves the peak. |
| 13 | `anions-ic` | Anions in a mineral water by ion chromatography (Ion chromatograph with an anion-exchange column, a suppressor and a conductivity detector) | Make a mixed stock and five mixed standards, let the column take on the carbonate eluent, then inject a blank, the standards and the water through a fixed loop. Name the four peaks, calibrate each anion on its peak area with a curve, and find the fluoride, chloride, nitrate and sulfate against the label. Optional: how the eluent’s strength moves the peaks. |
| 14 | `analgesic-ce` | Paracetamol, caffeine and aspirin in a headache tablet by capillary electrophoresis (Capillary electrophoresis with a fused-silica capillary and a UV detector) | Weigh a mixed stock of the three actives and make five standards, each with an internal standard. Dissolve a headache tablet, filter it, condition the capillary and inject. Name the peaks, calibrate on the area ratio to the internal standard and find each active against the label, with the mobilities from one run. Optional: how the current rises with the voltage. |
