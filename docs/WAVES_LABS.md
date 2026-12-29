# The labs of Waves, Optics and Thermodynamics Lab

The labs of BaranEren/virtual-waves-optics-thermo-lab (series id
`phys-waves`), as Baran approved them on 29 December 2026. They will be on one
website with the labs here, so no lab here may repeat one of them: not the
same system measured for the same result. The list holds all 28 labs, built or
not.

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
| 1 | `standing-waves` | Standing waves | string and vibrator | Modes of a string against tension, length and mass per length | Waves on a string (12) | 1, 10, 25, 37, 51, 58, 64, 81, 90, 94, 96, 122 | Lab 2 Speed of sound (waves in air) |
| 2 | `speed-of-sound` | Speed of sound | resonance tube | Resonances of an air column against frequency and temperature; c in air and CO₂ | Sound in air (13) | 1, 4, 12, 42, 43, 45, 47, 51, 69, 81, 87, 90, 122 | Modern Physics Lab 7 Quantum analogue (sound modes as a model atom) |
| 3 | `ultrasound` | Ultrasound | pulse echo in liquids | Echo time and wavelength in water and brine; absorption; echo from hidden objects | Ultrasound (16) | 1, 6, 8, 10, 23, 36, 43, 45, 46, 51, 58, 60, 62, 66, 68, 120 | Lab 2 Speed of sound (audible sound in gases) |
| 4 | `microwaves` | Microwaves | 3 cm transmitter | Polarisation, standing waves, refraction and a double slit with 3 cm waves | Microwave optics (7) | 6, 42, 46, 58, 60, 103, 127 | Physical Chemistry III Lab 14 (rotational lines of OCS) |
| 5 | `speed-of-light` | Speed of light | rotating mirror | Shift of a laser spot from a rotating mirror; c in air and in water | Speed of light (13) | 1, 6, 12, 13, 42, 45, 46, 60, 69, 125, 128, 129, 132 | Lab 6 Refraction (index from angles) |
| 6 | `refraction` | Refraction | glass block and laser | Angles at a glass block; total reflection; index of glass and water | Law of refraction, refractive index (16) | 6, 9, 26, 43, 45, 58, 64, 69, 87, 88, 90, 98, 106, 116, 118, 122 | Lab 10 Prism spectrometer (index against wavelength) |
| 7 | `thin-lenses` | Thin lenses | optical bench | Focal length by object and image distance, by Bessel's method and by a mirror | Focal length of lenses (31) | 1, 6, 9, 12, 13, 21, 26, 30, 33, 38, 42, 43, 45, 47, 51, 58, 59, 62, 69, 72, 81, 87, 88, 90, 98, 106, 114, 116, 118, 122, 130 | Lab 8 Lens systems (more than one lens) |
| 8 | `lens-systems` | Lens systems | two lenses, aberrations | Principal planes of two lenses; telescope; spherical and chromatic aberration | Lens systems and aberrations (5) | 9, 42, 43, 51, 59 | Lab 7 Thin lenses (one lens) |
| 9 | `microscope` | Microscope | objective and eyepiece | Magnification, scale of the eyepiece and resolution against aperture | Light microscope (14) | 5, 6, 9, 23, 26, 36, 43, 45, 46, 51, 57, 58, 62, 64 | Advanced Physics Lab 8 Force microscope, Advanced Physics Lab 9 Electron microscope (no light) |
| 10 | `prism-spectrometer` | Prism spectrometer | dispersion of glass | Minimum deviation of a glass prism for several lines; dispersion curve | Prism, dispersion (16) | 1, 6, 9, 12, 21, 26, 38, 43, 45–47, 51, 58, 64, 90, 106 | Lab 13 Diffraction grating (wavelength, not index) |
| 11 | `slit-diffraction` | Diffraction at a slit | laser, photodiode | Intensity behind slits and a wire, scanned with a photodiode; slit width | Single slit, Fraunhofer diffraction (20) | 1, 5, 6, 9, 12, 26, 38, 46, 51, 69, 70, 73, 81, 87, 90, 114, 116, 122, 129, 130 | Lab 12 Double slit (interference of two slits) |
| 12 | `double-slit` | Double slit | laser and screen | Fringes of two and more slits; spacing, envelope and missing orders | Double slit (7) | 1, 64, 79, 81, 87, 90, 98 | Advanced Physics Lab 20 Quantum eraser (one photon at a time) |
| 13 | `diffraction-grating` | Diffraction grating | grating spectrometer | Angles of lamp lines in several orders; grating constant, unknown wavelength, resolution | Grating, wavelength of light (16) | 8, 9, 38, 42, 45, 46, 48, 51, 58, 59, 62, 64, 66, 81, 88, 90 | General Chemistry Lab 8 (hand spectroscope, hydrogen lines), Modern Physics Lab 5 Atomic spectra |
| 14 | `newtons-rings` | Newton's rings | lens on a glass plate | Ring diameters in reflected light; radius of a lens and an unknown wavelength | Newton's rings (6) | 1, 6, 9, 38, 42, 64 | Lab 15 Michelson interferometer (two separate beams) |
| 15 | `michelson-interferometer` | Michelson interferometer | laser | Laser wavelength from mirror travel; index of air from its pressure | Interferometry, Michelson interferometer (19) | 1, 3, 26, 30, 36, 42, 48, 51, 58, 62, 64, 66, 67, 73, 78, 79, 87, 89, 103, 129 | Lab 14 Newton's rings (fringes of equal thickness) |
| 16 | `polarisation` | Polarisation | Malus' law, wave plates | Malus' law; half- and quarter-wave plates; elliptical light | Polarised light (17) | 1, 6, 12, 14, 21, 26, 38, 42, 43, 46, 51, 58, 60, 68, 69, 79, 90 | Physical Chemistry I Labs 6 and 6b (rotation by sucrose): no sugar here |
| 17 | `fresnel-equations` | Fresnel equations | Brewster angle | Reflected power of s and p light against angle; Brewster angle | Reflection at glass (7) | 6, 9, 21, 38, 46, 51, 129 | Lab 16 Polarisation (light sent through) |
| 18 | `faraday-rotation` | Faraday rotation | glass rod in a magnet | Turn of the plane of light in flint glass against field and wavelength; Verdet constant | Faraday effect (8) | 23, 41, 42, 51, 67, 73, 75, 129 | Physical Chemistry II Lab 13 (circular dichroism of camphor) |
| 19 | `fourier-optics` | Fourier optics | 4f set-up | Fourier plane of gratings and letters; spatial filters; Abbe's experiment | Fourier and diffractive optics (8) | 6, 23, 36, 38, 48, 51, 53, 66, 68 | Lab 9 Microscope (resolution of an instrument) |
| 20 | `holography` | Holography | film and laser | A reflection hologram exposed and developed; two-exposure fringes of a bent plate | Holography (8) | 7, 24, 27, 51, 53, 67, 68, 73, 129 | Lab 15 Michelson interferometer (no picture stored) |
| 21 | `thermal-expansion` | Thermal expansion | heated rod, dial gauge | Lengthening of brass, steel and glass rods against temperature | Thermal expansion (7) | 1, 25, 33, 64, 87, 90, 122 | Mechanics Lab 21 Young's modulus (length against force) |
| 22 | `latent-heat` | Latent heat | steam and ice | Heat to boil away water and to melt ice, by calorimeter | Latent heat of water (6) | 6, 25, 39, 42, 51, 90 | General Chemistry Lab 7 (metals, sodium acetate), Physical Chemistry I Lab 9 (ΔvapH of organic liquids from vapour pressure) |
| 23 | `heat-from-work` | Heat from work | friction drum, heater | Heat from a friction drum and from an electric heater; joules per kelvin | Mechanical equivalent of heat (7) | 1, 43, 64, 69, 90, 116, 123 | General Chemistry Lab 7 (heat between bodies), Mechanics Lab 9 Energy conservation (no heat) |
| 24 | `heat-conduction` | Heat conduction | heated bar | Temperature along a heated copper and an aluminium bar, steady and in time | Thermal conductivity (7) | 1, 6, 45, 51, 64, 66, 75 | Lab 21 Thermal expansion (length), Lab 25 Thermal radiation (heat by radiation) |
| 25 | `thermal-radiation` | Thermal radiation | Leslie cube, lamp | Radiated power of black, white and polished faces and of a furnace against T⁴ | Stefan–Boltzmann law (7) | 1, 41, 42, 60, 64, 66, 74 | Modern Physics Lab 4 Black-body spectrum (share of each colour) |
| 26 | `dew-point` | Dew point | cooled mirror | Dew on a cooled mirror and a wet-bulb thermometer; relative humidity of the room | Humidity of air (5) | 1, 25, 39, 51, 58 | Physical Chemistry I Lab 9 (vapour pressure of organic liquids) |
| 27 | `adiabatic-exponent` | Adiabatic exponent | oscillating ball | Period of a ball on a gas column (Rüchardt); cp/cv of air, argon and CO₂ | cp/cv of gases (10) | 1, 4, 6, 25, 39, 42, 48, 51, 64, 66 | General Chemistry Lab 6 (absolute zero, molar volume) |
| 28 | `stirling-engine` | Stirling engine | p–V indicator | p–V loop, power and efficiency of a hot-air engine; the same engine driven as a cooler | Hot-air engine, cycles (9) | 1, 39, 42, 48, 51, 58, 66, 69, 73 | Electricity and Magnetism Lab 25 Thermoelectricity (no moving parts) |
