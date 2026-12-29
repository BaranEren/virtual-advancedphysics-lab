# The labs of Introductory Physics Lab II: Electricity and Magnetism

The labs of BaranEren/virtual-electromagnetism-lab (series id `phys-em`), as
Baran approved them on 29 December 2026. They will be on one website with the
labs here, so no lab here may repeat one of them: not the same system measured
for the same result. The list holds all 27 labs, built or not.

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
| 1 | `electrostatics` | Electrostatics | Faraday pail | Charge by friction, contact and induction, read with an electrometer and a Faraday pail | Electric charge, charging (7) | 81, 90, 98, 114, 118, 122, 130 | Lab 2 Coulomb's law (force, not charge) |
| 2 | `coulombs-law` | Coulomb's law | torsion balance | Force between two charged spheres against distance and charge on a torsion balance | Force between charges (5) | 1, 42, 69, 81, 124 | Mechanics Lab 23 Gravitational constant (the same balance for masses) |
| 3 | `field-mapping` | Field mapping | electrolytic tank | Equipotentials between electrodes in a water tank; field lines drawn from them | Equipotentials and field lines (16) | 26, 40, 51, 79, 81, 87, 88, 90, 98, 106, 114, 116, 118, 122, 124, 130 | Lab 15 Fields of coils (magnetic field) |
| 4 | `capacitors` | Capacitors | plate capacitor | Capacitance of a plate capacitor against gap and area; permittivity of glass and plastics | Capacitance and dielectrics (12) | 1, 2, 26, 42, 51, 69, 81, 90, 98, 106, 118, 122, 130 | Physical Chemistry II Lab 7 (permittivity of solutions for a dipole moment) |
| 5 | `ohms-law` | Ohm's law | wires, lamp and meters | Current against voltage for wires and a lamp; resistivity from length and diameter | Ohm's law, resistivity (17) | 6, 43, 47, 64, 72, 76, 81, 87, 88, 90, 98, 106, 114, 116, 118, 122, 124 | Electronics Lab 3 Diodes (curve of a junction) |
| 6 | `kirchhoffs-laws` | Kirchhoff's laws | resistor network | Currents and voltages in a network with two sources, measured and calculated | DC circuits (15) | 1, 6, 32, 45, 62, 76, 79, 81, 88, 98, 106, 114, 116, 118, 124 | Electronics Lab 1 Voltage dividers (loading and equivalent sources) |
| 7 | `wheatstone-bridge` | Wheatstone bridge | slide wire | Unknown resistors by a null reading on a slide-wire bridge; sensitivity | Wheatstone bridge (9) | 1, 9, 29, 40, 43, 51, 76, 87, 122 | Lab 5 Ohm's law (resistance from two meters) |
| 8 | `temperature-coefficient` | Temperature coefficient | wires, thermistor | Resistance of platinum, copper and a thermistor from 0 to 100 °C | Resistance against temperature (7) | 6, 22, 24, 26, 40, 42, 68, 71 | Advanced Physics Lab 1 Hall effect (germanium and its band gap) |
| 9 | `oscilloscope` | The oscilloscope | signal generator | Period, amplitude, phase and trigger; Lissajous figures; an unknown signal | Oscilloscope (18) | 6, 13, 29, 40, 43, 47, 51, 58, 61, 79, 87, 88, 98, 104, 106, 126, 129–131 | The chemistry series and Electronics Lab 1 Voltage dividers use a scope or meter only as a tool |
| 10 | `rc-circuits` | RC circuits | charge, discharge | Charge and discharge of a capacitor against R and C; time constant | RC circuit in time (21) | 2, 6, 12, 32, 40, 43, 76, 79, 81, 87, 90, 95, 98, 112, 114, 117–119, 121, 126, 130 | Electronics Lab 2 RC filters (the same parts against frequency) |
| 11 | `inductance` | Inductance | RL circuit | Rise of the current in a coil; L of an air coil and of one with a core | Coil, RL circuit (8) | 1, 2, 6, 42, 90, 98, 106, 117, 126 | Lab 19 Induction (voltage from a moving magnet) |
| 12 | `ac-impedance` | AC impedance | phasors, two-channel scope | Impedance and phase of a coil and a capacitor against frequency; true power | Alternating current, impedance (14) | 1, 5, 9, 20, 32, 45, 49, 61, 62, 64, 72, 85, 95, 121 | Electronics Lab 2 RC filters (transfer function) |
| 13 | `series-resonance` | Series resonance | RLC circuit | Current and phase of an RLC circuit against frequency; quality factor | RLC resonance (18) | 1, 2, 6, 12, 32, 40, 42, 49, 51, 58, 66, 90, 106, 117, 119, 120, 122, 126, 130 | Mechanics Lab 19 Forced oscillations (mechanical) |
| 14 | `damped-oscillations` | Damped oscillations | RLC circuit, step | Ringing of an RLC circuit after a step; damping, critical resistance | Free oscillation of an RLC circuit (4), elective | 1, 51, 106, 109 | Lab 13 Series resonance (steady drive) |
| 15 | `coil-fields` | Fields of coils | Hall probe | Field of a loop, a solenoid and a Helmholtz pair along the axis, by Hall probe | Magnetic field of currents (10) | 6, 26, 40, 45, 51, 69, 79, 90, 106, 122 | Advanced Physics Lab 1 Hall effect (the probe's own physics) |
| 16 | `earths-magnetic-field` | Earth's magnetic field | earth inductor | Horizontal and vertical field from an earth inductor and a compass in a coil | Earth's magnetic field (8) | 1, 26, 40, 51, 69, 114, 116, 122 | Advanced Physics Lab 12 Optical pumping (field from a resonance) |
| 17 | `force-on-a-current` | Force on a current | current balance | Force on a wire frame between magnets against current, length and angle | Force on a conductor (8) | 40, 51, 58, 79, 81, 88, 114, 118 | Lab 24 Charge-to-mass ratio (free electrons) |
| 18 | `magnetic-moment` | Magnetic moment | magnet in a coil field | Torque on a magnet and on a current loop in a Helmholtz field | Magnetic dipole moment (4), elective | 40, 64, 73, 98 | Lab 17 Force on a current (straight wire) |
| 19 | `induction` | Induction | moving magnet, coils | Voltage pulse of a coil against flux, turns and speed of a magnet | Faraday's law of induction (13) | 1, 5, 40, 45, 49, 58, 69, 81, 90, 98, 118, 122, 130 | Lab 11 Inductance (self-induction) |
| 20 | `transformer` | Transformer | iron core, two coils | Voltage and current ratio with and without load; losses and efficiency | Transformer (7) | 1, 9, 26, 32, 58, 69, 122 | Lab 19 Induction (one coil) |
| 21 | `hysteresis` | Hysteresis | iron ring core | B against H of soft iron and steel on the oscilloscope; remanence, coercivity, loss | Ferromagnetic hysteresis (9) | 6, 9, 13, 32, 42, 51, 60, 66, 70 | Lab 22 Magnetic susceptibility (weakly magnetic bodies, by force) |
| 22 | `magnetic-susceptibility` | Magnetic susceptibility | Gouy balance | Force on bismuth, aluminium and a manganese solution in a field gradient | Para- and diamagnetism (6) | 26, 51, 58, 68, 73, 91 | Inorganic Chemistry Labs 6 and 11 (magnetic balance for unpaired electrons of complexes) |
| 23 | `electron-deflection` | Electron deflection | cathode-ray tube | Deflection of a beam against plate voltage, accelerating voltage and coil current | Electrons in electric and magnetic fields (7) | 9, 27, 32, 43, 58, 106, 124 | Lab 24 Charge-to-mass ratio (e/m from a circle) |
| 24 | `charge-to-mass-ratio` | Charge-to-mass ratio | fine-beam tube | Radius of an electron circle against field and voltage; e/m | e/m of the electron (27) | 1, 5, 6, 12, 13, 29, 41, 42, 45, 46, 51, 58, 62, 64, 66, 69, 79, 81, 83, 87, 88, 90, 106, 122, 127, 128, 130 | Modern Physics Lab 2 Millikan experiment (e alone), Modern Physics Lab 22 Fast electrons (relativistic) |
| 25 | `thermoelectricity` | Thermoelectricity | Peltier element | Seebeck voltage of thermocouples; Peltier element as cooler and as generator | Seebeck and Peltier effects (11) | 10, 23, 25, 39, 42, 45, 51, 58, 68, 69, 73 | Waves, Optics and Thermodynamics Lab 28 Stirling engine (heat engine with a gas) |
| 26 | `solar-cell` | Solar cell | halogen lamp | Current–voltage curve against light and temperature; fill factor, efficiency | Solar cell (8) | 1, 3, 19, 24, 31, 42, 58, 64 | Electronics Lab 3 Diodes (dark curve), Electronics Lab 20 Optical link (signals) |
| 27 | `fuel-cell` | Fuel cell | hydrogen and oxygen | Current–voltage curve and power of a hydrogen–oxygen cell fed by an electrolyser; efficiency of both from the gas used | Fuel cell (4), elective | 29, 45, 56, 66 | General Chemistry Lab 24 (Faraday constant from electrolysis): here the result is power and efficiency |
