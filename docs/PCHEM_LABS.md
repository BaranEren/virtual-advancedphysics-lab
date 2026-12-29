# The physical chemistry I labs

The physics labs will share one website with the labs of the physical
chemistry repo (BaranEren/virtual-pchem-lab), Physical Chemistry Lab I. No
physics lab may repeat one of them. A physics lab can copy an engine from that
repo, such as an instrument model (see [ENGINES.md](ENGINES.md)). But it must
not run the same experiment, which means the same system measured for the same
result.

Many of these labs are close to physics: calorimeters with an electrical
heater (Labs 4 and 10), conductivity (Lab 5), polarimetry of sugar (Labs 6 and
6b), the voltage of a cell (Labs 7, 26 and 26b), the vapour pressure of a
liquid (Lab 9), a capillary viscometer (Lab 12), the critical point (Lab 20),
transference numbers (Lab 21), the Franck–Hertz experiment (Lab 23) and the
particle in a box from dye spectra (Lab 17). Check them first.

Their slugs (the `#/<slug>` routes) are taken. `tests/site.test.ts` fails if a
lab here uses one of them, and checks that this table lists the same slugs as
the test. The table is as of that repo's commit 7e8e8b3 (28 December 2026),
with its 32 labs. The experiment is each lab's title with its technique line,
and the last column is its home-page card.

Labs 2b, 6b, 18b and 26b are four more labs, matched to the practicals of the
University of Zaragoza and numbered after the lab each one varies.

| Lab | Slug | Experiment (technique) | What students do and find |
| --- | --- | --- | --- |
| 1 | `crystal-violet` | Kinetics of crystal violet fading (UV-Vis spectrophotometry) | Prepare solutions with real glassware, follow the reaction with a spectrophotometer and find the rate law, the rate constant and the activation energy. |
| 2 | `indicator-pka` | pKa of bromocresol green (UV-Vis spectrophotometry and pH) | Calibrate a pH meter, make up the indicator in a series of acetate buffers, measure pH and absorbance and find the pKa of the indicator. |
| 2b | `methoxyphenol-pka` | UV spectrum and pKa of p-methoxyphenol (UV spectrophotometry) | Make up borate buffers, record the UV spectrum of p-methoxyphenol in acid, in base and in each buffer, find its pKa from the halfway absorbance and estimate the pKa of its excited state. |
| 3 | `titration` | Potentiometric titration of a weak acid (pH meter and burette) | Standardise NaOH against KHP, titrate an unknown weak acid while following the pH and find its concentration and pKa from the titration curve. |
| 4 | `calorimetry` | Solution calorimetry (Coffee-cup calorimeter) | Calibrate a calorimeter with an electrical heater, then measure the heat of neutralisation of HCl and NaOH and the heat of solution of a salt from temperature-time curves. |
| 5 | `conductivity` | Conductivity of strong and weak electrolytes (Conductivity meter) | Calibrate a conductivity cell, measure dilution series of salts, hydrochloric acid and acetic acid, and find limiting molar conductivities and the dissociation constant of acetic acid. |
| 6 | `sucrose` | Inversion of sucrose (Polarimetry) | Follow the acid-catalysed hydrolysis of sucrose with a half-shade polarimeter and find the rate constant, its dependence on the acid and the activation energy. |
| 6b | `sucrose-room` | Inversion of sucrose at room temperature (Polarimetry) | Read a sucrose blank, mix the sucrose with hydrochloric acid and follow the inversion with a half-shade polarimeter at room temperature until the reading stops changing, then find the rate constant from a straight line plot. |
| 7 | `emf` | EMF of a galvanic cell (Voltmeter and thermostat) | Build a Daniell cell from weighed zinc and copper sulfate, check its concentration dependence and measure its voltage between 15 and 45 °C to find ΔG, ΔS and ΔH of the cell reaction. |
| 8 | `cryoscopy` | Freezing point depression (Freezing point apparatus) | Record cooling curves of water and aqueous solutions in a Beckmann apparatus, find the cryoscopic constant of water, the molar mass of an unknown and the van 't Hoff factor of sodium chloride. |
| 9 | `vapour-pressure` | Vapour pressure of a liquid (Vacuum apparatus) | Leak-test a vacuum apparatus, degas a liquid and measure its vapour pressure between 10 and 40 °C to find its enthalpy and entropy of vaporisation and its normal boiling point. |
| 10 | `bomb-calorimetry` | Heat of combustion (Bomb calorimeter) | Calibrate an oxygen bomb calorimeter with benzoic acid, burn an organic solid in it and find its energy and enthalpy of combustion and its enthalpy of formation. |
| 11 | `partial-molar-volume` | Partial molar volumes (Density meter) | Weigh out ethanol–water mixtures, measure their densities with an oscillating U-tube density meter and find the excess volume of mixing and the partial molar volumes of ethanol and water. |
| 12 | `viscosity` | Viscosity of polymer solutions (Ubbelohde viscometer) | Dissolve polystyrene in toluene, time the flow of the solution through an Ubbelohde viscometer as you dilute it step by step, and find the intrinsic viscosity and the molar mass of the polymer. |
| 13 | `boiling-diagram` | Boiling diagram of a binary mixture (Still and Abbe refractometer) | Boil mixtures of ethanol and cyclohexane in a small still, find the compositions of the liquid and the vapour with a refractometer, and draw the boiling diagram with its azeotrope. |
| 14 | `saponification` | Saponification of ethyl acetate (Conductivity meter and thermostat) | Mix sodium hydroxide and ethyl acetate in a thermostatted vessel, log the conductivity as the reaction runs at three temperatures, and find the second-order rate constant and the activation energy. |
| 15 | `melting-diagram` | Melting diagram of a binary mixture (Cooling curves with a data logger) | Weigh mixtures of naphthalene and biphenyl, record the cooling curve of each melt, and find the eutectic and the enthalpies of fusion from the melting diagram. |
| 16 | `partition` | Partition coefficient (Shaker bath and two-phase titration) | Shake benzoic acid with toluene and water until it has shared itself out, titrate both layers with sodium hydroxide, and find the partition coefficient and how strongly the acid pairs up in toluene. |
| 17 | `conjugated-dyes` | Absorption spectra of conjugated dyes (UV-Vis spectrophotometry) | Check a spectrophotometer's wavelength scale with a holmium filter, record the spectra of four cyanine dyes whose chain grows step by step, and test the particle-in-a-box model on their colours and intensities. |
| 18 | `enzyme-kinetics` | Enzyme kinetics of urease (Conductivity meter and burettes) | Follow the hydrolysis of urea by urease from jack beans through the conductivity, measure initial rates over a range of urea concentrations with and without boric acid, and find the Michaelis constant, the maximum rate and the inhibition constant. |
| 18b | `urease-conductivity` | Urease kinetics by conductivity (Conductivity meter) | Make seven urea solutions from 1.6 % down to 0.0125 %, follow the hydrolysis by urease at 30 °C through the conductivity, find the initial rate of each run and the urea concentration where it is highest. |
| 19 | `borax-solubility` | Solubility of borax (Thermostatted vessel and titration) | Saturate water with borax, cool it step by step from 50 to 25 °C, titrate weighed samples of the clear solution with hydrochloric acid, and find the enthalpy and entropy of solution from a van 't Hoff plot. |
| 20 | `critical-point` | Critical point of sulfur hexafluoride (Critical point apparatus) | Calibrate a glass pressure cell with air, compress sulfur hexafluoride along four isotherms, watch it condense and the meniscus vanish at the critical point, and find the vapour pressure curve, the enthalpy of vaporisation and the critical constants. |
| 21 | `transference` | Transference numbers of hydrochloric acid (Hittorf cell and copper coulometer) | Pass a current through hydrochloric acid in a three-compartment Hittorf cell with a copper coulometer in series, weigh and titrate each compartment afterwards, and find the share of the current the hydrogen and the chloride ions carry, and their mobilities. |
| 22 | `n2o4-equilibrium` | Dissociation of dinitrogen tetroxide (Glass spiral gauge and oven) | Fill an evacuated glass bulb with N₂O₄, heat it step by step from 25 to 145 °C and null a glass spiral gauge at each step, and find the degree of dissociation, the equilibrium constant and the enthalpy and entropy of N₂O₄ ⇌ 2 NO₂. |
| 23 | `franck-hertz` | Franck–Hertz experiment with mercury (Franck–Hertz tube, oven and data logger) | Calibrate a data logger against a multimeter, record the current through a mercury Franck–Hertz tube as the accelerating voltage rises at four temperatures, mark the dips, and find the excitation energy of mercury, the mean free path of the electrons and the contact potential of the tube. |
| 24 | `iodine-clock` | Iodine clock (Thermostat bath, burettes and stopwatch) | Time the sudden blue of potassium iodide and peroxodisulfate mixtures with thiosulfate and starch, find the orders in iodide and in peroxodisulfate and the rate constant at constant ionic strength, see the salt effect, and find the activation energy from runs between 15 and 40 °C. |
| 25 | `three-component` | Three-component diagram (Burettes, separating flasks and titration) | Titrate mixtures of water, acetic acid and chloroform to their cloud points, shake three mixtures until they split into two layers, titrate the acid in each layer, and draw the binodal, the tie lines and the plait point in the triangle. |
| 26 | `activity` | Activity coefficients from EMF (Hydrogen and Ag/AgCl electrodes, voltmeter) | Make up hydrochloric acid solutions by weight, measure the voltage of a cell without liquid junction in each, extrapolate to the standard potential of the silver–silver chloride electrode and find the activity coefficients of HCl. |
| 26b | `emf-cells` | EMF of cells and a potentiometric titration (Quinhydrone and Ag/AgCl electrodes, multimeter, burette) | Build six cells from quinhydrone and silver–silver chloride electrodes in 0.1 M and 0.01 M hydrochloric acid, find the ratio of the activity coefficients and the transference numbers of H⁺ and Cl⁻ from their EMFs, and titrate the acid with a quinhydrone electrode. |
| 27 | `iodination` | Iodination of acetone (UV-Vis spectrophotometry) | Follow the brown of iodine fading as acetone takes it up in acid, and find the orders in acetone, acid and iodine, the rate constant, the activation energy from runs at four temperatures and the isotope effect of acetone-d₆. |
| 28 | `structure-optimisation` | Structure optimisation (Quantum chemistry on a computing cluster) | Build small molecules, send Hartree–Fock and MP2 jobs to the cluster’s queue, and compare the optimised structures and vibrations with experiment as the basis set grows. Find the barriers of the inversion of ammonia and the rotation of ethane. |
