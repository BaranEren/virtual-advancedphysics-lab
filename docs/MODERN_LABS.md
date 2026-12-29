# The labs of Modern Physics Lab

The labs of BaranEren/virtual-modernphysics-lab (series id `phys-modern`), as
Baran approved them on 29 December 2026. They will be on one website with the
labs here, so no lab here may repeat one of them: not the same system measured
for the same result. The list holds all 23 labs, built or not.

The list is the table of the survey "Physics lab series: survey and proposed
labs" (https://claude.ai/artifact/QbCpAnKuktUS6y3VKBCHZe). "Universities" is
the kind of experiment and how many of the 87 universities run it; "Based on"
are their numbers in [SOURCES.md](SOURCES.md); "Kept clear of" names the
nearest other lab and how this one differs, "Lab N" being a lab of this same
list.

The slug (the `#/<slug>` route and the folder in `src/labs/`) is kept for the
lab in every series. `tests/site.test.ts` checks that no two labs share one
and that a lab built has the number, the slug and the title it has here. If
one has to change, change it in this list in all six physics repos.

| Lab | Slug | Title | Apparatus | Experiment | Universities | Based on | Kept clear of |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | `photoelectric-effect` | Photoelectric effect | vacuum photocell | Stopping voltage against frequency; h/e and the work function | Photoelectric effect (23) | 1, 5, 10, 12, 14, 19, 41, 42, 47, 51, 62, 64, 68–70, 81, 87, 89, 90, 115, 120, 127, 128 | Lab 4 Black-body spectrum and Lab 9 Bragg reflection (h by other ways) |
| 2 | `millikan-experiment` | Millikan experiment | oil drops | Rise and fall of charged oil drops; the elementary charge | Elementary charge (15) | 1, 5, 27, 42, 47, 51, 62, 66, 69, 70, 73, 83, 103, 127, 128 | Electricity and Magnetism Lab 24 Charge-to-mass ratio (e/m); General Chemistry Lab 24 (Faraday constant) |
| 3 | `thermionic-emission` | Thermionic emission | vacuum diode | Saturation current of a tungsten filament against temperature; work function; current limited by space charge | Thermionic emission (3), elective | 7, 58, 68 | Lab 1 Photoelectric effect (electrons freed by light), Lab 4 Black-body spectrum (light of the filament) |
| 4 | `black-body-spectrum` | Black-body spectrum | lamp and prism | Spectrum of a lamp filament at several temperatures; Planck's law, Wien's shift | Planck's radiation law (6) | 6, 41, 75, 115, 120, 127 | Waves, Optics and Thermodynamics Lab 25 Thermal radiation (total power) |
| 5 | `atomic-spectra` | Atomic spectra | sodium and helium | Series of sodium and helium with a grating spectrometer; quantum defects, term schemes | Atomic spectra (not hydrogen alone) (17) | 1, 5, 6, 27, 42, 48, 55, 64, 66, 67, 83, 87, 90, 101, 114–116, 120, 127 | General Chemistry Lab 8 (hydrogen lines and the Rydberg constant): no hydrogen here |
| 6 | `isotope-shift` | Isotope shift | hydrogen and deuterium | Splitting of the Balmer lines of a hydrogen–deuterium lamp; ratio of nuclear masses | Hydrogen–deuterium shift (4), elective | 89, 91, 103, 129 | General Chemistry Lab 8 (hydrogen alone, 0.5 nm resolution) |
| 7 | `quantum-analogue` | Quantum analogue | sound in a sphere | Sound modes of a spherical cavity and a chain of tubes; model of an atom and a solid | Acoustic model of the atom (7) | 8, 23, 24, 36, 51, 57, 120 | Physical Chemistry I Lab 17 (particle in a box from dye spectra) |
| 8 | `electron-diffraction` | Electron diffraction | graphite foil | Ring radius from graphite against voltage; de Broglie wavelength, lattice spacings | Electron diffraction (12) | 1, 7, 12, 19, 41, 42, 50, 77, 83, 90, 127, 129 | Lab 9 Bragg reflection (X-rays), Inorganic Chemistry Lab 13 (powder X-rays) |
| 9 | `bragg-reflection` | Bragg reflection | X-ray tube, LiF crystal | Spectrum of an X-ray tube with a LiF crystal; lattice constant and h from the edge | X-ray diffraction and spectra (27) | 1, 3, 6, 7, 12, 19, 21, 22, 24, 27, 30, 31, 35, 42, 46, 49, 51, 52, 55–57, 63, 66–68, 73, 83, 87, 89, 100, 125 | Inorganic Chemistry Labs 13 and 18 (powder patterns to identify solids) |
| 10 | `x-ray-absorption` | X-ray absorption | foils, tomography | Transmission of foils against thickness, element and energy; absorption edges; a simple object rebuilt from its shadows | X-ray absorption and tomography (5) | 1, 8, 21, 31, 63 | Lab 19 Beta and gamma absorption (nuclear sources) |
| 11 | `radiation-dose` | Radiation dose | ionisation chamber | Ion current of an air chamber in an X-ray beam against chamber voltage, tube voltage, tube current and distance; dose rate | Dosimetry (7) | 1, 8, 16, 27, 45, 54, 60 | Lab 10 X-ray absorption (foils in the beam) |
| 12 | `moseleys-law` | Moseley's law | X-ray fluorescence | Kα lines of metals by X-ray fluorescence; √E against atomic number; an unknown alloy | X-ray fluorescence (5) | 45, 49, 68, 100, 129 | General Chemistry Lab 21 (metals by atomic absorption) |
| 13 | `zeeman-effect` | Zeeman effect | cadmium lamp, etalon | Splitting of the red cadmium line in a magnet, by Fabry–Pérot etalon; Bohr magneton | Zeeman effect (16) | 7, 11, 19, 27, 46, 51, 52, 55, 63, 67, 68, 83, 125, 127, 129, 132 | Physical Chemistry III Lab 14 (Stark effect of OCS) |
| 14 | `electron-spin-resonance` | Electron spin resonance | DPPH | Resonance field of DPPH against radio frequency; g factor and line width | Electron spin resonance (10) | 3, 23, 27, 42, 46, 67, 68, 73, 115, 120 | Physical Chemistry II Lab 12 (tumbling of TEMPO): DPPH is only the field marker there |
| 15 | `counting-statistics` | Counting statistics | Geiger counter | Counter plateau; spread of repeated counts against Poisson and Gauss; dead time | Counting statistics (11) | 1, 10, 22, 43, 49, 60, 70, 83, 89, 128, 129 | Mechanics Lab 1 Measurement errors (continuous readings) |
| 16 | `natural-radioactivity` | Natural radioactivity | radon on a filter | Radon daughters drawn on a filter; activity of potassium salt, rock and room air | Natural radioactivity (6) | 19, 31, 41, 51, 58, 68 | Lab 17 Half-life (a made nuclide) |
| 17 | `half-life` | Half-life | activated silver foil | Decay of silver or indium activated by neutrons; two half-lives in one curve | Radioactive decay, half-life (8) | 4, 6, 42, 49, 60, 69, 75, 83 | Advanced Physics Lab 27 Neutrons (the neutrons themselves) |
| 18 | `alpha-range` | Alpha range | alpha source in air | Energy of alpha particles against air pressure; range and stopping power | Alpha particles (7) | 1, 11, 42, 52, 68, 69, 108 | Lab 23 Rutherford scattering (deflection, not loss) |
| 19 | `beta-gamma-absorption` | Beta and gamma absorption | absorber plates | Count rate behind aluminium and lead; range of betas, half-thickness, inverse square law | Absorption of nuclear radiation (9) | 1, 12, 27, 43, 49, 60, 68, 72, 104 | Lab 10 X-ray absorption (X-ray tube) |
| 20 | `gamma-spectroscopy` | Gamma spectroscopy | scintillation counter | Energy scale of a scintillation counter; an unknown source and its activity | Gamma spectroscopy (16) | 3, 4, 7, 11, 14, 22, 31, 36, 45, 50, 67–69, 101, 103, 108 | Lab 21 Compton scattering (energy against angle) |
| 21 | `compton-scattering` | Compton scattering | caesium source | Energy and rate of 662 keV gammas scattered by a rod against angle | Compton effect (18) | 1, 3, 6, 15, 22, 24, 45, 55, 68, 77, 89, 100, 101, 104, 111, 125, 129, 132 | Lab 20 Gamma spectroscopy (no scattering angle) |
| 22 | `fast-electrons` | Fast electrons | magnetic spectrometer | Beta spectrum in a magnetic spectrometer; momentum against energy, relativity put to the test | Beta spectrum, relativistic electrons (11) | 1, 11, 24, 42, 62, 65, 73, 86, 89, 91, 132 | Electricity and Magnetism Lab 24 Charge-to-mass ratio (slow electrons) |
| 23 | `rutherford-scattering` | Rutherford scattering | gold foil | Rate of alphas behind a gold foil against angle; atomic number | Rutherford scattering (9) | 12, 16, 45, 68, 69, 89, 91, 101, 111 | Lab 18 Alpha range (energy loss) |
