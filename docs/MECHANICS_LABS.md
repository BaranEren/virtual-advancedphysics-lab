# The labs of Introductory Physics Lab I: Mechanics

The labs of BaranEren/virtual-mechanics-lab (series id `phys-mech`), as Baran
approved them on 29 December 2026. They will be on one website with the labs
here, so no lab here may repeat one of them: not the same system measured for
the same result. The list holds all 28 labs, built or not.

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
| 1 | `measurement-errors` | Measurement errors | callipers, stopwatch | Size of a block and a wire with rule, callipers and micrometer; a pendulum timed 100 times; mean, spread and propagated error | Measurement and uncertainty (14) | 6, 10, 12, 51, 58, 62, 69, 84, 97, 98, 113, 118, 122, 123 | General Chemistry Lab 1 (glassware and density): only lengths and times here, no density |
| 2 | `uniform-acceleration` | Uniform acceleration | cart and track | Position and speed of a cart on a track at several tilts; acceleration against sin θ | Motion with constant acceleration (13) | 1, 4, 28, 47, 81, 87, 90, 92, 93, 96, 113, 118, 122 | Lab 6 Newton's second law (acceleration by a measured force) |
| 3 | `free-fall` | Free fall | ball and timer | Fall time of a steel ball against height; g with the release delay fitted | Free fall (10) | 1, 45, 51, 69, 84, 88, 94, 97, 122, 123 | Lab 16 Simple pendulum and Lab 17 Reversible pendulum (g from a period) |
| 4 | `projectile-motion` | Projectile motion | spring launcher | Range of a ball against launch angle and speed; a predicted landing point put to the test | Projectile motion (8) | 81, 84, 90, 93, 94, 113, 118, 122 | Lab 11 Ballistic pendulum (launch speed from momentum) |
| 5 | `adding-forces` | Adding forces | force table | Three and four forces balanced on a ring; components and vector sum | Vectors and equilibrium of forces (11) | 80, 81, 84, 87, 88, 90, 93, 94, 97, 113, 118 | Lab 12 Torque and balance (forces that also turn a body) |
| 6 | `newtons-second-law` | Newton's second law | air track | Acceleration of a glider against the pulling force and against its mass | Newton's second law (16) | 1, 4, 37, 42, 80, 81, 84, 88, 90, 92, 93, 96, 97, 113, 118, 122 | Lab 2 Uniform acceleration (motion only, no force measured) |
| 7 | `friction` | Friction | block and plane | Static and sliding friction of a block against load, area and surface; angle of slip | Friction (7) | 37, 90, 93, 94, 97, 113, 118 | No other lab measures dry friction |
| 8 | `centripetal-force` | Centripetal force | rotating arm | Force on a mass moving in a circle against speed, radius and mass | Centripetal force (9) | 69, 80, 81, 84, 90, 92, 94, 97, 122 | Lab 6 Newton's second law (motion in a straight line) |
| 9 | `energy-conservation` | Energy conservation | spring and cart | Energy of a spring turned into motion and height of a cart; work, energy and what is lost | Work and energy (10) | 45, 81, 90, 92–94, 97, 113, 118, 122 | Waves, Optics and Thermodynamics Lab 23 Heat from work (work turned into heat) |
| 10 | `collisions` | Collisions | air track, light gates | Elastic and sticking collisions of two gliders; momentum and kinetic energy before and after | Momentum and collisions (22) | 1, 37, 42, 45, 51, 58, 64, 72, 80, 81, 84, 88, 90, 92–94, 96, 97, 113, 118, 122, 123 | Lab 11 Ballistic pendulum (capture by a pendulum) |
| 11 | `ballistic-pendulum` | Ballistic pendulum | launcher and catcher | Speed of a ball from the swing of the pendulum that catches it | Ballistic pendulum (8) | 1, 87, 88, 92, 94, 96, 97, 122 | Lab 4 Projectile motion (launch speed from range) |
| 12 | `torque-and-balance` | Torque and balance | metre rule | Centre of gravity of a rule, balance of torques, forces on a loaded strut | Torque and equilibrium of a rigid body (8) | 51, 88, 90, 93, 94, 113, 118, 122 | Lab 5 Adding forces (forces through one point) |
| 13 | `moment-of-inertia` | Moment of inertia | turntable | Angular acceleration of a disc, a ring and a bar against torque | Rotational dynamics, moment of inertia (23) | 1, 4, 10, 12, 20, 25, 28, 33, 37, 47, 51, 62, 64, 81, 87, 90, 92–94, 97, 113, 122, 123 | Lab 22 Shear modulus (twist of a wire of known load) |
| 14 | `angular-momentum` | Angular momentum | dropped disc | A disc dropped on a spinning turntable; angular momentum and energy before and after | Conservation of angular momentum (5) | 37, 84, 90, 97, 118 | Lab 10 Collisions (momentum in a line) |
| 15 | `gyroscope` | Gyroscope | precession, nutation | Precession and nutation of a heavy top against spin and torque | Gyroscope (8) | 1, 6, 10, 13, 37, 48, 51, 64 | Lab 14 Angular momentum (axis fixed) |
| 16 | `simple-pendulum` | Simple pendulum | string and bob | Period against length, mass and swing, up to large angles | Simple or physical pendulum (17) | 4, 13, 28, 33, 37, 42, 45, 47, 59, 62, 64, 84, 90, 93, 94, 122, 128 | Lab 17 Reversible pendulum (g to a part in a thousand) |
| 17 | `reversible-pendulum` | Reversible pendulum | Kater's pendulum | Equal periods about two knife edges; g from their distance alone | Reversible pendulum (7) | 1, 6, 10, 25, 42, 51, 62 | Lab 3 Free fall and Lab 16 Simple pendulum (coarser, other methods) |
| 18 | `hookes-law` | Hooke's law | spring and weights | Spring constant from stretch and from period; springs in series and in parallel | Spring, simple harmonic motion (17) | 4, 20, 37, 43, 51, 64, 80, 81, 84, 87, 88, 90, 93, 94, 96, 113, 122 | Lab 19 Forced oscillations (damping and drive) |
| 19 | `forced-oscillations` | Forced oscillations | Pohl's wheel | Decay at several damping currents; amplitude and phase against drive frequency | Forced oscillation and resonance (18) | 12, 13, 20, 25, 28, 33, 37, 42, 45, 47, 51, 58, 59, 62, 64, 66, 72, 73 | Electricity and Magnetism Lab 13 Series resonance (the same curve for a circuit) |
| 20 | `coupled-pendulums` | Coupled pendulums | spring coupling | In-phase, opposed and beating motion of two pendulums against the coupling | Coupled pendulums (11) | 1, 4, 6, 25, 37, 42, 45, 48, 51, 64, 69 | Modern Physics Lab 7 Quantum analogue (coupled sound cavities) |
| 21 | `youngs-modulus` | Young's modulus | bending beam | Sag of metal and wooden beams against load, length and thickness | Elasticity: stretching and bending (10) | 1, 6, 10, 13, 33, 37, 42, 45, 59, 90 | Lab 22 Shear modulus (twist, not bending) |
| 22 | `shear-modulus` | Shear modulus | torsion pendulum | Twist and torsional period of wires; dependence on length and radius | Torsion of a wire or rod (10) | 1, 6, 10, 12, 25, 42, 51, 58, 66, 109 | Lab 21 Young's modulus (bending, not twist) |
| 23 | `gravitational-constant` | Gravitational constant | torsion balance | Swing of a torsion balance as two lead balls change sides; G | Cavendish balance (9) | 1, 12, 51, 69, 73, 83, 103, 125, 128 | Electricity and Magnetism Lab 2 Coulomb's law (the same balance for charges) |
| 24 | `buoyancy` | Buoyancy | Archimedes' balance | Upthrust on solids in water and brine against displaced volume | Archimedes' principle (5) | 80, 81, 87, 88, 90 | General Chemistry Lab 1 (density of a metal by displacement): the result here is the force |
| 25 | `surface-tension` | Surface tension | ring and capillaries | Pull on a ring lifted from water and rise in capillaries; effect of detergent | Surface tension (7) | 1, 6, 10, 25, 45, 51, 64 | General Chemistry Lab 10 (evaporation), General Chemistry Lab 28 (area of a film) |
| 26 | `falling-ball-viscosity` | Viscosity | falling-ball viscometer | Terminal speed of balls in glycerol against radius and temperature; Stokes' law | Viscosity of a liquid (14) | 1, 4, 6, 10, 25, 28, 43, 45, 48, 51, 64, 66, 72, 74 | Physical Chemistry I Lab 12 (polystyrene in toluene, Ubbelohde viscometer, for a molar mass) |
| 27 | `drag-and-lift` | Drag and lift | wind tunnel | Drag of bodies against air speed; lift and drag of a wing against its angle | Aerodynamics (5) | 1, 13, 42, 54, 66 | Lab 26 Viscosity (slow flow, Stokes' law) |
| 28 | `plane-collisions` | Collisions in a plane | air table | Oblique collisions of pucks filmed from above; momentum as a vector | Collisions in two dimensions (5) | 37, 51, 64, 69, 94 | Lab 10 Collisions (one line only) |
