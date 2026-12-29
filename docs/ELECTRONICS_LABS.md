# The labs of Electronics Lab

The labs of BaranEren/virtual-electronics-lab (series id `phys-elec`), as
Baran approved them on 29 December 2026. They will be on one website with the
labs here, so no lab here may repeat one of them: not the same system measured
for the same result. The list holds all 21 labs, built or not.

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
| 1 | `voltage-dividers` | Voltage dividers | Thévenin equivalents | Loaded and unloaded dividers, output resistance, Thévenin's theorem; what a meter does to a circuit | Sources, dividers and meters (20) | 6, 9, 26, 40, 43, 61, 64, 76, 85, 95, 99, 102, 105, 107, 110, 117, 119, 121, 126, 129 | Electricity and Magnetism Lab 6 Kirchhoff's laws (currents in a network); General Chemistry Lab 23 (lemon battery) |
| 2 | `rc-filters` | RC filters | Bode plot | Gain and phase of low-, high- and band-pass filters against frequency | Passive filters (11) | 6, 29, 45, 61, 69, 76, 85, 99, 105, 110, 117 | Electricity and Magnetism Lab 10 RC circuits (in time) |
| 3 | `diodes` | Diodes | curve and clippers | Curves of silicon, Schottky and Zener diodes and LEDs; clippers | Diode characteristics and circuits (23) | 1, 6, 12, 14, 21, 34, 40, 42, 51, 61, 62, 76, 82, 90, 99, 102, 107, 110, 112, 117, 119, 121, 129 | Electricity and Magnetism Lab 26 Solar cell (junction in light) |
| 4 | `dc-power-supply` | DC power supply | rectifier, regulator | Rectifier bridge, smoothing, ripple against load, Zener and integrated regulator | Rectifier and power supply (7) | 2, 9, 68, 76, 85, 95, 99 | Lab 3 Diodes (single diode), Electricity and Magnetism Lab 20 Transformer |
| 5 | `transistor-amplifier` | Transistor amplifier | common emitter | Curves of a bipolar transistor; emitter follower and common-emitter stage; gain, distortion | Bipolar transistor (23) | 1, 2, 5, 12, 29, 34, 40, 42, 53, 61, 76, 82, 85, 95, 99, 105, 107, 110, 112, 117, 119, 121, 129, 131 | Lab 6 Field-effect transistor, Lab 7 Operational amplifier |
| 6 | `field-effect-transistor` | Field-effect transistor | JFET, MOSFET | Curves of a JFET and a MOSFET; current source, switch, follower | Field-effect transistor (8) | 2, 6, 82, 102, 107, 112, 119, 121 | Lab 5 Transistor amplifier (bipolar) |
| 7 | `operational-amplifier` | Operational amplifier | gain, bandwidth | Inverting, non-inverting and summing amplifier; gain against bandwidth, slew rate | Operational amplifier (26) | 2, 23, 34, 40, 42, 44, 49, 50, 53, 73, 76, 82, 85, 95, 99, 102, 105, 107, 110, 112, 117, 119, 121, 126, 129, 131 | Lab 8 Integrator (feedback with a capacitor) |
| 8 | `integrator` | Integrator | op-amp, active filter | Integrator, differentiator and Sallen–Key filter; offset and drift | Second op-amp lab, active filters (11) | 34, 76, 95, 102, 105, 107, 110, 117, 119, 121, 129 | Lab 2 RC filters (passive) |
| 9 | `schmitt-trigger` | Schmitt trigger | comparator | Comparator with and without positive feedback; thresholds, a noisy signal cleaned | Comparator, positive feedback (6) | 44, 85, 107, 110, 119, 129 | Lab 10 Oscillators (feedback that never settles) |
| 10 | `oscillators` | Oscillators | 555 timer, Wien bridge | Astable 555 timer and Wien bridge; frequency, start-up, distortion | Oscillators and timers (9) | 6, 44, 76, 102, 107, 112, 121, 129, 131 | Advanced Physics Lab 24 Chaos (a circuit that never repeats) |
| 11 | `logic-gates` | Logic gates | combinational circuits | Truth tables, adder and decoder from NAND gates; levels and delay | Digital logic (21) | 2, 13, 34, 42, 44, 62, 68, 76, 82, 85, 99, 102, 105, 107, 110, 112, 117, 119, 126, 129, 131 | Lab 12 Counters (circuits with memory) |
| 12 | `counters` | Counters | flip-flops | Latch, D and JK flip-flops; ripple and decade counter, shift register, display | Flip-flops and counters (8) | 18, 44, 76, 82, 85, 107, 119, 129 | Lab 11 Logic gates (no memory) |
| 13 | `ad-conversion` | A/D conversion | ADC and DAC | Ladder DAC and successive approximation ADC; resolution, linearity | ADC and DAC (5) | 68, 76, 102, 129, 131 | Lab 14 Data acquisition (sampling in time) |
| 14 | `data-acquisition` | Data acquisition | sampling, aliasing | Sampling rate, aliasing, averaging and resolution of a digitised signal | Data acquisition, signal processing (11) | 6, 11, 14, 22, 53, 54, 76, 78, 82, 102, 126 | Lab 13 A/D conversion (one value), Lab 15 Fourier analysis (what a spectrum shows) |
| 15 | `fourier-analysis` | Fourier analysis | square wave, sound, AM | Harmonics of square and triangle waves, beats of two tuning forks and sidebands of a modulated carrier in measured spectra | Spectra of signals and sounds (6) | 2, 6, 42, 62, 68, 70 | Lab 14 Data acquisition (sampling itself), Waves, Optics and Thermodynamics Lab 1 Standing waves (modes of a string) |
| 16 | `microcontroller` | Microcontroller | sensor and PWM | Program that reads a light sensor and sets the speed of a motor by pulse width | Microcontroller (9) | 22, 23, 34, 44, 105, 112, 119, 121, 129 | Lab 12 Counters (logic without a program) |
| 17 | `sensors` | Sensors | strain gauge, sonic ranger | Strain gauge in a bridge with an instrumentation amplifier, calibrated as a balance; distance from ultrasonic echoes | Sensors and transducers (6) | 40, 51, 76, 82, 112, 129 | Electricity and Magnetism Lab 7 Wheatstone bridge (resistance by a null reading), Waves, Optics and Thermodynamics Lab 3 Ultrasound (sound in liquids) |
| 18 | `feedback-control` | Feedback control | PID heater | Heater held at a set temperature by on–off, proportional and PID control; overshoot and steady error | Feedback control (4), elective | 68, 102, 119, 121 | Lab 16 Microcontroller (a program without feedback) |
| 19 | `coaxial-cable` | Coaxial cable | pulse reflections | Pulse reflections from open, short and matched ends; speed, impedance, damping | Transmission lines (9) | 2, 13, 18, 26, 34, 60, 109, 121, 131 | Electricity and Magnetism Lab 12 AC impedance (parts smaller than the wavelength) |
| 20 | `optical-link` | Optical link | LED and photodiode | LED driver and photodiode amplifier; sound sent over light; speed against gain | LEDs and photodiodes (6) | 23, 55, 76, 85, 105, 112 | Electricity and Magnetism Lab 26 Solar cell (power), Lab 21 Lock-in amplifier |
| 21 | `lock-in-amplifier` | Lock-in amplifier | signal below noise | Weak light signal below noise recovered with a reference; time constant, phase | Lock-in detection (8) | 16, 18, 21, 53, 109, 110, 129, 131 | Advanced Physics Lab 23 Noise (noise as the result); Physical Chemistry III Lab 14 (lock-in as a tool) |
