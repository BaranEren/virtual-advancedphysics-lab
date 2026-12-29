# The labs of Advanced Physics Lab

The labs of this repo, as Baran approved them on 29 December 2026: up to 28,
in the suggested order. Approving the list was not a request to build: each
lab waits until he asks for it.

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
| 1 | `hall-effect` | Hall effect | germanium | Hall voltage and conductivity of n- and p-germanium from 300 to 440 K; carriers, mobility, band gap | Hall effect in semiconductors (22) | 1, 3, 5, 12, 15, 19, 23, 40, 52, 55, 57, 62, 66, 68, 69, 73, 75, 100, 101, 115, 125, 129 | Electricity and Magnetism Lab 8 Temperature coefficient (metals, thermistor), Electricity and Magnetism Lab 15 Fields of coils |
| 2 | `superconductivity` | Superconductivity | helium cryostat | Resistance of lead, tin or niobium in liquid helium; critical temperature and field | Superconductivity (17) | 3, 7, 16, 24, 27, 50, 56, 62, 67, 68, 71, 75, 86, 89, 100, 108, 111, 129 | Inorganic Chemistry Lab 13 (YBa₂Cu₃O₇ made; floating magnet) |
| 3 | `josephson-effect` | Josephson effect | SQUID | Curve of a Josephson junction and SQUID against flux; flux quantum | Josephson effect, SQUID (9) | 3, 7, 31, 52, 56, 67, 68, 75, 101 | Lab 2 Superconductivity (no junction) |
| 4 | `quantum-hall-effect` | Quantum Hall effect | GaAs at 1.5 K | Plateaus and Shubnikov–de Haas oscillations of a GaAs layer; h/e² | Quantum Hall effect (4), elective | 15, 56, 68, 86 | Lab 1 Hall effect (classical) |
| 5 | `semiconductor-luminescence` | Luminescence | semiconductors | Photo- and electroluminescence of GaAs-type semiconductors from 77 to 300 K; gap against temperature | Semiconductor spectroscopy (6) | 3, 15, 16, 52, 54, 56 | Inorganic Chemistry Lab 14 (CdSe dots by size), Physical Chemistry III Lab 7 (benzil) |
| 6 | `thin-films` | Thin films | vacuum evaporation | Pump-down, leak test and evaporation of a metal film; thickness and resistance | Vacuum technique, thin films (7) | 6, 7, 11, 14, 22, 24, 29, 66, 67 | Physical Chemistry I Lab 9 (vacuum line as a tool) |
| 7 | `tunnelling-microscope` | Tunnelling microscope | graphite | Atoms of graphite and steps of gold; current against distance, work function | Scanning tunnelling microscope (12) | 3, 7, 11, 22, 23, 35, 36, 52, 56, 68, 108, 120 | Lab 8 Force microscope (force, not current) |
| 8 | `force-microscope` | Force microscope | AFM | Heights of a test grating and roughness of a film; force curve of the tip | Atomic force microscope (15) | 3, 7, 8, 11, 16, 23, 31, 52, 56, 63, 67, 68, 73, 101, 108 | Lab 7 Tunnelling microscope |
| 9 | `electron-microscope` | Electron microscope | SEM | Images of a test sample against voltage, spot and detector; elements by X-rays | Electron microscope (SEM or TEM) (8) | 3, 7, 19, 23, 24, 31, 36, 56 | Waves, Optics and Thermodynamics Lab 9 Microscope (light) |
| 10 | `pulsed-nmr` | Pulsed NMR | spin echoes | Free decay, 90° and 180° pulses, spin echo; T₁ and T₂ of glycerol and copper sulfate solutions | Nuclear magnetic resonance (24) | 7, 19, 22, 24, 35, 42, 50, 52, 56, 67, 68, 73, 75, 78, 89, 91, 100, 101, 103, 108, 120, 125, 129, 132 | Analytical Chemistry Lab 8 (aspirin by integration), Physical Chemistry II Lab 11 (exchange line shapes) |
| 11 | `magnetic-resonance-imaging` | Magnetic resonance imaging | gradient coils | Gradients, one- and two-dimensional images of tubes; contrast by T₁ and T₂ | Magnetic resonance imaging (4), elective | 3, 8, 11, 19 | Lab 10 Pulsed NMR (no gradients) |
| 12 | `optical-pumping` | Optical pumping | rubidium vapour | Radio-frequency resonances of ⁸⁵Rb and ⁸⁷Rb; nuclear spins, Earth's field | Optical pumping (13) | 35, 51, 52, 57, 75, 78, 89, 91, 100, 101, 104, 108, 129 | Lab 13 Saturated absorption (optical lines) |
| 13 | `saturated-absorption` | Saturated absorption | rubidium lines | Doppler-free lines of the rubidium D₂ transition; hyperfine splittings | Laser spectroscopy (15) | 8, 11, 15–17, 50, 52, 63, 78, 89, 91, 100, 103, 104, 111 | Physical Chemistry III Lab 3 (water vapour by diode laser), Lab 12 Optical pumping |
| 14 | `magneto-optical-trap` | Magneto-optical trap | cold rubidium | Rubidium atoms cooled and held by laser light; loading curve, number of atoms, temperature | Magneto-optical trap (4), elective | 16, 17, 68, 101 | Lab 13 Saturated absorption (warm vapour), Lab 21 Optical tweezers (microspheres) |
| 15 | `stern-gerlach` | Stern–Gerlach | potassium beam | Splitting of a potassium beam in a field gradient; Bohr magneton | Stern–Gerlach experiment (5) | 19, 22, 68, 77, 132 | Modern Physics Lab 13 Zeeman effect (light), Modern Physics Lab 14 Electron spin resonance |
| 16 | `moessbauer-effect` | Mössbauer effect | iron-57 | Absorption spectra of steel, iron and an iron salt against source speed; hyperfine field | Mössbauer effect (14) | 7, 15, 22, 24, 55, 77, 89, 91, 100, 103, 108, 111, 129, 132 | Inorganic Chemistry Lab 17 (Prussian blue by IR and visible light) |
| 17 | `mass-spectrometer` | Mass spectrometer | quadrupole | Residual gas and the isotopes of noble gases with a quadrupole; resolution | Mass spectrometry, ion traps (8) | 8, 11, 15, 50, 52, 68, 73, 120 | Analytical Chemistry Lab 9 (protein by electrospray), Analytical Chemistry Lab 11 (GC-MS) |
| 18 | `nd-yag-laser` | Nd:YAG laser | diode pumped | Pump absorption, upper-state lifetime, threshold and slope; green light by frequency doubling | Solid-state laser (8) | 3, 7, 22, 23, 27, 54, 56, 68 | Physical Chemistry III Lab 12 (He–Ne laser), Physical Chemistry III Lab 8 (femtosecond pulses) |
| 19 | `entangled-photons` | Entangled photons | Bell inequality | Polarisation correlations of photon pairs; CHSH value above 2 | Entangled photon pairs (9) | 16, 22, 31, 63, 67, 68, 91, 101, 108 | Lab 20 Quantum eraser (one photon's paths) |
| 20 | `quantum-eraser` | Quantum eraser | single photons | Single photons in an interferometer; fringes lost to and regained from path marking | Single-photon interference (5) | 15, 54, 75, 108, 120 | Waves, Optics and Thermodynamics Lab 15 Michelson interferometer, Waves, Optics and Thermodynamics Lab 12 Double slit (bright light) |
| 21 | `optical-tweezers` | Optical tweezers | microspheres | Trap stiffness for a microsphere against laser power, by drag and by power spectrum | Optical tweezers (10) | 15, 17, 31, 51, 58, 67, 86, 89, 91, 101 | Lab 22 Brownian motion (free particles) |
| 22 | `brownian-motion` | Brownian motion | Boltzmann constant | Paths of microspheres in water by video; mean square displacement, Boltzmann constant | Brownian motion (7) | 8, 16, 27, 48, 63, 91, 101 | General Chemistry Lab 28 (Avogadro's number from a film), Lab 23 Noise (Boltzmann constant from a resistor) |
| 23 | `electronic-noise` | Noise | Johnson and shot noise | Johnson noise against resistance and temperature, shot noise against current; k and e | Electronic noise (12) | 21, 22, 35, 49, 51, 68, 89, 103, 111, 120, 129, 131 | Electronics Lab 21 Lock-in amplifier (noise removed) |
| 24 | `chaos` | Chaos | Chua circuit | Period doubling and double scroll of a Chua circuit; bifurcation diagram, Feigenbaum ratio | Nonlinear dynamics (8) | 18, 40, 53, 67, 73, 75, 101, 120 | Physical Chemistry II Lab 9 (Belousov–Zhabotinsky oscillation), Electronics Lab 10 Oscillators |
| 25 | `muon-lifetime` | Muon lifetime | scintillator | Delay between stop and decay of cosmic muons in a scintillator; lifetime | Cosmic-ray muons (18) | 11, 22, 24, 31, 50, 65, 75, 86, 89, 91, 100, 101, 103, 108, 111, 120, 129, 132 | Modern Physics Lab 15 Counting statistics (random counts) |
| 26 | `angular-correlation` | Angular correlation | two gamma detectors | Coincidences of two gammas against angle, from sodium-22 and cobalt-60 | Coincidence, positron annihilation (12) | 3, 7, 15, 22, 24, 31, 63, 68, 100, 104, 108, 111 | Modern Physics Lab 20 Gamma spectroscopy (one detector) |
| 27 | `neutrons` | Neutrons | moderation, activation | Moderation, diffusion length and activation with a howitzer source | Neutron physics (12) | 3, 11, 12, 15, 16, 24, 31, 49, 67, 68, 75, 104 | Modern Physics Lab 17 Half-life (decay of the foil) |
| 28 | `electron-drift` | Electron drift | gas chamber | Arrival time of electrons in a gas-filled chamber against field and gas mixture; drift velocity, gas gain | Drift of electrons, gas detectors (4), elective | 15, 22, 68, 129 | Lab 25 Muon lifetime (cosmic muons too, but their decay) |
