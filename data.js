// Complete dataset for QuadTrack — 4-Goal Study Micromanager (Reset: Starts Sun 20-Dec-2026)
// 1. JAVA OPPE (IITM DS) — 03 Jan 2027 (Clash-free! GATE Mock 2 shifted to Sat 02 Jan)
// 2. IITM DS Final Sem Exam (PDSA, JAVA, MAD-2) — 10 Jan 2027 (Clash-free! GATE Mock 3 shifted to Sat 09 Jan)
// 3. GATE 2027 (EC) — 13 Feb 2027 (55-Day Smart Rebalanced Plan: 20 Dec 2026 – 13 Feb 2027 • 10 Sections • 10 Full Sims)
// 4. SV & UVM Courses (×2 by Ramdas Mozhikunnath M) — Due Final Week of Feb 2027 (15-Day Post-GATE Sprint: 14–28 Feb)

window.QUADTRACK_DATA = {
  goals: [
    {
      id: 'oppe',
      name: 'JAVA OPPE',
      shortName: 'JAVA OPPE',
      subtitle: 'IITM DS Programming Practical Exam',
      deadline: '2027-01-03',
      displayDate: '03 Jan 2027',
      color: '#f97316',
      colorSoft: 'rgba(249, 115, 22, 0.16)',
      priority: 'URGENT',
      conflictNote: 'Schedule balanced! GATE Mock 2 is placed on Sat 02 Jan so Sun 03 Jan is 100% dedicated to JAVA OPPE.'
    },
    {
      id: 'iitmds',
      name: 'IITM DS Finals',
      shortName: 'IITM DS',
      subtitle: 'PDSA • JAVA • MAD-2 End-Term',
      deadline: '2027-01-10',
      displayDate: '10 Jan 2027',
      color: '#10b981',
      colorSoft: 'rgba(16, 185, 129, 0.16)',
      priority: 'HIGH',
      conflictNote: 'Schedule balanced! GATE Mock 3 is placed on Sat 09 Jan so Sun 10 Jan is 100% dedicated to IITM DS Finals.'
    },
    {
      id: 'gate',
      name: 'GATE 2027 (EC)',
      shortName: 'GATE EC',
      subtitle: '55-Day Plan (Starts 20 Dec) • 10 Sections • 10 Full Sims',
      deadline: '2027-02-13',
      displayDate: '13 Feb 2027',
      color: '#6366f1',
      colorSoft: 'rgba(99, 102, 241, 0.16)',
      priority: 'PRIMARY',
      conflictNote: null
    },
    {
      id: 'svuvm',
      name: 'SV & UVM Courses (×2)',
      shortName: 'SV / UVM',
      subtitle: 'SOC Verification (SV) + OVM/UVM Testbenches',
      deadline: '2027-02-28',
      displayDate: 'Feb Final Week',
      color: '#a855f7',
      colorSoft: 'rgba(168, 85, 247, 0.16)',
      priority: 'STEADY',
      conflictNote: 'Self-paced by Ramdas Mozhikunnath M! Do SystemVerilog first (14–20 Feb) → OVM/UVM + APB project second (21–28 Feb).'
    }
  ],

  // Key milestone days highlighted in the UI (now clash-free!)
  conflicts: [
    {
      date: '2027-01-03',
      title: 'Milestone Day: JAVA OPPE Exam (Clash-Free)',
      detail: 'GATE Mock 2 was smartly moved to Saturday 02-Jan-2027 so today is clear for your JAVA OPPE.',
      suggestion: 'Focus 100% on JAVA OPPE first. Only do light EDC intro notes in the evening after resting.'
    },
    {
      date: '2027-01-10',
      title: 'Milestone Day: IITM DS Final Sem Exam (Clash-Free)',
      detail: 'GATE Mock 3 was smartly moved to Saturday 09-Jan-2027 so today is clear for PDSA, JAVA & MAD-2.',
      suggestion: 'Give 100% to your IITM DS End-Term today. Starting tomorrow (11 Jan), you have 34 pure days for GATE 2027!'
    }
  ],

  blueprint: [
    {
      window: '6:00 AM – 8:00 AM',
      weekday: 'Morning Slot (2.0 Hrs): Granular Concept & Formula Revision',
      weekend: 'Wake up at 7:30 AM; Breakfast & Quick Formula Warm-up',
      objective: 'Fresh brain retention for derivations & concepts',
      tip: 'Keep notes ready on your desk the night before'
    },
    {
      window: '8:00 AM – 5:30 PM',
      weekday: 'College & Commute (9 AM – 5 PM Classes) + Micro-slots for JAVA OPPE / IITM DS / SV-UVM',
      weekend: '9:30 AM – 12:30 PM: Deep Revision OR Weekend Full Mock (3 Hrs)',
      objective: 'Use free college periods/commute for formula flashcards, PDSA/MAD-2 notes & light SV lectures',
      tip: 'Mocks 2 & 3 are pre-shifted to Saturdays (02 Jan & 09 Jan) to keep OPPE & IITM DS Exam Sundays clash-free'
    },
    {
      window: '5:30 PM – 6:30 PM',
      weekday: 'Post-College Rest, Snack & Power Nap (45–60 Mins)',
      weekend: '12:30 PM – 2:00 PM: Lunch & Rest',
      objective: 'Mental reset before evening problem-solving',
      tip: 'Avoid heavy screen scrolling during break'
    },
    {
      window: '6:30 PM – 9:30 PM',
      weekday: 'Evening Slot (3.0 Hrs): Timed GATE PYQs (35–40 Qs)',
      weekend: '2:00 PM – 5:30 PM: PYQ Marathon OR Mock Analysis (3.5 Hrs)',
      objective: 'Build speed, accuracy & virtual calculator fluency',
      tip: 'Solve in 45-min timer blocks without looking at solutions'
    },
    {
      window: '9:30 PM – 10:00 PM',
      weekday: 'Dinner & Short Walk',
      weekend: '5:30 PM – 7:00 PM: Dinner & Break',
      objective: 'Recharge for final night block',
      tip: 'Stay hydrated'
    },
    {
      window: '10:00 PM – 11:15 PM',
      weekday: 'Night Slot (1.25 Hrs): Engg Math / General Aptitude / IITM DS Sprint',
      weekend: '7:00 PM – 9:30 PM: Subject Test / Math / Next-Week Prep (2.5 Hrs)',
      objective: 'Lock in 28 easy GATE marks (15 GA + 13 Math) + hit Jan 3 & Jan 10 deadlines',
      tip: 'Sleep strictly by 11:30 PM to protect 6:00 AM wake-up'
    }
  ],

  // 55-Day Smart Rebalanced GATE 2027 (EC) Schedule: Sun 20-Dec-2026 to Sat 13-Feb-2027 (Exam Day)
  gateDays: [
    {
      dayNum: 1, label: 'Day 1', date: '2026-12-20', displayDate: '20-Dec-2026 (Sun)',
      dayType: 'Weekend (Sun)', phase: 'Phase 1', subject: 'Network Theory (Kickoff)', targetHours: 9.5,
      morning: [
        '9:00 AM–12:30 PM: KCL/KVL, Node & Mesh Analysis with Dependent Sources, Source Transformation, Star-Delta Conversion',
        'Superposition, Thevenin, Norton, Maximum Power Transfer & Reciprocity Theorems',
        '1st Order RL/RC & 2nd Order RLC Transients: Initial/Final Conditions (t=0-, 0+, ∞), Time Constant (τ), Damping & State-Variable Approach'
      ],
      evening: [
        '2:00 PM–5:30 PM: Solve 55 GATE EC/EE PYQs on Dependent Sources, Rth/Max Power Transfer, Capacitor Voltage / Inductor Current Jumps & RLC Damping'
      ],
      night: [
        '7:00 PM–9:30 PM: Engg Math (Linear Algebra): Matrix Algebra, Rank, Inverse, System of Linear Equations (Consistency & Homogeneous Systems)'
      ]
    },
    {
      dayNum: 2, label: 'Day 2', date: '2026-12-21', displayDate: '21-Dec-2026 (Mon)',
      dayType: 'Weekday', phase: 'Phase 1', subject: 'Network Theory', targetHours: 6.25,
      morning: [
        'Sinusoidal Steady State: Phasors, Complex Power (P, Q, S), Power Factor, Series/Parallel Resonance (Q-factor, Bandwidth)',
        'Coupled Circuits (Dot Convention, Mutual Inductance) & Graph Theory (Tree, Co-tree, Cut-set, Tie-set)',
        'Two-Port Networks: Z, Y, h, g, ABCD Parameters, Symmetry, Reciprocity & Interconnection (Cascade/Series/Parallel)'
      ],
      evening: [
        'Solve 35 GATE PYQs on Resonance, Coupled Coils & Two-Port Parameter Conversions (Z <-> Y <-> ABCD) + Formula Sheet Consolidation'
      ],
      night: [
        'Engg Math (Linear Algebra): Eigenvalues, Eigenvectors, Cayley-Hamilton Theorem & Diagonalization + 10 GA Quantitative Qs'
      ]
    },
    {
      dayNum: 3, label: 'Day 3', date: '2026-12-22', displayDate: '22-Dec-2026 (Tue)',
      dayType: 'Weekday', phase: 'Phase 1', subject: 'Signals & Systems', targetHours: 6.25,
      morning: [
        'Continuous & Discrete Basic Signals (Impulse, Step, Ramp, Sinc, Rect), Signal Operations (Shifting, Scaling, Reversal)',
        'System Classification: Linearity, Time-Invariance, Causality, BIBO Stability, Memory, Invertibility',
        'LTI Systems: Continuous & Discrete Convolution Integral/Sum, Impulse & Step Response Interconnection'
      ],
      evening: [
        'Solve 35 GATE PYQs on Even/Odd Decomposition, Energy/Power Signals, System Properties & Graphical Convolution'
      ],
      night: [
        "Engg Math (Calculus): Limits, Continuity, Differentiability, Mean Value Theorems (Rolle's, Lagrange's) & Taylor/Maclaurin Series"
      ]
    },
    {
      dayNum: 4, label: 'Day 4', date: '2026-12-23', displayDate: '23-Dec-2026 (Wed)',
      dayType: 'Weekday', phase: 'Phase 1', subject: 'Signals & Systems', targetHours: 6.25,
      morning: [
        "Continuous-Time Fourier Series (CTFS): Trigonometric & Exponential Forms, Dirichlet Conditions, Parseval's Theorem",
        'Continuous-Time Fourier Transform (CTFT): Linearity, Time/Freq Shifting, Differentiation, Convolution, Duality, Energy Spectral Density (ESD)'
      ],
      evening: [
        "Solve 35 GATE PYQs on CTFS Harmonic Coefficients, CTFT Duality Pairs, Sinc/Rect Transforms & Parseval's Energy Problems"
      ],
      night: [
        "Engg Math (Calculus): Maxima/Minima (Single & Two Variables), Partial Derivatives, Multiple Integrals, Vector Calculus (Grad, Div, Curl, Stokes/Gauss/Green's)"
      ]
    },
    {
      dayNum: 5, label: 'Day 5', date: '2026-12-24', displayDate: '24-Dec-2026 (Thu)',
      dayType: 'Weekday', phase: 'Phase 1', subject: 'Signals & Systems', targetHours: 6.25,
      morning: [
        'Laplace Transform: Unilateral/Bilateral LT, Region of Convergence (ROC) Properties, Initial & Final Value Theorems',
        'Z-Transform: ROC Rules for Causal/Anti-Causal/Finite Sequences, Pole-Zero Analysis, Inverse ZT (Partial Fraction/Power Series)'
      ],
      evening: [
        'Solve 35 GATE PYQs on Laplace & Z-Transform ROC Pole-Zero Plots, Initial/Final Value Theorems & Inverse Transforms'
      ],
      night: [
        'Network Theory Subject Test (45 Mins, 25 Qs) + Immediate Error Log Review'
      ]
    },
    {
      dayNum: 6, label: 'Day 6', date: '2026-12-25', displayDate: '25-Dec-2026 (Fri)',
      dayType: 'Weekday', phase: 'Phase 1', subject: 'Signals & Systems', targetHours: 6.25,
      morning: [
        'Sampling Theorem: Nyquist Rate, Aliasing, Reconstruction Filter, Bandpass Sampling',
        'Discrete-Time Fourier Transform (DTFT) & Discrete Fourier Transform (DFT): Circular Convolution, Zero Padding, FFT Complexity (N/2 log2 N)'
      ],
      evening: [
        'Solve 35 GATE PYQs on Nyquist Sampling Frequency, Aliasing, Reconstruction & 4-Point/8-Point DFT Properties'
      ],
      night: [
        'Engg Math (Differential Equations): 1st Order ODEs (Exact, Integrating Factor, Bernoulli), Higher Order Linear ODEs (CF & PI), Cauchy-Euler Eq.'
      ]
    },
    {
      dayNum: 7, label: 'Day 7', date: '2026-12-26', displayDate: '26-Dec-2026 (Sat)',
      dayType: 'Weekend (Sat)', phase: 'Phase 1', subject: 'Control Systems', targetHours: 9.5,
      morning: [
        "9:00 AM–12:30 PM: Open-Loop vs Closed-Loop Sensitivity, Block Diagram Reduction, Signal Flow Graphs (Mason's Gain Formula)",
        'Time-Domain Analysis: 1st & 2nd Order Step Response (ωn, ζ, tr, tp, ts, %Mp), System Type & Static Error Constants (Kp, Kv, Ka)',
        'Routh-Hurwitz Stability Criterion: Special Cases (Zero in First Column, All-Zero Row / Auxiliary Polynomial), Relative Stability'
      ],
      evening: [
        "2:00 PM–5:30 PM: Solve 55 GATE PYQs on Mason's Gain, Damping Ratio (ζ), %Mp, Steady-State Error & Routh Array Range of K"
      ],
      night: [
        '7:00 PM–9:30 PM: Signals & Systems Subject Test (45 Mins, 25 Qs) + Engg Math PDEs (Wave/Heat/Laplace Eqs) & 10 GA Qs'
      ]
    },
    {
      dayNum: 8, label: 'Day 8', date: '2026-12-27', displayDate: '27-Dec-2026 (Sun)',
      dayType: 'Weekend (Sun)', phase: 'Phase 1', subject: 'Mock 1 + Control Systems', targetHours: 9,
      morning: [
        '9:30 AM–12:30 PM: FULL-LENGTH MOCK TEST 1 (Strict 3-Hour Exam Shift Simulation with Virtual Calculator)'
      ],
      evening: [
        '2:00 PM–5:30 PM: Deep Mock 1 Analysis: Categorize every error (Concept Gap vs Calculation Error vs Misread Q) & start Mistake Notebook'
      ],
      night: [
        '7:00 PM–9:30 PM: Root Locus Technique: Angle & Magnitude Conditions, Breakaway/Break-in Points, Asymptotes (Angles & Centroid), Imaginary Axis Crossing + 25 PYQs'
      ]
    },
    {
      dayNum: 9, label: 'Day 9', date: '2026-12-28', displayDate: '28-Dec-2026 (Mon)',
      dayType: 'Weekday', phase: 'Phase 1', subject: 'Control Systems', targetHours: 6.25,
      morning: [
        'Frequency Response: Gain Margin (GM), Phase Margin (PM), Gain & Phase Crossover Frequencies',
        'Bode Plots: Corner Frequencies, Asymptotic Magnitude/Phase Slopes, Minimum vs Non-Minimum Phase Systems',
        'Polar Plots & Nyquist Stability Criterion (N = P - Z, Encirclement of -1+j0)'
      ],
      evening: [
        'Solve 35 GATE PYQs on Bode Plot Transfer Function Identification, GM/PM Calculations & Nyquist Encirclements'
      ],
      night: [
        "Engg Math (Complex Variables): Analytic Functions, Cauchy-Riemann (CR) Equations, Harmonic Functions, Line Integrals, Cauchy's Integral Theorem & Formula"
      ]
    },
    {
      dayNum: 10, label: 'Day 10', date: '2026-12-29', displayDate: '29-Dec-2026 (Tue)',
      dayType: 'Weekday', phase: 'Phase 1', subject: 'Control Systems', targetHours: 6.25,
      morning: [
        'Controllers & Compensators: P, PI, PD, PID Effects; Lead, Lag & Lead-Lag Compensator Transfer Functions, Max Phase Lead (φm)',
        "State-Space Analysis: State Equations (x' = Ax + Bu, y = Cx + Du), State Transition Matrix (e^At), Transfer Function from State Model, Controllability & Observability (Kalman's Test)"
      ],
      evening: [
        'Solve 35 GATE PYQs on Lead Compensator Pole-Zero Placement, State Transition Matrix & Controllability/Observability Rank Tests'
      ],
      night: [
        'Engg Math (Complex Variables): Taylor & Laurent Series, Singularities (Poles/Essential), Residue Theorem & Contour Integration PYQs'
      ]
    },
    {
      dayNum: 11, label: 'Day 11', date: '2026-12-30', displayDate: '30-Dec-2026 (Wed)',
      dayType: 'Weekday', phase: 'Phase 1', subject: 'Digital Circuits', targetHours: 6.25,
      morning: [
        "Number Systems (2's Complement, IEEE 754 Floating Point), Boolean Algebra, Canonical Forms (SOP/POS), K-Maps (up to 5 variables), Prime Implicants",
        'Combinational Circuits: Universal Gates (NAND/NOR), Adders/Subtractors, Look-Ahead Carry, MUX/DEMUX, Encoders, Decoders, Comparators & Hazards'
      ],
      evening: [
        'Solve 35 GATE PYQs on K-Map Minimization, MUX Function Implementation, Decoder Trees & Propagation Delay Hazards'
      ],
      night: [
        'Control Systems Full Subject Test (45 Mins, 25 Qs) + Mistake Notebook Update'
      ]
    },
    {
      dayNum: 12, label: 'Day 12', date: '2026-12-31', displayDate: '31-Dec-2026 (Thu)',
      dayType: 'Weekday', phase: 'Phase 1', subject: 'Digital Circuits', targetHours: 6.25,
      morning: [
        'Sequential Circuits: SR, JK, D, T Latches & Flip-Flops, Characteristic & Excitation Tables, Race-Around, Master-Slave FF, Setup & Hold Time Constraints',
        'Counters & Shift Registers: Ripple vs Synchronous Mod-N Counters, Ring & Johnson Counters, SISO/SIPO/PISO/PIPO + Mealy/Moore FSMs'
      ],
      evening: [
        'Solve 35 GATE PYQs on Mod-N Counter Design, Maximum Clock Frequency (Setup/Hold/Prop Delay) & Sequence Detector State Diagrams'
      ],
      night: [
        "Engg Math (Probability & Statistics): Conditional Probability, Bayes' Theorem, Random Variables (PMF, PDF, CDF), Expectation, Variance & Covariance"
      ]
    },
    {
      dayNum: 13, label: 'Day 13', date: '2027-01-01', displayDate: '01-Jan-2027 (Fri)',
      dayType: 'Weekday', phase: 'Phase 1', subject: 'Digital Circuits', targetHours: 6.25,
      morning: [
        'Data Converters: Sample-and-Hold, DACs (Weighted Resistor, R-2R Ladder, Resolution, Step Size), ADCs (Flash, SAR, Dual-Slope, Counter Type, Conversion Time)',
        'Semiconductor Memories (ROM, SRAM, DRAM, PLA/PAL) & Logic Families (TTL, CMOS, Noise Margin, Fan-out, Power Dissipation)'
      ],
      evening: [
        'Solve 35 GATE PYQs on R-2R DAC Output Voltage, Flash/SAR ADC Comparator Count & CMOS Gate Implementation'
      ],
      night: [
        'Engg Math (Probability & Statistics): Binomial, Poisson, Uniform, Exponential & Normal (Gaussian) Distributions + Mean/Median/Mode/Std Dev'
      ]
    },
    {
      dayNum: 14, label: 'Day 14', date: '2027-01-02', displayDate: '02-Jan-2027 (Sat)',
      dayType: 'Weekend (Sat)', phase: 'Phase 1', subject: 'Mock 2 + JAVA OPPE Eve', targetHours: 9,
      morning: [
        '9:30 AM–12:30 PM: FULL-LENGTH MOCK TEST 2 (Placed on Saturday so Sunday is 100% clear for JAVA OPPE!)'
      ],
      evening: [
        '2:00 PM–5:30 PM: Deep Mock 2 Analysis: Re-solve every wrong & unattempted Q from scratch; update Mistake Notebook'
      ],
      night: [
        '7:00 PM–9:00 PM: Light Digital Circuits Formula Check + Early Sleep for JAVA OPPE Tomorrow!'
      ]
    },
    {
      dayNum: 15, label: 'Day 15', date: '2027-01-03', displayDate: '03-Jan-2027 (Sun)',
      dayType: 'Weekend (Sun) | OPPE DAY', phase: 'Phase 1', subject: 'JAVA OPPE Day + EDC Start', targetHours: 5.5,
      morning: [
        'PRIORITY: JAVA OPPE EXAM (Stay calm, verify input/output specs & edge cases before final submit!)'
      ],
      evening: [
        'Post-OPPE Rest & Reset, then Light EDC Start: Semiconductor Physics (Direct/Indirect Bandgap, Intrinsic/Extrinsic, Fermi Level, Mass Action Law)'
      ],
      night: [
        'Carrier Transport: Drift & Diffusion Currents, Mobility, Einstein Relation, Continuity Equation + 20 Introductory EDC PYQs'
      ]
    },
    {
      dayNum: 16, label: 'Day 16', date: '2027-01-04', displayDate: '04-Jan-2027 (Mon)',
      dayType: 'Weekday', phase: 'Phase 1', subject: 'Electronic Devices (EDC)', targetHours: 6.25,
      morning: [
        'P-N Junction Diode: Equilibrium Energy Band Diagram, Built-in Potential (Vbi), Depletion Width (W), Electric Field Profile, Junction & Diffusion Capacitance',
        'Special Diodes: Zener & Avalanche Breakdown, Tunnel Diode, Varactor, LED, Photodiode & Solar Cell (Voc, Isc, Fill Factor)'
      ],
      evening: [
        'Solve 35 GATE PYQs on Fermi Level, Continuity Equation, Step-Graded/Abrupt Junction Depletion Width & Solar Cell Parameters'
      ],
      night: [
        'Digital Circuits Subject Test (45 Mins, 25 Qs) + Error Review'
      ]
    },
    {
      dayNum: 17, label: 'Day 17', date: '2027-01-05', displayDate: '05-Jan-2027 (Tue)',
      dayType: 'Weekday', phase: 'Phase 1', subject: 'Electronic Devices (EDC)', targetHours: 6.25,
      morning: [
        'BJT Device Physics: PNP/NPN Carrier Injection, Emitter Efficiency (γ), Base Transport Factor (αT), Current Gain (α, β), Early Effect, Ebers-Moll Model',
        'MOS Capacitor: Accumulation, Depletion, Inversion, Flat-Band Voltage (VFB), Threshold Voltage (VT), C-V Curves (High vs Low Frequency)'
      ],
      evening: [
        'Solve 35 GATE PYQs on BJT Alpha/Beta Relations, MOS Threshold Voltage Shifts & High/Low Frequency C-V Plots'
      ],
      night: [
        'General Aptitude: Percentages, Profit/Loss, Ratio & Proportion, Averages, Mixtures & Time-Work-Speed'
      ]
    },
    {
      dayNum: 18, label: 'Day 18', date: '2027-01-06', displayDate: '06-Jan-2027 (Wed)',
      dayType: 'Weekday', phase: 'Phase 1', subject: 'Electronic Devices (EDC)', targetHours: 6.25,
      morning: [
        'MOSFET Physics: Enhancement & Depletion MOSFETs, Linear/Triode & Saturation I-V Equations, Body Effect, Channel Length Modulation (λ), Subthreshold Conduction, CMOS Inverter VTC'
      ],
      evening: [
        'Solve 40 GATE PYQs on MOSFET Drain Current, Saturation Boundary & CMOS Noise Margins'
      ],
      night: [
        "Engg Math (Numerical Methods): Bisection, Newton-Raphson, Secant Method, Trapezoidal & Simpson's 1/3 Rule, Euler & RK-4 Methods"
      ]
    },
    {
      dayNum: 19, label: 'Day 19', date: '2027-01-07', displayDate: '07-Jan-2027 (Thu)',
      dayType: 'Weekday', phase: 'Phase 1', subject: 'Analog Circuits', targetHours: 6.25,
      morning: [
        'Diode Circuits: Piecewise Linear Diode Model, Half/Full-Wave & Bridge Rectifiers (PIV, Ripple Factor), Series/Shunt Clippers, Clampers & Zener Voltage Regulators'
      ],
      evening: [
        'Solve 35 GATE PYQs on Diode Clippers/Clampers, Rectifier Ripple/PIV & Zener Regulation Limits'
      ],
      night: [
        'EDC Full Subject Test (45 Mins, 25 Qs) + Mistake Notebook Update'
      ]
    },
    {
      dayNum: 20, label: 'Day 20', date: '2027-01-08', displayDate: '08-Jan-2027 (Fri)',
      dayType: 'Weekday', phase: 'Phase 1', subject: 'Analog Circuits', targetHours: 6.25,
      morning: [
        'BJT & MOSFET DC Biasing: Fixed Bias, Collector-to-Base Bias, Voltage Divider Bias, Stability Factors, Q-Point & Thermal Runaway',
        'Small-Signal Models (Hybrid-π, T-model) & Single-Stage Amplifiers (CE, CB, CC, CS, CG, CD — Av, Rin, Rout)'
      ],
      evening: [
        'Solve 35 GATE PYQs on Q-Point Biasing, Small-Signal Voltage Gain, Emitter/Source Degeneration & Rin/Rout'
      ],
      night: [
        'General Aptitude: Data Interpretation (Charts/Tables), Number Series, Coding-Decoding & Syllogisms'
      ]
    },
    {
      dayNum: 21, label: 'Day 21', date: '2027-01-09', displayDate: '09-Jan-2027 (Sat)',
      dayType: 'Weekend (Sat)', phase: 'Phase 1', subject: 'Mock 3 + IITM DS Eve', targetHours: 9,
      morning: [
        '9:30 AM–12:30 PM: FULL-LENGTH MOCK TEST 3 (Placed on Saturday so Sunday is 100% clear for IITM DS Final Sem Exam!)'
      ],
      evening: [
        '2:00 PM–5:00 PM: Deep Mock 3 Analysis + Accuracy & Attempt Strategy Audit'
      ],
      night: [
        '6:30 PM–9:00 PM: Final Calm Revision for IITM DS Finals (PDSA, JAVA, MAD-2) + Early Bedtime!'
      ]
    },
    {
      dayNum: 22, label: 'Day 22', date: '2027-01-10', displayDate: '10-Jan-2027 (Sun)',
      dayType: 'Weekend (Sun) | IITM DS FINALS', phase: 'Phase 1', subject: 'IITM DS Finals Day + Light Analog', targetHours: 4,
      morning: [
        'PRIORITY: IITM DS FINAL SEM EXAM (PDSA, JAVA, MAD-2) — Crush it cleanly!'
      ],
      evening: [
        'Post-Exam Rest & Celebration — Both JAVA OPPE & IITM DS Finals are DONE! Starting tomorrow: 34 pure days for GATE 2027.'
      ],
      night: [
        'Light 60-Min Warmup: Multi-Stage Amplifiers & Current Mirrors (Cascode, Wilson/Widlar Mirrors) Formula Preview'
      ]
    },
    {
      dayNum: 23, label: 'Day 23', date: '2027-01-11', displayDate: '11-Jan-2027 (Mon)',
      dayType: 'Weekday', phase: 'Phase 1', subject: 'Analog Circuits', targetHours: 6.25,
      morning: [
        'Multi-Stage & Differential Amplifiers: Cascode Amplifier, Current Mirrors, BJT/MOS Differential Pair (CMRR, Differential & Common-Mode Gain)',
        'Frequency Response: Low-Freq Coupling/Bypass Capacitors, High-Freq Miller Effect, Dominant Pole & Unity-Gain Bandwidth (fT)'
      ],
      evening: [
        'Solve 35 GATE PYQs on Current Mirror Output Current, Differential Amplifier CMRR & 3-dB Cutoff Frequency'
      ],
      night: [
        'Engg Math: Full Formula & Theorem Revision (Linear Algebra + Calculus + Vector Calculus)'
      ]
    },
    {
      dayNum: 24, label: 'Day 24', date: '2027-01-12', displayDate: '12-Jan-2027 (Tue)',
      dayType: 'Weekday', phase: 'Phase 1', subject: 'Analog Circuits', targetHours: 6.25,
      morning: [
        'Operational Amplifiers (Op-Amps): Ideal Op-Amp Rules (Virtual Short/Ground), Inverting, Non-Inverting, Summing, Difference, Instrumentation Amplifier',
        'Non-Ideal Op-Amp Parameters: Input Offset Voltage/Current, Bias Current, Slew Rate (SR), Gain-Bandwidth Product (GBW), Integrator & Differentiator'
      ],
      evening: [
        'Solve 35 GATE PYQs on Op-Amp Transfer Function, Slew Rate Distortion & Non-Ideal Offset Calculations'
      ],
      night: [
        'General Aptitude: Verbal Ability (Grammar, Sentence Completion, Synonyms/Antonyms, Critical Reasoning & Reading Comprehension)'
      ]
    },
    {
      dayNum: 25, label: 'Day 25', date: '2027-01-13', displayDate: '13-Jan-2027 (Wed)',
      dayType: 'Weekday', phase: 'Phase 1', subject: 'Analog Circuits', targetHours: 6.25,
      morning: [
        'Non-Linear Op-Amp Circuits: Precision Half/Full-Wave Rectifiers, Schmitt Trigger (UTP, LTP, Hysteresis Width), Square/Triangular Wave Generators, 555 Timer (Astable/Monostable)',
        'Feedback & Oscillators: 4 Feedback Topologies (Effects on Gain, BW, Rin, Rout), Barkhausen Criterion, RC Phase-Shift, Wien-Bridge, Hartley & Colpitts Oscillators'
      ],
      evening: [
        'Solve 35 GATE PYQs on Schmitt Trigger Thresholds, Feedback Topology Identification & Oscillator Frequency/Gain Conditions'
      ],
      night: [
        'Analog Circuits Subject Test (45 Mins, 25 Qs) + Mistake Notebook Update'
      ]
    },
    {
      dayNum: 26, label: 'Day 26', date: '2027-01-14', displayDate: '14-Jan-2027 (Thu)',
      dayType: 'Weekday', phase: 'Phase 1', subject: 'Communications', targetHours: 6.25,
      morning: [
        'Random Variables & Random Processes: PDF/CDF, Mean, Variance, Stationary (SSS/WSS) & Ergodic Processes, Autocorrelation R(τ) & Power Spectral Density (PSD) Properties',
        'LTI System Response to Random Processes, White Gaussian Noise, Narrowband Noise (In-phase & Quadrature Components)'
      ],
      evening: [
        'Solve 35 GATE PYQs on Autocorrelation/PSD Fourier Pairs, Output Noise Power & Gaussian Q-Function'
      ],
      night: [
        'Engg Math: Full Formula & Theorem Revision (Differential Equations + Complex Variables + Probability + Numerical Methods)'
      ]
    },
    {
      dayNum: 27, label: 'Day 27', date: '2027-01-15', displayDate: '15-Jan-2027 (Fri)',
      dayType: 'Weekday', phase: 'Phase 1', subject: 'Communications', targetHours: 6.25,
      morning: [
        'Analog Modulation: AM (Modulation Index, Power Efficiency, Envelope Detector), DSB-SC, SSB-SC (Hilbert Transform), VSB',
        "Angle Modulation: FM & PM, Carson's Bandwidth Rule, Narrowband vs Wideband FM, Superheterodyne Receiver (Image Frequency), Pre-emphasis/De-emphasis & SNR"
      ],
      evening: [
        "Solve 35 GATE PYQs on AM Sideband Power, FM Carson's Bandwidth, Image Frequency Rejection & SNR in AM/FM"
      ],
      night: [
        'General Aptitude: Spatial Aptitude (Paper Folding/Cutting, Mirror/Water Images, 3D Cube Rotation, Pattern Completion)'
      ]
    },
    {
      dayNum: 28, label: 'Day 28', date: '2027-01-16', displayDate: '16-Jan-2027 (Sat)',
      dayType: 'Weekend (Sat)', phase: 'Phase 1', subject: 'Communications (Digital)', targetHours: 9.5,
      morning: [
        '9:00 AM–12:30 PM: Pulse & Baseband Digital Comm: Quantization Noise (μ-law/A-law), PCM Bit Rate & SQNR (6n + 1.76 dB), DPCM, Delta Mod, Line Codes (NRZ/RZ/Manchester/AMI), ISI & Raised-Cosine Pulse Shaping',
        'Digital Passband Modulation: BASK, BPSK, BFSK, QPSK, Offset-QPSK, M-ary PSK & M-ary QAM — Signal Space Constellation, Basis Functions, Euclidean Distance & Bandwidth Efficiency'
      ],
      evening: [
        '2:00 PM–5:30 PM: Solve 55 GATE PYQs on PCM SQNR, Nyquist Zero-ISI Bandwidth, Signal Constellation Energy & Minimum Euclidean Distance'
      ],
      night: [
        '7:00 PM–9:30 PM: Engg Math: 20 Mixed High-Difficulty GATE Math PYQs (Timed 45-Min Drill) + Solution Review'
      ]
    },
    {
      dayNum: 29, label: 'Day 29', date: '2027-01-17', displayDate: '17-Jan-2027 (Sun)',
      dayType: 'Weekend (Sun)', phase: 'Phase 1', subject: 'Mock 4 + Comm Finish', targetHours: 9,
      morning: [
        '9:30 AM–12:30 PM: FULL-LENGTH MOCK TEST 4'
      ],
      evening: [
        '2:00 PM–5:30 PM: Deep Mock 4 Analysis + Weak Topic Tagging'
      ],
      night: [
        '7:00 PM–9:30 PM: Optimum Receivers & Info Theory: Matched Filter & Correlator (Max SNR = 2Eb/N0), BER (Q-function), Entropy H(X), Mutual Info, Shannon Capacity C = B log2(1+SNR), Huffman & Block Codes + 25 PYQs'
      ]
    },
    {
      dayNum: 30, label: 'Day 30', date: '2027-01-18', displayDate: '18-Jan-2027 (Mon)',
      dayType: 'Weekday', phase: 'Phase 1', subject: 'Electromagnetics (EMFT)', targetHours: 6.25,
      morning: [
        "Maxwell's Equations (Differential & Integral Forms), Displacement Current, Boundary Conditions (E & H at Dielectric/Conductor Interfaces)",
        'Uniform Plane Waves: Wave Equation in Lossless, Lossy Dielectric & Good Conductor Media, Intrinsic Impedance (η), Attenuation (α), Phase Constant (β), Skin Depth (δ) & Poynting Vector'
      ],
      evening: [
        "Solve 35 GATE PYQs on Maxwell's Equations, Skin Depth, Wave Velocity & Time-Average Poynting Power"
      ],
      night: [
        'Communications Subject Test (45 Mins, 25 Qs) + Formula Sheet Consolidation'
      ]
    },
    {
      dayNum: 31, label: 'Day 31', date: '2027-01-19', displayDate: '19-Jan-2027 (Tue)',
      dayType: 'Weekday', phase: 'Phase 1', subject: 'Electromagnetics (EMFT)', targetHours: 6.25,
      morning: [
        'Wave Polarization: Linear, Circular (RHCP/LHCP) & Elliptical Polarization',
        "Reflection & Refraction of Plane Waves: Normal Incidence (Reflection Γ, Transmission τ, Standing Wave Ratio), Oblique Incidence (Snell's Law, Brewster Angle & Total Internal Reflection)"
      ],
      evening: [
        'Solve 35 GATE PYQs on Polarization Handedness, Normal Incidence Reflection & Brewster Angle'
      ],
      night: [
        'General Aptitude: Full 15-Mark GA Sectional Test (30 Mins) + Solution Review'
      ]
    },
    {
      dayNum: 32, label: 'Day 32', date: '2027-01-20', displayDate: '20-Jan-2027 (Wed)',
      dayType: 'Weekday', phase: 'Phase 1', subject: 'Electromagnetics (EMFT)', targetHours: 6.25,
      morning: [
        'Transmission Lines: Distributed Parameters (R, L, G, C), Characteristic Impedance (Z0), Lossless vs Distortionless Line, Input Impedance Zin(l), Voltage Reflection Coefficient (ΓL), VSWR',
        'Impedance Matching: Quarter-Wave Transformer, Single-Stub Matching & Smith Chart Fundamentals'
      ],
      evening: [
        'Solve 35 GATE PYQs on Input Impedance of Short/Open Lines, VSWR, Zmax/Zmin & Quarter-Wave Transformer Matching'
      ],
      night: [
        'EMFT Formula Consolidation (Plane Waves + Transmission Lines)'
      ]
    },
    {
      dayNum: 33, label: 'Day 33', date: '2027-01-21', displayDate: '21-Jan-2027 (Thu)',
      dayType: 'Weekday', phase: 'Phase 1', subject: 'Electromagnetics (EMFT)', targetHours: 6.25,
      morning: [
        'Rectangular Waveguides: TE_mn & TM_mn Modes, Cutoff Frequency (fc), Dominant Mode (TE10), Guide Wavelength (λg), Phase & Group Velocity (vp * vg = c^2), Wave Impedance',
        'Optical Fibers (Step/Graded Index, Numerical Aperture, Acceptance Angle, V-Number) & Antennas (Radiation Resistance, Directivity, Gain, Effective Aperture, Friis Eq., Dipole/Array Factor)'
      ],
      evening: [
        'Solve 35 GATE PYQs on Waveguide Cutoff/Modes, Optical Fiber NA & Antenna Gain/Friis Formula'
      ],
      night: [
        'EMFT Formula Consolidation (Waveguides + Fibers + Antennas)'
      ]
    },
    {
      dayNum: 34, label: 'Day 34', date: '2027-01-22', displayDate: '22-Jan-2027 (Fri)',
      dayType: 'Weekday', phase: 'Phase 1', subject: 'EMFT Test + Phase 1 Audit', targetHours: 6.25,
      morning: [
        'Complete EMFT Revision + Solve 20 High-Yield Mixed EMFT PYQs (2016–2026 Focus)'
      ],
      evening: [
        'EMFT Full Subject Test (45 Mins, 25 Qs) + Complete Error Log Review'
      ],
      night: [
        'End of Phase 1 Complete 10-Section Syllabus Audit — Ready for Full-Syllabus Mocks Tomorrow!'
      ]
    },
    {
      dayNum: 35, label: 'Day 35', date: '2027-01-23', displayDate: '23-Jan-2027 (Sat)',
      dayType: 'Weekend (Sat)', phase: 'Phase 2', subject: 'Mock 5 (Full Syllabus!)', targetHours: 9,
      morning: [
        '9:30 AM–12:30 PM: FULL-LENGTH MOCK TEST 5 (First Complete 100% Syllabus Simulation)'
      ],
      evening: [
        '2:00 PM–5:30 PM: Deep Mock 5 Analysis: Section-wise Score Breakdown (GA, Math, Core) & Time Allocation Review'
      ],
      night: [
        '7:00 PM–9:30 PM: Rapid Revision Pass: Network Theory Complete Short Notes (Theorems, Transients, Two-Port)'
      ]
    },
    {
      dayNum: 36, label: 'Day 36', date: '2027-01-24', displayDate: '24-Jan-2027 (Sun)',
      dayType: 'Weekend (Sun)', phase: 'Phase 2', subject: 'GATE 2024 Official Paper', targetHours: 9,
      morning: [
        '9:30 AM–12:30 PM: ATTEMPT GATE 2024 EC OFFICIAL PAPER (Strict 3-Hour Timed Simulation)'
      ],
      evening: [
        '2:00 PM–5:30 PM: Complete GATE 2024 Official Paper Analysis (Compare with Official IIT Key & Cutoffs)'
      ],
      night: [
        '7:00 PM–9:30 PM: Rapid Revision Pass: Signals & Systems Short Notes (CTFT/DTFT, Laplace/Z ROC, Sampling, DFT)'
      ]
    },
    {
      dayNum: 37, label: 'Day 37', date: '2027-01-25', displayDate: '25-Jan-2027 (Mon)',
      dayType: 'Weekday', phase: 'Phase 2', subject: 'Rapid Cycle: Networks & Signals', targetHours: 6.25,
      morning: [
        'Re-solve 25 Marked Difficult PYQs from Network Theory & Signals & Systems'
      ],
      evening: [
        'Timed Multi-Subject Test 1 (Networks + Signals + Control — 45 Qs in 90 Mins)'
      ],
      night: [
        'Analyze Multi-Subject Test 1 + Engineering Math (Linear Algebra & Calculus) Rapid Drill'
      ]
    },
    {
      dayNum: 38, label: 'Day 38', date: '2027-01-26', displayDate: '26-Jan-2027 (Tue)',
      dayType: 'Weekday', phase: 'Phase 2', subject: 'Rapid Cycle: Control Systems', targetHours: 6.25,
      morning: [
        'Rapid Revision: Control Systems Complete Short Notes (Routh, Root Locus, Bode, Nyquist, Compensators, State Space)'
      ],
      evening: [
        'Solve 35 High-Yield Control Systems PYQs (2015–2026 Focus)'
      ],
      night: [
        'General Aptitude: 25 Mixed GATE PYQs (Quantitative, Analytical & Spatial)'
      ]
    },
    {
      dayNum: 39, label: 'Day 39', date: '2027-01-27', displayDate: '27-Jan-2027 (Wed)',
      dayType: 'Weekday', phase: 'Phase 2', subject: 'Rapid Cycle: Digital Circuits', targetHours: 6.25,
      morning: [
        'Rapid Notes Pass: Digital Circuits (K-Maps, MUX, Counters, FSM Timing, ADC/DAC) + 25 Tough PYQs'
      ],
      evening: [
        'Timed Multi-Subject Test 2 (Digital + EDC + Analog — 45 Qs in 90 Mins)'
      ],
      night: [
        'Analyze Multi-Subject Test 2 + Update Mistake Notebook'
      ]
    },
    {
      dayNum: 40, label: 'Day 40', date: '2027-01-28', displayDate: '28-Jan-2027 (Thu)',
      dayType: 'Weekday', phase: 'Phase 2', subject: 'Rapid Cycle: EDC & Analog', targetHours: 6.25,
      morning: [
        'Rapid Notes Pass: EDC (Fermi Level, PN, BJT, MOS Cap, MOSFET) + Analog (Diode, Biasing, Amps, Op-Amps, Oscillators)'
      ],
      evening: [
        'Solve 40 High-Yield EDC & Analog Mixed PYQs (2016–2026 Focus)'
      ],
      night: [
        'Engineering Math: Differential Equations, Complex Variables & Probability Rapid Revision'
      ]
    },
    {
      dayNum: 41, label: 'Day 41', date: '2027-01-29', displayDate: '29-Jan-2027 (Fri)',
      dayType: 'Weekday', phase: 'Phase 2', subject: 'Rapid Cycle: Comm & EMFT', targetHours: 6.25,
      morning: [
        'Rapid Notes Pass: Communications Formulas (PSD, Carson, SQNR, BER, Capacity) + EMFT Formulas (Maxwell, Skin Depth, VSWR, Waveguides, Antennas)'
      ],
      evening: [
        'Timed Multi-Subject Test 3 (Comm + EMFT + Math — 45 Qs in 90 Mins) + 20 Tough PYQs'
      ],
      night: [
        'Analyze Multi-Subject Test 3 + Numerical Methods & Vector Calculus PYQ Drill'
      ]
    },
    {
      dayNum: 42, label: 'Day 42', date: '2027-01-30', displayDate: '30-Jan-2027 (Sat)',
      dayType: 'Weekend (Sat)', phase: 'Phase 2', subject: 'Mock 6 + Analysis', targetHours: 9,
      morning: [
        '9:30 AM–12:30 PM: FULL-LENGTH MOCK TEST 6'
      ],
      evening: [
        '2:00 PM–5:30 PM: Deep Mock 6 Analysis + Virtual Calculator Speed Drill (Complex Numbers, Logs, Matrices)'
      ],
      night: [
        '7:00 PM–9:30 PM: Revise Weakest 2 Chapters Identified in Mock 6'
      ]
    },
    {
      dayNum: 43, label: 'Day 43', date: '2027-01-31', displayDate: '31-Jan-2027 (Sun)',
      dayType: 'Weekend (Sun)', phase: 'Phase 2', subject: 'GATE 2025 Official Paper', targetHours: 9,
      morning: [
        '9:30 AM–12:30 PM: ATTEMPT GATE 2025 EC OFFICIAL PAPER (Strict 3-Hour Timed Simulation)'
      ],
      evening: [
        '2:00 PM–5:30 PM: Complete GATE 2025 Official Paper Analysis (Focus on MSQ Partial/Full Logic & NAT Decimal Rounding)'
      ],
      night: [
        '7:00 PM–9:30 PM: Mistake Notebook Audit (Eliminate Sign Errors, Unit Conversion Traps & Rounding Mistakes)'
      ]
    },
    {
      dayNum: 44, label: 'Day 44', date: '2027-02-01', displayDate: '01-Feb-2027 (Mon)',
      dayType: 'Weekday', phase: 'Phase 3', subject: 'Weak Area Patching 1', targetHours: 6,
      morning: [
        'Re-solve Top 30 Wrong Questions from Mocks 1–6 Without Looking at Notes'
      ],
      evening: [
        'Targeted Revision: Networks + Signals + Control High-Error Subtopics (Transients, Sampling/DFT, Nyquist, State Space)'
      ],
      night: [
        'General Aptitude: 2 Timed GA Sets (30 Mins Each — Target 13–14/15 Marks)'
      ]
    },
    {
      dayNum: 45, label: 'Day 45', date: '2027-02-02', displayDate: '02-Feb-2027 (Tue)',
      dayType: 'Weekday', phase: 'Phase 3', subject: 'Weak Area Patching 2', targetHours: 6,
      morning: [
        'Targeted Revision: Digital + EDC + Analog High-Error Subtopics (Setup/Hold, Counters, MOSFET Saturation, Op-Amp Non-Idealities)'
      ],
      evening: [
        'Solve 40 Tricky MSQs & NATs Across Core EC Sections'
      ],
      night: [
        'Engineering Math: Complete 7-Chapter Formula Sheet Flip-Through'
      ]
    },
    {
      dayNum: 46, label: 'Day 46', date: '2027-02-03', displayDate: '03-Feb-2027 (Wed)',
      dayType: 'Weekday', phase: 'Phase 3', subject: 'Final Pass: Net/Sig/Ctrl/Dig', targetHours: 6,
      morning: [
        'Ultra-Fast Formula & Concept Pass: Network Theory + Signals & Systems + Control + Digital Short Notes'
      ],
      evening: [
        'Solve 40 Classic GATE PYQ Templates (Networks, Signals, Control, Digital)'
      ],
      night: [
        'General Aptitude: High-Accuracy GA Drill (Target 14/15 Marks)'
      ]
    },
    {
      dayNum: 47, label: 'Day 47', date: '2027-02-04', displayDate: '04-Feb-2027 (Thu)',
      dayType: 'Weekday', phase: 'Phase 3', subject: 'Final Pass: EDC/Ana/Comm/EMFT', targetHours: 6,
      morning: [
        'Ultra-Fast Formula & Concept Pass: EDC + Analog + Communications + EMFT Short Notes'
      ],
      evening: [
        'Solve 40 Classic GATE PYQ Templates (EDC, Analog, Comm, EMFT)'
      ],
      night: [
        'Engineering Math: 25 Mixed Numerical, Eigenvalue, Complex & Probability PYQs'
      ]
    },
    {
      dayNum: 48, label: 'Day 48', date: '2027-02-05', displayDate: '05-Feb-2027 (Fri)',
      dayType: 'Weekday', phase: 'Phase 3', subject: 'IITM Official Mock Interface', targetHours: 5.5,
      morning: [
        'Practice on Official IIT Madras GATE 2027 CBT Mock Link (Verify Palette, Calculator & Question Navigation)'
      ],
      evening: [
        'Mixed 90-Min Accuracy Test (Strict Rule: Zero Wild Guessing on Negative MCQs)'
      ],
      night: [
        'Check Admit Card Shift Timing (EC1: 9:30 AM–12:30 PM vs EC2: 2:30 PM–5:30 PM)'
      ]
    },
    {
      dayNum: 49, label: 'Day 49', date: '2027-02-06', displayDate: '06-Feb-2027 (Sat)',
      dayType: 'Weekend (Sat)', phase: 'Phase 3', subject: 'GATE 2026 Official Paper (Shift Match)', targetHours: 8,
      morning: [
        'Match Your Admit Card Shift (9:30 AM or 2:30 PM): ATTEMPT GATE 2026 EC OFFICIAL PAPER (Strict 3-Hour Sim)'
      ],
      evening: [
        'Complete GATE 2026 Analysis (Latest IIT Difficulty & Trend Calibration) + Lock In 3-Hr Attempt Order'
      ],
      night: [
        'Calm Formula Review: Networks, Signals, Control & Digital'
      ]
    },
    {
      dayNum: 50, label: 'Day 50', date: '2027-02-07', displayDate: '07-Feb-2027 (Sun)',
      dayType: 'Weekend (Sun)', phase: 'Phase 3', subject: 'Mock 7 (Final Full Mock)', targetHours: 8,
      morning: [
        'Match Your Admit Card Shift (9:30 AM or 2:30 PM): FULL MOCK TEST 7 (Final Dress Rehearsal)'
      ],
      evening: [
        'Analyze Mock 7 + Final Review of Entire Mistake Notebook'
      ],
      night: [
        'Calm Formula Review: EDC, Analog, Comm & EMFT'
      ]
    },
    {
      dayNum: 51, label: 'Day 51', date: '2027-02-08', displayDate: '08-Feb-2027 (Mon)',
      dayType: 'Weekday', phase: 'Phase 3', subject: 'All-Subject Pass 1', targetHours: 5,
      morning: [
        'Morning Formula Pass: Engineering Math (All 7 Chapters) + General Aptitude Shortcuts + Network Theory'
      ],
      evening: [
        'Evening Formula Pass: Signals & Systems (Transforms, Sampling, DFT) + Control Systems (Bode, Nyquist, State Space)'
      ],
      night: [
        'Light 30-Min Glance at Physical Constants (q, kT/q, ε0, μ0, η0)'
      ]
    },
    {
      dayNum: 52, label: 'Day 52', date: '2027-02-09', displayDate: '09-Feb-2027 (Tue)',
      dayType: 'Weekday', phase: 'Phase 3', subject: 'All-Subject Pass 2', targetHours: 5,
      morning: [
        'Morning Formula Pass: Digital Circuits (Counters, Timing, ADC/DAC) + Electronic Devices (Semiconductors, PN, BJT, MOSFET)'
      ],
      evening: [
        'Evening Formula Pass: Analog Circuits (Op-Amp Configurations, Amplifiers, Feedback, Oscillators)'
      ],
      night: [
        'No Late-Night Study — Sleep by 10:30 PM'
      ]
    },
    {
      dayNum: 53, label: 'Day 53', date: '2027-02-10', displayDate: '10-Feb-2027 (Wed)',
      dayType: 'Weekday', phase: 'Phase 3', subject: 'All-Subject Pass 3', targetHours: 4.5,
      morning: [
        'Morning Formula Pass: Communications (Random Processes, AM/FM, PCM, PSK/QAM, Shannon Capacity)'
      ],
      evening: [
        'Evening Formula Pass: EMFT (Maxwell Eqs, Plane Waves, Transmission Lines, Waveguides, Antennas)'
      ],
      night: [
        'Organize Exam Day Kit (2 Copies of Admit Card, Original Photo ID, Pens, Transparent Water Bottle)'
      ]
    },
    {
      dayNum: 54, label: 'Day 54', date: '2027-02-11', displayDate: '11-Feb-2027 (Thu)',
      dayType: 'Weekday', phase: 'Phase 3', subject: 'Pre-Exam Taper Day', targetHours: 2,
      morning: [
        '1.5-Hour Morning Glance at Top 100 EC Formulas & Math Identities'
      ],
      evening: [
        'Complete Rest & Mental Relaxation (Zero Mock Tests, Zero Heavy Problem Solving)'
      ],
      night: [
        'Verify Exam Center Route & Travel Plan; Sleep by 10:00 PM'
      ]
    },
    {
      dayNum: 55, label: 'Day 55', date: '2027-02-12', displayDate: '12-Feb-2027 (Fri)',
      dayType: 'Weekday', phase: 'Phase 3', subject: 'Final Day Before Exam', targetHours: 1,
      morning: [
        '1-Hour Calm Morning Formula Flip-Through Only'
      ],
      evening: [
        'Complete Rest & Hydration; Avoid Stressful Peer Discussions'
      ],
      night: [
        'Early Bedtime (10:00 PM) — Ready for GATE 2027 EC Tomorrow!'
      ]
    },
    {
      dayNum: 56, label: 'EXAM DAY', date: '2027-02-13', displayDate: '13-Feb-2027 (Sat)',
      dayType: 'GATE 2027 EC EXAM', phase: 'EXAM DAY', subject: 'GATE 2027 EC1 / EC2', targetHours: 0,
      morning: [
        'EC1 Session: 9:30 AM – 12:30 PM (Reach center by 8:00 AM)'
      ],
      evening: [
        'EC2 Session: 2:30 PM – 5:30 PM (Reach center by 1:00 PM)'
      ],
      night: [
        'Execute Strategy: Accuracy First, Zero Panic, Smart MSQ/NAT Selection!'
      ]
    }
  ],

  // Post-GATE SystemVerilog & OVM/UVM Sprint Days (14 Feb – 28 Feb 2027)
  // Ordered intentionally: SOC Verification using SystemVerilog FIRST -> OVM/UVM Testbenches SECOND
  postGateDays: [
    { date: '2027-02-14', displayDate: '14-Feb-2027 (Sun)', label: 'SV/UVM Day 1', subject: 'Post-GATE Rest + SV Setup', tasks: ['Rest & celebrate finishing GATE 2027!', 'SV Course Sec 1: Welcome, SoC & VLSI Design Flows, EDA Playground / Simulator Setup + Quiz 1'] },
    { date: '2027-02-15', displayDate: '15-Feb-2027 (Mon)', label: 'SV/UVM Day 2', subject: 'SV: Verification Basics & Language', tasks: ['SV Course Sec 2: Verification Planning, Metrics, Simulation vs Formal vs Assertions + Quiz 2', 'SV Course Sec 3 (Part 1): SV Data Types, Operators, Loops, Flow Control, Tasks & Functions + Quiz 3'] },
    { date: '2027-02-16', displayDate: '16-Feb-2027 (Tue)', label: 'SV/UVM Day 3', subject: 'SV: Arrays, Queues & Interfaces', tasks: ['SV Course Sec 3 (Part 2): SV Arrays & Queues + Exercise 2 (Coding DUT to be verified)', 'SV Course Sec 4: Interfaces, Programs, Clocking Blocks & TB-DUT Connectivity + Exercise 3 + Quiz 4'] },
    { date: '2027-02-17', displayDate: '17-Feb-2027 (Wed)', label: 'SV/UVM Day 4', subject: 'SV: OOP & Virtual Interfaces', tasks: ['SV Course Sec 5 (Part 1): OOP Concepts (Classes, Objects, Handles), SV Classes & Virtual Interfaces', 'SV Course Sec 5 Quiz 5: Test your basics on SystemVerilog Classes'] },
    { date: '2027-02-18', displayDate: '18-Feb-2027 (Thu)', label: 'SV/UVM Day 5', subject: 'SV: Randomization & Constraints', tasks: ['SV Course Sec 5 (Part 2): Random Constraints & Usages (Part 1 & Part 2)', 'SV Course Exercise 4: Build Class-based Testbench components'] },
    { date: '2027-02-19', displayDate: '19-Feb-2027 (Fri)', label: 'SV/UVM Day 6', subject: 'SV: Threads, Mailboxes & Sync', tasks: ['SV Course Sec 6 (Part 1): Processes & Threads (fork-join, join_any, join_none), Mailboxes, Events & Semaphores', 'SV Course Exercise 5: Connect all TB components using Mailboxes'] },
    { date: '2027-02-20', displayDate: '20-Feb-2027 (Sat)', label: 'SV/UVM Day 7', subject: 'SV Course Completion!', tasks: ['SV Course Exercise 6: Build Top Testbench, compile & run full simulation', 'Complete SV Quiz 6 & verify 100% completion of "SOC Verification using SystemVerilog"'] },
    { date: '2027-02-21', displayDate: '21-Feb-2027 (Sun)', label: 'SV/UVM Day 8', subject: 'UVM: Architecture & TLM Basics', tasks: ['UVM Course Sec 1: Need for Standard Verification Methodologies, Layered TB Architecture & Resources Setup', 'UVM Course Sec 2 (Part 1): OVM/UVM Concepts, TLM Basics, Ports, Exports & FIFOs'] },
    { date: '2027-02-22', displayDate: '22-Feb-2027 (Mon)', label: 'SV/UVM Day 9', subject: 'UVM: Analysis Ports & TLM Lab', tasks: ['UVM Course Sec 2 (Part 2): Analysis Ports & Analysis FIFOs + Quiz 1 (TLM)', 'UVM Assignment 1: Code & simulate Producer-Consumer TLM example'] },
    { date: '2027-02-23', displayDate: '23-Feb-2027 (Tue)', label: 'SV/UVM Day 10', subject: 'UVM: TB Components & Phases', tasks: ['UVM Course Sec 3 (Part 1): Hierarchy, Driver, Sequencer, Sequencer-Driver Connection & Monitor', 'UVM Course Sec 3 (Part 2): Agent, Environment, Test Class, Simulation Phases + Quiz'] },
    { date: '2027-02-24', displayDate: '24-Feb-2027 (Wed)', label: 'SV/UVM Day 11', subject: 'UVM: Factory, Config & End-of-Test', tasks: ['UVM Course Sec 4: OVM/UVM Factory Patterns & Overrides, Configuration Objects & End-of-Test Objections', 'Practice registering & overriding components with UVM Factory'] },
    { date: '2027-02-25', displayDate: '25-Feb-2027 (Thu)', label: 'SV/UVM Day 12', subject: 'UVM: Sequences & Virtual Sequences', tasks: ['UVM Course Sec 5: Sequence-Based Stimulus, Sequence Items, Sequences & Sequencer/Driver APIs', 'UVM Course Sec 5 (Part 2): Sequence Generation Styles & Virtual Sequences'] },
    { date: '2027-02-26', displayDate: '26-Feb-2027 (Fri)', label: 'SV/UVM Day 13', subject: 'UVM Project: APB Bus TB (Part 1)', tasks: ['UVM Course Sec 6: Start APB Bus Protocol UVM Verification Environment — Interface, Seq Item, Driver & Monitor', 'Build APB Agent, Sequencer & Basic Read/Write Sequences'] },
    { date: '2027-02-27', displayDate: '27-Feb-2027 (Sat)', label: 'SV/UVM Day 14', subject: 'UVM Project: APB Bus TB (Part 2)', tasks: ['Finish APB UVM Environment, Scoreboard/Test Class & run full simulation cleanly', 'Verify 100% completion of "Learn to build OVM & UVM Testbenches from scratch"'] },
    { date: '2027-02-28', displayDate: '28-Feb-2027 (Sun)', label: 'DEADLINE', subject: 'All 4 Goals Accomplished!', tasks: ['Verify both SV & UVM course certificates/completions — All 4 Goals Done!'] }
  ],

  // Daily companion micro-tasks starting cleanly on Sunday 20-Dec-2026
  dailyParallelTasks: {
    '2026-12-20': [
      { goal: 'oppe', slot: 'parallel', text: 'JAVA OPPE (45m): Classes, Constructors, Inheritance, Abstract Classes, Interfaces & Dynamic Dispatch drill' },
      { goal: 'iitmds', slot: 'parallel', text: 'PDSA (35m): Big-O Complexity, Searching/Sorting + Linked Lists, Stacks & Queues revision' },
      { goal: 'svuvm', slot: 'parallel', text: 'SV/UVM (20m optional): Watch Sec 1 Intro & SoC VLSI Design Flows (SOC Verification using SV)' }
    ],
    '2026-12-21': [
      { goal: 'oppe', slot: 'parallel', text: 'JAVA OPPE (45m): Deep Copy / Cloneable, equals(), hashCode(), toString() & Checked/Unchecked Exceptions' },
      { goal: 'iitmds', slot: 'parallel', text: 'MAD-2 (30m): Vue.js Reactivity, Directives, Props, Custom Events & Component Lifecycle' }
    ],
    '2026-12-22': [
      { goal: 'oppe', slot: 'parallel', text: 'JAVA OPPE (45m): Collections — ArrayList, LinkedList, HashMap, TreeMap, HashSet & Comparable vs Comparator' },
      { goal: 'iitmds', slot: 'parallel', text: 'PDSA (35m): Binary Trees, BST operations, AVL Rotations & Heaps (heapq)' }
    ],
    '2026-12-23': [
      { goal: 'oppe', slot: 'parallel', text: 'JAVA OPPE (45m): Generics (Bounded types, Wildcards) & Java Streams API (map, filter, reduce, groupingBy)' },
      { goal: 'iitmds', slot: 'parallel', text: 'MAD-2 (30m): Vue Router Dynamic Routes + Vuex/Pinia State Management (State, Getters, Mutations, Actions)' }
    ],
    '2026-12-24': [
      { goal: 'oppe', slot: 'parallel', text: 'JAVA OPPE (45m): Solve 2 IITM Past JAVA OPPE Mock Problems (Strict Timer, No Hints)' },
      { goal: 'iitmds', slot: 'parallel', text: 'PDSA (35m): Graph Representations, BFS, DFS, Shortest Paths (Dijkstra, Bellman-Ford, Floyd-Warshall)' }
    ],
    '2026-12-25': [
      { goal: 'oppe', slot: 'parallel', text: 'JAVA OPPE (60m): Timed Mini-OPPE Drill (2 Problems in 60 Mins) + String/Scanner/I/O Edge Cases' },
      { goal: 'iitmds', slot: 'parallel', text: 'MAD-2 (30m): Flask-RESTful APIs, SQLAlchemy ORM Models & JWT / RBAC Auth' }
    ],
    '2026-12-26': [
      { goal: 'oppe', slot: 'parallel', text: 'JAVA OPPE (60m): Full Past OPPE Mock #1 (OOP + Collections) + Error Audit' },
      { goal: 'iitmds', slot: 'parallel', text: 'PDSA (45m): MST (Prim & Kruskal + Union-Find), Topological Sort & Greedy Algorithms' },
      { goal: 'svuvm', slot: 'parallel', text: 'SV/UVM (25m optional): Watch Sec 2 Verification Basics & Methodologies (SOC Verification using SV)' }
    ],
    '2026-12-27': [
      { goal: 'oppe', slot: 'parallel', text: 'JAVA OPPE (45m): Fix OPPE Mock #1 errors + Practice Stream/Collector tricky edge cases' },
      { goal: 'iitmds', slot: 'parallel', text: 'JAVA Theory (35m): JVM Memory Model, Subtyping, Variance & Dynamic Dispatch notes' }
    ],
    '2026-12-28': [
      { goal: 'oppe', slot: 'parallel', text: 'JAVA OPPE (60m): Nested/Inner Classes, Anonymous Classes, Functional Interfaces & Optional' },
      { goal: 'iitmds', slot: 'parallel', text: 'MAD-2 (30m): Async Tasks with Celery + Redis Broker & Scheduled Periodic Jobs' }
    ],
    '2026-12-29': [
      { goal: 'oppe', slot: 'parallel', text: 'JAVA OPPE (60m): Full Past OPPE Mock #2 (Strict 90-Min Simulation — Zero Auto-Complete)' },
      { goal: 'iitmds', slot: 'parallel', text: 'PDSA (40m): Dynamic Programming (Memoization, Grid Paths, LCS, Knapsack, Matrix Chain)' }
    ],
    '2026-12-30': [
      { goal: 'oppe', slot: 'parallel', text: 'JAVA OPPE (60m): Patch weak spots from Mock #2 + Exception/Cloning/Comparator drills' },
      { goal: 'iitmds', slot: 'parallel', text: 'MAD-2 (30m): Redis / Flask-Caching, Cache Invalidation, CORS/CSRF/XSS Security & Exports' }
    ],
    '2026-12-31': [
      { goal: 'oppe', slot: 'parallel', text: 'JAVA OPPE (60m): Full Past OPPE Mock #3 (Collections + Streams + Inheritance Combo)' },
      { goal: 'iitmds', slot: 'parallel', text: 'JAVA Theory (30m): Concurrency, Threads, Synchronization & Reflection quick notes' }
    ],
    '2027-01-01': [
      { goal: 'oppe', slot: 'parallel', text: 'JAVA OPPE (75m): Final Timed Mock #4 + Dry-run common syntax pitfalls (Scanner/BufferedReader, Map iteration)' }
    ],
    '2027-01-02': [
      { goal: 'oppe', slot: 'parallel', text: 'JAVA OPPE EVE (45m): Light cheat-sheet review (Collections, Streams, Exceptions) + Test webcam/portal setup' }
    ],
    '2027-01-03': [
      { goal: 'oppe', slot: 'parallel', text: '🎯 JAVA OPPE EXAM DAY! Read specs twice, verify null/empty/duplicate edge cases before submitting.' },
      { goal: 'iitmds', slot: 'parallel', text: 'Post-OPPE (20m): Decompress & switch IITM DS gear to Final Sem Sprint (7 days left!)' }
    ],
    '2027-01-04': [
      { goal: 'iitmds', slot: 'parallel', text: 'PDSA Sprint (60m): Full Trees, Graphs & Shortest Paths PYQ Sheet (20 End-Term Qs)' },
      { goal: 'iitmds', slot: 'parallel', text: 'MAD-2 Sprint (45m): Full Vue.js + Router + Vuex Past End-Term MCQs' }
    ],
    '2027-01-05': [
      { goal: 'iitmds', slot: 'parallel', text: 'JAVA Sprint (60m): End-Term Theory — Inheritance, Polymorphism, Generics, Wildcards & Type Checking PYQs' },
      { goal: 'iitmds', slot: 'parallel', text: 'PDSA Sprint (45m): DP, Greedy & String Matching (KMP/Boyer-Moore/Tries) PYQs' }
    ],
    '2027-01-06': [
      { goal: 'iitmds', slot: 'parallel', text: 'MAD-2 Sprint (60m): Flask APIs, Auth/JWT, Celery, Redis Caching & Security (XSS/CSRF/CORS) PYQs' },
      { goal: 'iitmds', slot: 'parallel', text: 'JAVA Sprint (45m): Streams, Functional Interfaces, Exceptions, Reflection & Concurrency PYQs' }
    ],
    '2027-01-07': [
      { goal: 'iitmds', slot: 'parallel', text: 'PDSA Mock (60m): Attempt 1 Full Past IITM DS PDSA End-Term Paper + Review' },
      { goal: 'iitmds', slot: 'parallel', text: 'MAD-2 Mock (45m): Attempt 1 Full Past IITM DS MAD-2 End-Term Paper + Review' }
    ],
    '2027-01-08': [
      { goal: 'iitmds', slot: 'parallel', text: 'JAVA Mock (60m): Attempt 1 Full Past IITM DS JAVA End-Term Paper + Review' },
      { goal: 'iitmds', slot: 'parallel', text: 'Weak-Topic Patch (45m): Revisit top mistakes across PDSA, JAVA & MAD-2' }
    ],
    '2027-01-09': [
      { goal: 'iitmds', slot: 'parallel', text: 'IITM DS Final Pass (90m): Rapid concept flip-through for PDSA + JAVA + MAD-2; verify admit card & exam center' }
    ],
    '2027-01-10': [
      { goal: 'iitmds', slot: 'parallel', text: '🎯 IITM DS FINAL SEM EXAM DAY (PDSA, JAVA, MAD-2)! Execute cleanly — starting tomorrow, 100% laser focus shifts to GATE 2027!' }
    ],
    '2027-01-17': [
      { goal: 'svuvm', slot: 'parallel', text: 'SV/UVM Light Pulse (25m optional): Watch SV Data Types, Arrays & Interfaces (Sec 3–4)' }
    ],
    '2027-01-24': [
      { goal: 'svuvm', slot: 'parallel', text: 'SV/UVM Light Pulse (25m optional): Watch SV OOP & Classes intro (Sec 5) — aligns directly with your JAVA OOP!' }
    ],
    '2027-01-31': [
      { goal: 'svuvm', slot: 'parallel', text: 'SV/UVM Light Pulse (25m optional): Watch SV Randomization & Mailboxes (Sec 5–6)' }
    ],
    '2027-02-07': [
      { goal: 'svuvm', slot: 'parallel', text: 'SV/UVM Light Pulse (20m optional): Preview OVM/UVM Layered Architecture — full hands-on SV → UVM sprint starts 14 Feb!' }
    ]
  },

  gateSyllabus: [
    {
      id: 'ga',
      name: '1. General Aptitude (GA)',
      marks: '15 Marks',
      scheduledDays: 'Daily Night Slot + Weekend Drills',
      pyqTarget: 150,
      defaultStatus: 'Pending',
      topics: [
        'Verbal Aptitude: Grammar, Tenses, Articles, Prepositions, Vocabulary, Reading Comprehension, Critical Reasoning',
        'Quantitative Aptitude: Data Interpretation (Graphs/Tables), Percentages, Ratios, Powers/Exponents, Series, Mensuration, Permutations & Probability',
        'Analytical & Spatial Aptitude: Logic, Deduction, Analogy, Paper Folding/Cutting, 2D/3D Transformations'
      ]
    },
    {
      id: 'math',
      name: '2. Engineering Mathematics',
      marks: '13 Marks',
      scheduledDays: 'Daily Night Slot + Weekend Sprints',
      pyqTarget: 200,
      defaultStatus: 'Pending',
      topics: [
        'Linear Algebra: Vector Space, Basis, Linear Dependence, Matrix Algebra, Rank, Eigenvalues & Eigenvectors, Cayley-Hamilton',
        'Calculus: Mean Value Theorems, Taylor Series, Partial Derivatives, Maxima/Minima, Multiple Integrals, Vector Calculus (Grad, Div, Curl, Line/Surface/Volume Integrals)',
        'Differential Equations: 1st Order Linear/Nonlinear ODEs, Higher Order Linear ODEs, Cauchy-Euler, PDEs (Wave, Heat, Laplace)',
        'Complex Analysis: Analytic Functions, Cauchy-Riemann Eqs, Cauchy Integral Theorem/Formula, Taylor/Laurent Series, Residue Theorem',
        'Probability & Statistics: Mean, Median, Mode, Std Dev, Conditional Probability, Bayes Theorem, Random Variables, Binomial/Poisson/Normal Distributions',
        "Numerical Methods: Newton-Raphson, Secant, Trapezoidal & Simpson's Rules, Runge-Kutta Method"
      ]
    },
    {
      id: 'networks',
      name: '3. Network Theory',
      marks: '8–10 Marks',
      scheduledDays: 'Days 1–2 (P1) • Day 35/37 (P2) • Day 46 (P3)',
      pyqTarget: 140,
      defaultStatus: 'Pending',
      topics: [
        'Node & Mesh Analysis, Dependent Sources, Star-Delta, Superposition, Thevenin, Norton, Maximum Power Transfer, Reciprocity',
        'Transient Analysis: 1st Order RL/RC & 2nd Order RLC Circuits (Initial/Final Conditions, Time Constant, Damping)',
        'Sinusoidal Steady State: Phasors, Complex Power, Resonance (Series/Parallel, Q, BW), Coupled Circuits, Graph Theory',
        'Two-Port Networks: Z, Y, h, g, ABCD Parameters, Symmetry, Reciprocity & Interconnections'
      ]
    },
    {
      id: 'signals',
      name: '4. Signals & Systems',
      marks: '8–10 Marks',
      scheduledDays: 'Days 3–6 (P1) • Day 36/37 (P2) • Day 46 (P3)',
      pyqTarget: 150,
      defaultStatus: 'Pending',
      topics: [
        'Continuous & Discrete Signals, Shifting/Scaling/Reversal, Energy/Power, System Properties (LTI, Causal, BIBO Stable)',
        'LTI Systems: Continuous & Discrete Convolution, Impulse & Step Response',
        "Fourier Analysis: CTFS, CTFT (Properties, Duality, Parseval's), DTFT, DFT & FFT Complexity",
        'Laplace & Z-Transforms: ROC Properties, Pole-Zero Analysis, Initial/Final Value Theorems, Inverse Transforms',
        'Sampling Theorem: Nyquist Rate, Aliasing, Signal Reconstruction'
      ]
    },
    {
      id: 'control',
      name: '5. Control Systems',
      marks: '8–10 Marks',
      scheduledDays: 'Days 7–10 (P1) • Day 38 (P2) • Day 46 (P3)',
      pyqTarget: 150,
      defaultStatus: 'Pending',
      topics: [
        "Block Diagram Reduction, Signal Flow Graphs (Mason's Gain Formula), Feedback Sensitivity",
        'Time-Domain Analysis: 1st & 2nd Order Step Response (ωn, ζ, tr, tp, ts, %Mp), System Type & Steady-State Error (Kp, Kv, Ka)',
        'Stability: Routh-Hurwitz Criterion (Special Cases), Root Locus Construction & Gain Calculation',
        'Frequency Response: Bode Plots, Polar Plots, Nyquist Stability Criterion, Gain Margin & Phase Margin',
        'Compensators (Lead, Lag, Lead-Lag, PID) & State-Space Model (State Transition Matrix, Controllability, Observability)'
      ]
    },
    {
      id: 'digital',
      name: '6. Digital Circuits',
      marks: '7–9 Marks',
      scheduledDays: 'Days 11–13 (P1) • Day 39 (P2) • Day 46 (P3)',
      pyqTarget: 150,
      defaultStatus: 'Pending',
      topics: [
        "Number Representations (2's Complement, Floating Point), Boolean Algebra, K-Maps, Prime Implicants",
        'Combinational Circuits: Logic Gates, Adders/Subtractors, MUX/DEMUX, Decoders, Encoders, Comparators, Hazards',
        'Sequential Circuits: Latches, Flip-Flops (SR, JK, D, T), Setup/Hold Time, Max Clock Freq, Ripple & Synchronous Counters, Shift Registers, Mealy/Moore FSMs',
        'Data Converters & Memories: R-2R & Weighted DAC, Flash/SAR/Dual-Slope ADC, ROM, SRAM, DRAM, CMOS/TTL Logic Families'
      ]
    },
    {
      id: 'edc',
      name: '7. Electronic Devices (EDC)',
      marks: '8–10 Marks',
      scheduledDays: 'Days 15–18 (P1) • Day 40 (P2) • Day 47 (P3)',
      pyqTarget: 150,
      defaultStatus: 'Pending',
      topics: [
        'Semiconductor Physics: Energy Bands, Intrinsic/Extrinsic Carriers, Fermi Level, Mass Action Law, Drift/Diffusion, Einstein Relation, Continuity Equation',
        'P-N Junctions: Built-in Potential, Depletion Width, Electric Field, Junction/Diffusion Capacitance, Zener/Avalanche Breakdown, LED, Photodiode, Solar Cell',
        'BJT & MOS Physics: BJT Current Components, Early Effect, Ebers-Moll; MOS Capacitor (Accumulation/Depletion/Inversion, Flat-Band & Threshold Voltage, C-V Curves), MOSFET I-V (Linear/Saturation), Channel Length Modulation, CMOS Inverter'
      ]
    },
    {
      id: 'analog',
      name: '8. Analog Circuits',
      marks: '8–10 Marks',
      scheduledDays: 'Days 19–25 (P1) • Day 40 (P2) • Day 47 (P3)',
      pyqTarget: 160,
      defaultStatus: 'Pending',
      topics: [
        'Diode Circuits: Clippers, Clampers, Half/Full/Bridge Rectifiers, Zener Regulators',
        'BJT & MOSFET Biasing, Small-Signal Models (Hybrid-π, T-model), Single-Stage Amplifiers (CE, CB, CC, CS, CG, CD — Av, Rin, Rout)',
        'Multi-Stage & Differential Amplifiers: Cascode, Current Mirrors, Diff-Amp CMRR, Frequency Response (Miller Effect, fT)',
        'Op-Amps & Oscillators: Inverting/Non-Inverting, Integrator, Differentiator, Schmitt Trigger, Slew Rate, GBW, Feedback Topologies, RC/Wien-Bridge/LC Oscillators'
      ]
    },
    {
      id: 'comm',
      name: '9. Communications',
      marks: '8–10 Marks',
      scheduledDays: 'Days 26–29 (P1) • Day 41 (P2) • Day 47 (P3)',
      pyqTarget: 160,
      defaultStatus: 'Pending',
      topics: [
        'Random Processes: WSS/Ergodic Processes, Autocorrelation, Power Spectral Density (PSD), White & Narrowband Gaussian Noise',
        "Analog Comm: AM, DSB-SC, SSB, VSB, FM & PM (Carson's Rule, Superheterodyne Receiver, SNR)",
        'Digital Baseband: Quantization Noise, PCM (SQNR), DPCM, Delta Modulation, Line Coding, ISI & Nyquist Pulse Shaping',
        'Digital Passband & Info Theory: ASK, PSK, FSK, QAM Constellations, Matched Filter, BER (Q-function), Entropy, Mutual Information, Shannon Channel Capacity, Huffman & Block Codes'
      ]
    },
    {
      id: 'emft',
      name: '10. Electromagnetics (EMFT)',
      marks: '7–9 Marks',
      scheduledDays: 'Days 30–34 (P1) • Day 41 (P2) • Day 47 (P3)',
      pyqTarget: 150,
      defaultStatus: 'Pending',
      topics: [
        "Maxwell's Equations, Boundary Conditions, Uniform Plane Waves (Lossless, Lossy, Good Conductor, Skin Depth, Poynting Vector)",
        "Polarization (Linear, Circular, Elliptical), Normal & Oblique Wave Reflection/Refraction (Snell's Law, Brewster Angle)",
        'Transmission Lines: Characteristic Impedance, Zin, Reflection Coefficient Γ, VSWR, Quarter-Wave Transformer, Stub Matching, Smith Chart',
        'Waveguides, Fibers & Antennas: Rectangular Waveguides (TE/TM Modes, Cutoff Freq, Dominant TE10, vp/vg), Optical Fiber (NA, V-Number), Dipole Antennas, Gain, Directivity, Friis Formula'
      ]
    }
  ],

  // 10 Clash-Free Full-Length Weekend Simulations (7 Mocks + 3 Official GATE Papers)
  gateMocks: [
    { id: 'mock1', name: 'Mock 1 (Sunday)', date: '2026-12-27', displayDate: '27-Dec-2026' },
    { id: 'mock2', name: 'Mock 2 (Saturday — Pre-OPPE)', date: '2027-01-02', displayDate: '02-Jan-2027' },
    { id: 'mock3', name: 'Mock 3 (Saturday — Pre-IITM DS)', date: '2027-01-09', displayDate: '09-Jan-2027' },
    { id: 'mock4', name: 'Mock 4 (Sunday)', date: '2027-01-17', displayDate: '17-Jan-2027' },
    { id: 'mock5', name: 'Mock 5 (Saturday — Full Syllabus)', date: '2027-01-23', displayDate: '23-Jan-2027' },
    { id: 'gate2024', name: 'GATE 2024 EC Paper (Sunday)', date: '2027-01-24', displayDate: '24-Jan-2027', official: true },
    { id: 'mock6', name: 'Mock 6 (Saturday)', date: '2027-01-30', displayDate: '30-Jan-2027' },
    { id: 'gate2025', name: 'GATE 2025 EC Paper (Sunday)', date: '2027-01-31', displayDate: '31-Jan-2027', official: true },
    { id: 'gate2026', name: 'GATE 2026 EC Paper (Saturday)', date: '2027-02-06', displayDate: '06-Feb-2027', official: true },
    { id: 'mock7', name: 'Mock 7 (Sunday — Final Mock)', date: '2027-02-07', displayDate: '07-Feb-2027' }
  ],

  javaOppeChecklist: [
    {
      id: 'oppe-oop',
      title: '1. OOP, Inheritance & Dynamic Dispatch',
      items: [
        'Classes, Constructors, super/this chaining, static & final modifiers',
        'Abstract Classes vs Interfaces, Default Interface Methods, Multiple Interface Implementation',
        'Polymorphism, Dynamic Method Dispatch, Upcasting/Downcasting & instanceof',
        'Object methods: equals(), hashCode(), toString(), Shallow vs Deep Copy (Cloneable)'
      ]
    },
    {
      id: 'oppe-coll',
      title: '2. Collections & Sorting',
      items: [
        'ArrayList, LinkedList, Stack, Queue, PriorityQueue & Deque operations',
        'HashMap, LinkedHashMap, TreeMap (getOrDefault, putIfAbsent, entrySet iteration)',
        'HashSet, TreeSet & custom object uniqueness (equals + hashCode contract)',
        'Comparable<T> vs Comparator<T> (multi-key sorting with Comparator.comparing)'
      ]
    },
    {
      id: 'oppe-gen',
      title: '3. Generics, Exceptions & Streams',
      items: [
        'Generic Classes & Methods, Upper/Lower Bounded Wildcards (? extends / ? super)',
        'Checked vs Unchecked Exceptions, Custom Exception classes, try-catch-finally',
        'Streams API: filter, map, flatMap, sorted, distinct, reduce, collect(Collectors.groupingBy/toMap)',
        'Functional Interfaces (Predicate, Function, Consumer, Supplier), Lambdas & Optional'
      ]
    },
    {
      id: 'oppe-drills',
      title: '4. Timed Live Coding Drills (OPPE Simulation)',
      items: [
        'Practice Scanner / input parsing pitfalls (nextInt followed by nextLine)',
        'Complete Past JAVA OPPE Mock #1 (90 mins, no IDE autocomplete)',
        'Complete Past JAVA OPPE Mock #2 (90 mins, edge-case testing)',
        'Complete Past JAVA OPPE Mock #3 (90 mins, Streams + Collections combo)',
        'Complete Past JAVA OPPE Mock #4 (Final Dress Rehearsal by 01 Jan)'
      ]
    }
  ],

  iitmdsSubjects: [
    {
      id: 'pdsa',
      name: 'PDSA',
      fullName: 'Programming, Data Structures & Algorithms using Python',
      color: '#10b981',
      units: [
        'Complexity Analysis: Big-O, Recurrences, Master Theorem & Python built-in complexities',
        'Searching & Sorting: Binary Search, Selection, Insertion, Merge Sort, Quick Sort, Stability',
        'Linear Structures: Linked Lists, Stacks, Queues & Applications',
        'Trees & Heaps: Binary Trees, BST (Insert/Delete/Traversal), AVL Rotations, Min/Max Heaps',
        'Graph Traversals: Adjacency List/Matrix, BFS, DFS, Connected Components, Cycle Detection',
        'Weighted Graphs: Dijkstra, Bellman-Ford, Floyd-Warshall, Topological Sort (DAGs)',
        'Minimum Spanning Trees: Prim & Kruskal Algorithms + Union-Find (Disjoint Sets)',
        'Greedy & Dynamic Programming: Interval Scheduling, Huffman, Memoization, LCS, Knapsack, Grid Paths',
        'String Algorithms & Hashing: Pattern Matching (KMP / Boyer-Moore), Tries & Hash Tables',
        'Solve 3 Past IITM DS PDSA End-Term Papers'
      ]
    },
    {
      id: 'java',
      name: 'JAVA',
      fullName: 'Programming Concepts using Java (End-Term Theory)',
      color: '#f59e0b',
      units: [
        'JVM, Bytecode, Memory Areas (Stack vs Heap), Primitives vs References & Autoboxing',
        'Access Modifiers, Encapsulation, Constructors, Static Blocks & Packages',
        'Inheritance, Subtyping, Dynamic Dispatch, Method Overloading vs Overriding',
        'Abstract Classes, Interfaces, Multiple Inheritance Conflicts & Inner/Anonymous Classes',
        'Generics, Type Erasure, Subtyping of Generic Types & Wildcards (PECS rule)',
        'Collections Hierarchy, Iterators, Fail-Fast vs Fail-Safe, Hashing Contracts',
        'Exception Hierarchy, Propagation, Checked/Unchecked Rules & Assertions',
        'Functional Programming in Java: Lambdas, Streams, Method References & Closures',
        'Concurrency & Reflection: Threads, Runnable, synchronized, Deadlocks, Class<?> metadata',
        'Solve 3 Past IITM DS JAVA End-Term Papers'
      ]
    },
    {
      id: 'mad2',
      name: 'MAD-2',
      fullName: 'Modern Application Development II',
      color: '#06b6d4',
      units: [
        'JavaScript ES6+ Foundations: Event Loop, Promises, async/await, Fetch API, Closures & DOM',
        'Vue.js Core: Reactivity, Data Binding, Directives (v-if, v-for, v-model), Computed vs Watchers',
        'Vue Components: Props, Custom Events ($emit), Slots & Lifecycle Hooks',
        'Vue Router & State Management: SPA Routing, Navigation Guards, Vuex/Pinia (State, Getters, Mutations, Actions)',
        'Backend REST APIs: Flask + Flask-RESTful, HTTP Status Codes, Serialization & SQLAlchemy ORM',
        'Authentication & Security: Token/JWT Auth, Role-Based Access Control (RBAC), CORS, CSRF, XSS',
        'Async Backend Jobs: Celery Workers, Redis Message Broker, Scheduled Periodic Tasks (Celery Beat)',
        'Performance & Caching: Redis / Flask-Caching, Memoization, Cache Expiration & Invalidation',
        'Exports, Webhooks & Notifications: CSV/PDF Batch Export, Email/Webhook Alerts & PWA basics',
        'Solve 3 Past IITM DS MAD-2 End-Term Papers'
      ]
    }
  ],

  defaultSvuvmCourses: [
    {
      id: 'svuvm-1',
      title: '1. SOC Verification using SystemVerilog',
      code: 'Ramdas Mozhikunnath M • Do First (Foundation)',
      dueDate: '2027-02-20',
      modules: [
        { id: 'sv-s1', text: 'Sec 1: Welcome, SoC & VLSI Design Flows, Setup Guide + Quiz 1', done: false },
        { id: 'sv-s2', text: 'Sec 2: Verification Basics, Planning, Metrics, Simulation/Formal/Assertions + Quiz 2', done: false },
        { id: 'sv-s3a', text: 'Sec 3A: SV Basics — Data Types, Operators, Loops, Flow Control, Tasks & Functions + Quiz 3', done: false },
        { id: 'sv-s3b', text: 'Sec 3B: SV Arrays & Queues + Exercise 2 (Coding DUT to be verified)', done: false },
        { id: 'sv-s4', text: 'Sec 4: Interfaces, Programs, Clocking Blocks & TB-DUT Connectivity + Exercise 3 + Quiz 4', done: false },
        { id: 'sv-s5a', text: 'Sec 5A: OOP in SV (Classes, Objects, Handles, Virtual Interfaces) + Quiz 5', done: false },
        { id: 'sv-s5b', text: 'Sec 5B: Random Constraints & Usages (Part 1 & 2) + Exercise 4 (Class-based TB)', done: false },
        { id: 'sv-s6a', text: 'Sec 6A: Processes/Threads (fork-join/join_any/join_none), Mailboxes, Events & Semaphores', done: false },
        { id: 'sv-s6b', text: 'Sec 6B: Exercise 5 (Mailbox TB Connections) + Exercise 6 (Top TB Compile & Sim) + Quiz 6', done: false }
      ]
    },
    {
      id: 'svuvm-2',
      title: '2. Learn to build OVM & UVM Testbenches from scratch',
      code: 'Ramdas Mozhikunnath M • Do Second (UVM)',
      dueDate: '2027-02-28',
      modules: [
        { id: 'uvm-s1', text: 'Sec 1: Intro, Need for Standard Verification Methodologies & Layered TB Architecture', done: false },
        { id: 'uvm-s2a', text: 'Sec 2A: OVM/UVM Concepts & TLM Basics — Ports, Exports, FIFOs, Analysis Ports/FIFOs', done: false },
        { id: 'uvm-s2b', text: 'Sec 2B: Assignment 1 (Producer-Consumer TLM Simulation) + Quiz 1', done: false },
        { id: 'uvm-s3a', text: 'Sec 3A: TB Components — Hierarchy, Driver, Sequencer, Sequencer-Driver Connection & Monitor', done: false },
        { id: 'uvm-s3b', text: 'Sec 3B: Agent, Environment, Test Class, Component Connections & Simulation Phases + Quiz', done: false },
        { id: 'uvm-s4', text: 'Sec 4: OVM/UVM Factory Patterns, Configuration Objects & End-of-Test Mechanisms', done: false },
        { id: 'uvm-s5a', text: 'Sec 5A: Sequence-Based Stimulus — Sequence Items, Sequences & Sequencer/Driver APIs', done: false },
        { id: 'uvm-s5b', text: 'Sec 5B: Sequence Generation Styles & Virtual Sequences', done: false },
        { id: 'uvm-s6', text: 'Sec 6: Hands-On Project — Complete UVM Verification Environment for APB Bus Protocol', done: false }
      ]
    }
  ]
};
