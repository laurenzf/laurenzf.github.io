/* =====================================================================
   content.js  ·  EVERYTHING YOU EDIT LIVES IN THIS FILE.
   index.html is the engine. You should not need to open it.

   The rules that keep it from breaking:
     - Text goes inside "double quotes". Every item in a list ends with a comma, except the last.
     - To use a quote mark inside text, write \" instead of ".
     - If the page goes blank after an edit, you dropped a comma, quote, or bracket near what you just changed.

   ADD A PHOTO to a project: put the file in the images folder, then add to that project's images list:
       { src: "images/gimbal.jpg", alt: "what the photo shows", caption: "short caption" },
   ADD A CAD DRAWING: put the PNG or JPG in images/drawings (and the PDF in files, if you have one), then add
   to that project's drawings list:
       { src: "images/drawings/nozzle.png", title: "Nozzle", number: "LF-001", rev: "A", pdf: "files/nozzle.pdf" },
     number, rev, and pdf are optional.
   ADD A VIDEO: { video: "https://youtu.be/...", caption: "what it shows" } in an images list.
   ADD A PROJECT: copy a whole { ... } block in FEATURED (big projects that open a full viewer) or CARDS
   (small builds), paste it after the comma of the previous block, and change the text. Give it a new id.
   NUMBER LABELS (third item in a stat or spec): "designed", "simulated", "estimated", "tested", "planned", or null.
   ===================================================================== */
const SITE = {
  name: "Laurenz Felix",
  eyebrow: "UC Irvine · Class of 2028",
  headline: "Laurenz Felix",
  status: "U.S. citizen · Summer 2027 internships",       // the small badge above your name; set to "" to hide it
  lede: "Chemical engineering student with a materials science minor. I design, build, and test <b>rockets and propulsion hardware</b>. Looking for roles in <b>propulsion test, materials and processes, fluid systems, or process and manufacturing</b>.",
  secondHeadline: "Working toward propulsion.",
  secondLede: "Right now that means the <b>cold-gas thruster</b> for our club's CubeSat, a <b>thrust bench</b> I rebuilt and am calibrating to measure an electric ducted fan, and my <b>Level 1 rocket</b> with its own avionics and onboard camera.",
  now: "Getting my EDF thrust bench from a provisional calibration to a final one, working through the valve trade study for our CubeSat thruster, and waiting on a launch date for my Level 1 rocket, planned for about February 2027.",
  builtWith: "<b>How this site was made:</b> I built it with help from Claude, Anthropic's AI assistant. Claude wrote most of the site code and helped me edit the writing and make some of the charts and renders. The projects, measurements, photos, and decisions are mine, and every number is labeled so you can tell what was actually tested.",  // footer credit; set to "" to hide
  resumeUrl: "files/Laurenz_Felix_Resume.pdf",  // the PDF lives in the files folder
  showTeamDetails: false,                        // shows teamOnly and teamImages, if a project has them. This file is public, so keep unapproved results out of it
  game: true,                                    // the "Fly the rocket" game button (computers only); set false to remove it
  showPlaceholders: false,                       // empty photo and drawing slots; set false to hide them
  earthMap: "images/earth-cute.png",            // the stylized Earth at the bottom
  moonMap: "images/moon-2k.jpg",                 // NASA LRO color map (public domain)
  moonMapSmall: "images/moon-1k.jpg",            // lighter copy for phones
  home: { name: "Irvine, California", lat: 33.68, lon: -117.83 }   // the pin on the Earth at the bottom
};

/* Section headings: [small label, big heading, optional line under it] */
const SECTIONS = {
  projects: ["Projects", "Hardware I have designed, built, and tested", "Three case studies, then smaller builds. Open one for the full story, photos, and drawings. Every number says whether it was designed, simulated, estimated, or tested."],
  more: ["More builds"],
  about: ["About", "It started with a book fair"],
  skills: ["Skills", "Tools I can talk through in an interview"],
  credentials: ["Licenses, training, and teams"],
  leadership: ["Leadership", "Outreach and community"],
  contact: ["Contact", "Get in touch"]
};

const NAV = [["projects", "Projects"], ["research", "Research"], ["about", "About"], ["skills", "Skills"], ["leadership", "Leadership"], ["contact", "Contact"]];

const RESEARCH = {
  label: "Research",
  title: "Why chipmaking still depends on forever chemicals",
  role: "Irvine Hacker Fab · Semiconductor Fabrication Research Intern · Oct to Dec 2026",
  status: "Literature review complete · Presented Nov 23, 2026",
  slidesUrl: "files/Felix_PFAS_Slides.pdf",   // export your slides as PDF with this name into files/; the button shows up once the file is there
  photo: { src: "images/pfas-presenting.jpg", alt: "Laurenz presenting at the Irvine Hacker Fab showcase, holding a microphone next to the projector screen.", caption: "Presenting at the Hacker Fab showcase." },
  paperUrl: "files/Felix_PFAS_Literature_Review.pdf",
  paperTitle: "Forever Chemicals in Chipmaking: Can Green Chemistry Replace PFAS in Photoresists?",
  body: [
    "I was one of 20 students in a one-quarter semiconductor fabrication internship at the Irvine Hacker Fab. We learned the fab process, picked a topic, and researched it ourselves.",
    "My topic is PFAS in photoresists: why the resists used in lithography rely on them, and whether greener chemistry can replace them. I wrote an 11-page literature review that compares the options using four of the 12 Principles of Green Chemistry. This is literature research, not lab work.",
    "I got into this through lithography. I wanted to know what goes on inside the machines ASML builds, and found out the resists still depend on PFAS even though we know it is harmful.",
    "It is also personal. The Philippines, where my parents are from, is building up its chip industry, and I care about who ends up living next to that chemistry."
  ],
  findings: [
    "Fluorine makes the photoacid generator's acid strong, keeps it from evaporating, and keeps it from spreading and blurring the pattern. That is why it is hard to replace.",
    "About 0.1% of the PFAS used in lithography stays in the chip. Almost all of the rest ends up in wastewater or solvent waste, according to an industry mass-balance model.",
    "Anti-reflective top coatings, not the acid generators, cause well over 95% of the PFAS that reaches wastewater, so they are the easiest place to start.",
    "Fluorine-free acid generators exist, but the same one can beat a fluorinated version in one resist recipe and lose in another, so each one has to be tuned.",
    "The resist in the shared Hacker Fab patterning procedure is an older DNQ-novolac type with no acid generator, and its Safety Data Sheet lists no fluorinated ingredients."
  ],
  conclusion: "My take: phase PFAS out of resists gradually, starting with anti-reflective coatings, and swap acid generators one resist type at a time once a replacement is shown to be safer, not just PFAS-free.",
  facts: [
    ["Literature review", "11 pages, 13 sources, 6 original figures"],
    ["Presentation", "A 3-minute talk plus Q&A on Nov 23, 2026, to industry professionals, UCI faculty, the Hacker Fab cohort, and the other Hacker Fab teams."],
    ["Method", "Literature review using four of the 12 Principles of Green Chemistry: prevention, safer chemicals, catalysis, and design for degradation."]
  ],
  also: [
    { title: "Nuclear thermal rockets vs. chemical rockets", meta: "CBE 176, Nuclear and Radiochemistry · Team literature review, team of 5 · Fall 2026", status: "My section complete · Fall 2026",
      body: "A five-person literature review, presented as a slide deck. Our group covered how a nuclear thermal rocket works and how it compares with a chemical rocket. My section was the state of the art, backed by data from peer-reviewed papers and NASA reports. Nuclear roughly doubles specific impulse (about 900 s vs 452 s for the RS-25) but has around 1/20 the thrust-to-weight, so it fits long burns in space, not launch. The real bottleneck is materials: hot hydrogen erodes and cracks the fuel, so Isp is capped by how hot the fuel can survive. I compared graphite composite, cermet, and TRISO fuels, traced the Rover/NERVA ground tests through DARPA's DRACO program (canceled in 2025), and closed on nuclear electric propulsion as the likely next step.",
      slidesUrl: "files/Felix_NTR_Slides.pdf" }
  ],
  figures: [
    { src: "images/pfas-fate.png", alt: "Bar chart of where photolithography PFAS ends up in 2024: wastewater 48.2%, incinerated solvent waste 47.8%, collected aqueous waste 2.8%, solid waste 0.5%, dry etching 0.5%, stays in the chip 0.1%.", caption: "Where the PFAS used in lithography ends up, from Dammel and Speed's 2024 mass-balance model. My chart." },
    { src: "images/pfas-resist-process.png", alt: "Four-step diagram of a chemically amplified resist: UV exposure through a mask, acid forms in the exposed area, post-exposure bake, and develop.", caption: "How a chemically amplified resist works. The acid generator in step 2 is where fluorine usually shows up. My diagram." },
    { src: "images/pfas-timeline.png", alt: "Timeline from 2011 to end of 2026: IBM fluorine-free PAG patent 2011, 2022 review, 2023 EU group restriction proposal, 2025 PFAS-free PAG and top coat in production, March 2026 EU committee opinion, final opinion expected end of 2026.", caption: "PFAS-free resist work alongside the EU restriction. My diagram." }
  ]
};

const FEATURED = [
  {
    id: "thruster", short: "CubeSat thruster",
    title: "Cold-gas thruster for a 12U CubeSat",
    meta: "Drag Sail Deorbit CubeSat · SEDS UCI · Propulsion Engineer · Oct 2026 to present",
    status: "In progress", done: false,
    summary: "A nitrogen cold-gas reaction control system for a student-built satellite. I own the valves and the throat and nozzle hardware: picking parts, sizing the throat from vendor data, and drawing ground and flight versions of the nozzle.",
    stats: [
      ["0.30 mm", "Sapphire jewel orifice as the nozzle throat", "designed"],
      ["0.84", "Discharge coefficient I backed out of the vendor's flow chart", "estimated"],
      ["71 to 72 s", "Ideal vacuum Isp, N2 at -15 C, expansion ratio 100, with and without the 15 degree cone loss", "estimated"],
      ["~48 mN", "Sea-level thrust per thruster at 90 psig, from the flow chart", "estimated"]
    ],
    blocks: [
      { h: "My part", list: [
        "I own the valves and the throat and nozzle hardware on the propulsion subteam, and I write the requirements for the thruster assembly.",
        "Selecting the solenoid valves and pressure transducers through a trade study. I score each option on propellant compatibility, pressure rating, flow, response time, leak rate, cycle life, power, mass, temperature range, flight heritage, cost, and lead time.",
        "Sizing the feed lines. For nitrogen at 20 C with a 30 m/s velocity limit, the minimum inner diameter per thruster comes out to 0.82, 0.67, and 0.58 mm at 100, 150, and 200 psi (designed)."
      ]},
      { h: "Sizing the throat", list: [
        "The throat is a sapphire jewel orifice: sharp-edged, cheap, and sold with a published flow chart.",
        "My first sizing assumed a perfect orifice. A sharp-edged hole only passes about 85% of the ideal flow, so I backed the real discharge coefficient (0.84) out of the vendor's air chart and resized. That made the hole about 8% bigger.",
        "The vendor's fittings are brass and rated to 100 psig, so ground tests have to stay at or below 90 psig. Flight would need the jewel pressed into a custom stainless body.",
        "A teammate wrote the team's Python isentropic sizing model, which covers thrust levels from 50 mN to 1 N. I used it for sizing and checked it against my own hand calculations. The results matched, and I flagged a few assumptions in it, like a gas temperature that was too warm for flight."
      ]},
      { h: "One jewel, two nozzles", list: [
        "Ground version: the jewel with a short straight bore after it, because a long expanding nozzle at sea level would make the flow separate.",
        "Flight version: the same jewel feeding a 15 degree cone out to 3.0 mm, an expansion ratio of 100, in a 316 stainless body about 1.8 g (designed).",
        "The bore right after the jewel is 0.35 mm, a bit bigger than the 0.30 mm jewel, so the jewel always sets the flow and the metal never does.",
        "I generated the geometry from a script with Claude's help, so changing one number rebuilds every part."
      ]},
      { h: "Learning flow simulation", p: "Before the design settled, I set up my first SolidWorks Flow Simulation study on an early 75 mN conical nozzle: nitrogen in, Mach contours through the throat and out the exit. It taught me how to set up boundary conditions, goals, and the mesh around a tiny throat. I treat it as practice, not a validated result." },
      { h: "Choosing the expansion ratio", p: "Going from an expansion ratio of 50 to 100 only buys about 0.8 s of ideal Isp at -15 C. Cold nitrogen also cools so much through the nozzle that, on paper, it crosses its condensation line around a ratio of 14. So bigger is not automatically better, and the cone vs bell and 50 vs 100 choice is still open." },
      { h: "The materials question", p: "The hardest tradeoff so far is the valve seal. One seal material holds much higher pressure but only works over a narrow temperature range. The other handles more heat at a lower pressure rating. Which one wins depends on the feed pressure the team settles on. For bench testing I'd use a cheap off-the-shelf valve, and the flight valve stays open until we can get one with flight heritage or qualify one ourselves." },
      { h: "Still open", p: "Flight chamber pressure, the flight valve, and the final nozzle shape are still being decided with the team. Nothing has been ordered or tested yet, so every number here is a calculation, not a measurement." }
    ],
    slots: [],
    images: [
      { src: "images/thruster-nozzle-section.png", paper: true, alt: "Half-section drawing of the flight nozzle: a 10-32 threaded body, a blue sapphire jewel throat of 0.30 mm at 6 mm, and a 15 degree cone opening to a 3.0 mm exit.", caption: "Flight nozzle cross-section: the jewel throat and the 15 degree cone (designed)." },
      { src: "images/thruster-first-flowsim.png", paper: true, alt: "SolidWorks Flow Simulation cut plot of a conical converging-diverging nozzle, colored by Mach number from 0 in the inlet to about 5 at the exit.", caption: "My first SolidWorks Flow Simulation: an early 75 mN conical nozzle, before the dimensions were final. Mach contours from my run, not validated (simulated)." },
      { src: "images/thruster-expansion-ratio.png", paper: true, alt: "Three charts versus expansion ratio: ideal vacuum Isp flattening out above 50, exit gas temperature dropping below the nitrogen condensation line near 14, and exit pressure falling far below sea level.", caption: "Why a bigger nozzle stops paying off with cold nitrogen. Ideal-gas calculation, not a measurement." },
      { src: "images/seds-dragsail-concept.jpg", paper: true, credit: "Concept sketch by SEDS leads", alt: "Line sketch of the Drag Sail Deorbit craft: a CubeSat body with a capture net on top, magnetic detumblers, thrusters on the sides, and four booms holding sail panels below.", caption: "Preliminary concept sketch of the whole craft, shared by the SEDS project leads. Not my drawing and not the final design. Thruster count is still under study." }
    ],
    drawings: []
  },
  {
    id: "edf", short: "EDF thrust bench",
    title: "EDF thrust bench",
    meta: "Personal project · Aug 2026 to present",
    status: "In progress · Provisional calibration done", done: false,
    cover: "images/edf-rig.jpg",   // the photo on the project card; leave out to use the first image
    summary: "A static thrust bench for a 50 mm electric ducted fan: a 5 kg load cell and HX711 read by a Teensy 4.1, logged in Python. My first calibration failed the up/down check. I reworked the rig and the second one passed. It is provisional, so there are no thrust numbers here yet.",
    stats: [
      ["2 runs", "Up/down calibrations. The first failed my hysteresis limit, the second passed (provisional)", "tested"],
      ["5 kg", "Load cell, read by an HX711 and a Teensy 4.1", null],
      ["300 ms", "Laptop link-loss cutoff in the bench firmware, plus a 2 s throttle ramp", "designed"],
      ["50 mm", "Electric ducted fan, 4900 KV, on a 40 A ESC and a 3S 2200 mAh LiPo", null]
    ],
    blocks: [
      { h: "The bench", list: [
        "A 5 kg load cell read by an HX711 on a Teensy 4.1. A Python script on my laptop sends throttle commands and logs the readings. The first version ran on an Arduino Nano.",
        "An inline watt meter between the 3S LiPo and the ESC for voltage, current, and power.",
        "The bench firmware only arms at zero throttle, ramps up over 2 seconds, and cuts power if the laptop link drops for 300 ms.",
        "The printed stand is on v4. Earlier versions struggled to hold the load cell and had the wrong hole sizes for mounting it to the base.",
        "The 50 mm fan came off my EDF flying wing, which is shelved for now."
      ]},
      { h: "Why there are no thrust numbers yet", p: "My first powered run worked, but the zero drifted between throttle steps and I had calibrated against a weight whose mass I had not checked. I threw those numbers out, rebuilt the rig, and started the calibration over. The fan has not run since. Thrust numbers go on this page once the final calibration passes." },
      { h: "Calibrating it", list: [
        "The fan pushes sideways, so a cord runs level from the fan mount, over a pulley, and down to a basket of calibration masses.",
        "I load the masses going up, then unload them going down. If the two disagree, the rig has hysteresis.",
        "I also logged the rig untouched to check drift, and compared lifting and pressing on the load to check friction.",
        "The pulley bracket, basket, and inlet guard are 3D printed. They were modeled with Claude's help."
      ]},
      { h: "What went wrong", p: "The first calibration failed the up/down check. I took apart and adjusted the pulley and added settling loads before the next run, and that one passed. I changed two things at once, so I can't say which one fixed it. The zero also moved between runs: handling the rig or a wire shifts it, and leaving the rig alone does not. Touching one load cell signal wire moved the reading, so I resoldered it. I have not proven what caused the largest shift, so I check the zero before and after loading." },
      { h: "Why it is still provisional", list: [
        "The basket has not been weighed yet.",
        "One bolt and the fan mount use temporary fasteners. Changing them means calibrating again.",
        "It only covers the light end of the range, so it needs heavier masses before a full-throttle run."
      ]},
      { h: "Firmware and logging", p: "The firmware reads the HX711, drives the ESC with servo pulses, and talks to a Python script on my laptop over serial. It only arms at zero throttle and cuts power if the link drops. I wrote it in the Arduino IDE with AI assistance." },
      { h: "Next", list: [
        "Weigh the basket, fit the final fasteners, and recalibrate.",
        "Run a measurement system analysis in Minitab (in training): repeatability, linearity, and gage R&R.",
        "Repeat throttle sweeps while logging voltage and current, then run a small designed experiment in Minitab.",
        "Write the whole thing up as a process engineering case study."
      ]}
    ],
    slots: [],
    images: [
      { src: "images/edf-rig.jpg", alt: "The black 50 mm ducted fan on a printed stand with a silver load cell, clamped to a desk, with a thin cord running level from the fan mount.", caption: "The rebuilt rig, December 2026. The cord pulls level on the fan mount and runs to the pulley." },
      { src: "images/edf-loadcell-rig.jpg", alt: "Close view of a silver bar load cell bolted upright between the printed base and the fan tower, with four thin wires.", caption: "The 5 kg load cell between the base and the fan tower." },
      { src: "images/edf-fixtures.jpg", alt: "Black 3D-printed calibration parts on a desk: a hanging basket, a pulley bracket with a table clamp, a pulley tire, and a round mesh inlet guard.", caption: "Printed calibration fixtures: basket, pulley bracket, pulley tire, and inlet guard." }
    ],
    drawings: []
  },
  {
    id: "rover", short: "Fire-extinguishing rover",
    title: "Fire-extinguishing rover",
    meta: "FUSION Engineering Project · Mechanical Subteam · Jan to May 2026",
    status: "Finished", done: true,
    summary: "A rover that drives over rough terrain and puts out fires. On a 16-person team (14 members and 2 directors), I was on the 6-person mechanical subteam, where a teammate and I designed the water delivery system: picking the pump, a two-axis nozzle gimbal, and a gravity-fed tank of about 400 mL.",
    stats: [
      ["~80%+", "Target accuracy, best of all teams", "tested"],
      ["~2 min", "Course time. The next team took 4 min", "tested"],
      ["2 awards", "Best Overall Project and Sponsor's Choice at FUSIONCON", null]
    ],
    blocks: [
      { h: "My part", list: [
        "Sketched the concept, worked out how the pieces fit together, and made the first CAD. My teammate cleaned up and refined the models.",
        "Proposed the two-axis gimbal. The chassis was a rocker-bogie, like the Mars rovers, so the body tilted on rough ground. I borrowed the idea from camera stabilizers to keep the stream on target.",
        "Started with a custom pump in CAD, then switched to an off-the-shelf pump once we ran into fluid problems we hadn't planned for.",
        "Chose a gravity-fed tank to take load off the pump.",
        "Built an AI-assisted Python model that graphed exit velocity, max height, and range against pump pressure and tube length, ignoring air drag (estimated)."
      ]},
      { h: "The build, from our poster", list: [
        "PVC pipe frame with printed PETG connectors and wood decks, 17.3 x 17 x 15 in.",
        "12.52 lb without water.",
        "Build cost: $277.62 for mechanical parts and $378.05 for electrical hardware."
      ]},
      { h: "What went wrong", p: "Late in the build, the water system leaked from almost every joint, and the water shorted the electrical team's PCB. We had spares, but the leak had to be fixed first. I sealed every tube joint with silicone and sanded the printed nozzle smooth so drops stopped clinging to the tip and dripping. We added a drip tray under the nozzle, covered the PCB, and rerouted the water lines away from the electronics so it couldn't short again. Our plastic-gear servos also burned out, so we upgraded to metal-gear servos and I redesigned their housings in CAD. After a lot of testing, the rover ran clean at competition." },
      { h: "What I would do differently", p: "Take on more of the CAD myself, refine the gimbal further, and add a way to change the stream so one nozzle can do more than shoot straight." }
    ],
    slots: [],
    images: [
      { src: "images/rover-final.jpg", alt: "The finished rover on a chair: a white PVC frame on four wheels with a gray printed water tank, a clear tube, and a two-axis nozzle gimbal on top.", caption: "The finished rover. PVC frame, printed tank and gimbal." },
      { src: "images/rover-poster.jpg", alt: "Laurenz standing next to the rover and the Rovercooked project poster on an easel.", caption: "With the rover and our poster at the project showcase." },
      { src: "images/rover-holding.jpg", alt: "Laurenz holding the rover in front of the poster, smiling.", caption: "Holding the rover after the showcase." }
    ],
    drawings: []
  }
];

const CARDS = [
  {
    title: "Level 1 high-power rocket",
    meta: "Zotckets at UCI · Sep 2026 to present",
    status: "Cert launch about Feb 2027",
    summary: "My certification rocket, designed for maximum apogee. I modeled the nose cone, fins, centering rings, and avionics bay, and built the flight logger. I picked a Von Karman nose cone because it simulated best and I like how it looks.",
    spec: [
      ["Apogee", "904 m at 12.4 s", "simulated"],
      ["Max velocity", "179 m/s (Mach 0.53)", "simulated"],
      ["Stability", "1.58 cal at rail exit, 2.6 cal at burnout", "simulated"],
      ["Motor", "AeroTech H135W", "designed"],
      ["Avionics bay", "v3. Drop tests broke v1 and v2", null],
      ["Rail exit speed", "19.2 m/s off a 7 ft rail", "simulated"],
      ["Ejection delay", "10 s set, 10.4 s optimum", "simulated"],
      ["Landing speed", "5.9 m/s under a 36 in chute", "simulated"],
      ["Nose cone, printed PETG", "148 g off the printer, before filler and paint", "tested"],
      ["Flight logger", "Feather RP2040 with barometer, IMU, GPS, and a 440 mAh LiPo", "designed"],
      ["Camera", "ESP32-S3 board on its own battery, isolated from the logger", "designed"],
      ["Camera ring", "74.7 mm ribs for a 74.2 mm measured tube", "designed"],
      ["Camera apogee cost", "About 20 m, before final weigh-in", "simulated"],
      ["Bay print", "PETG, 2 walls, 15% gyroid, 0.16 mm layers", "designed"],
      ["Separation", "At the coupler, not the nose cone", "designed"]
    ],
    images: [
      { src: "images/l1-omega-concept.jpg", paper: true, alt: "Render of the rocket in flight: white body with OMEGA in navy letters, a gold omega symbol, gold and navy bands, and navy swept fins.", caption: "Concept render of the OMEGA paint scheme." },
      { src: "images/l1-omega-angles.jpg", more: true, paper: true, alt: "The OMEGA rocket render shown from four sides: front, right, rear, and left.", caption: "Paint scheme from all four sides." },
      { src: "images/l1-openrocket.png", more: true, paper: true, alt: "OpenRocket side view of the rocket: Von Karman nose cone, two body tubes, and three swept fins, with the center of gravity ahead of the center of pressure.", caption: "My OpenRocket model (simulated)." },
      { src: "images/l1-openrocket-sim.png", paper: true, alt: "Four OpenRocket plots: altitude peaking at 904 m at 12.4 s, vertical velocity peaking at 179 m/s before burnout, H135W thrust curve over about 2 s, and stability margin rising from 1.58 to 2.6 calibers during the burn.", caption: "Simulated flight on the H135W with a 10 s delay, 5 mph wind, and a 7 ft rail. The delay lands 0.3 s before apogee, close to the 10.4 s optimum." },
      { src: "images/l1-camera-module-cad.png", more: true, paper: true, alt: "CAD render of the camera module: a long printed spine with mounts for the camera board and battery, between two split rings that press into the body tube.", caption: "My camera module assembly in CAD. It bolts to the avionics sled and holds the lens at the tube wall (designed)." },
      { src: "images/l1-sled-rings.jpg", alt: "The printed avionics sled on a table, with round centering ends and the logger, barometer, IMU, and GPS boards mounted along it.", caption: "The avionics sled with its round centering ends." },
      { src: "images/l1-bulkhead.jpg", alt: "A black printed bulkhead with a center hole seated inside the end of the body tube.", caption: "Printed PETG bulkhead seated in the body tube." },
      { src: "images/l1-avionics-sled.jpg", alt: "The printed avionics sled held in one hand: a Feather RP2040 Adalogger with a microSD card, a BMP581 barometer, an MPU-6050 IMU, and a GPS module, linked by STEMMA QT cables.", caption: "The flight logger on its sled: RP2040 logger with microSD, barometer, IMU, and GPS." }
    ],
    note: "I designed the nose cone, fins, centering rings, and avionics bay in SolidWorks. The nose cone is modeled from the Von Karman equation and printed in PETG. The fins and centering rings are laser-cut plywood, epoxied into the airframe. The bay took three versions. v1 was too thin to protect the electronics, and v2 was one piece, hard to print, and still too thin. Loaded with the electronics and standoffs, both broke when I dropped them at an angle. v3 is lighter and stays inside the body tube, so it never gets thrown out at ejection. The logger records to a microSD card, and I plan to fly it as a pure data logger with no radio. Splitting at the coupler keeps the bay away from motor heat, and the charge only has to separate one joint instead of pushing off the nose cone. The tradeoff is a slightly more top-heavy rocket. I also added an onboard camera: an ESP32-S3 board whose lens pokes through the tube wall. It runs on its own battery, 5 V boost converter, and MOSFET switch armed by a pull pin, so a camera fault can't take down the flight logger. The holder is four parts that each print flat, because supports damage my PEI plate. Calipers put the tube at 74.2 mm, not the 74.47 mm I had assumed, and printed ribs need a little interference, so I printed a 74.5 mm test ring and then went to 74.7 mm for the module. The camera module is the rocket's second bay, separate from the avionics bay. The camera now boots and joins Wi-Fi with its PSRAM turned off, and confirming the video stream is next."
  },
  {
    title: "Thrust vector control rocket",
    meta: "Personal project · Jun 2026 to present",
    status: "On hold · Gimbal survey done",
    summary: "A rocket that steers by gimbaling its motor. Before starting CAD I surveyed 12 published gimbal designs. They fail at the pivots and in calibration, and no source reported a measured mount temperature during a burn. Nothing is built yet: I have an OpenRocket model and the avionics parts.",
    images: [
      { src: "images/tvc-concept.png", paper: true, alt: "Line drawing of a generic two-axis ring gimbal: a motor tube inside an inner and outer ring, each ring driven by a servo and pushrod, with the thrust angled about 5 degrees.", caption: "Concept illustration of a generic 2-axis ring gimbal, to show the idea. Not my design." }
    ],
    spec: [
      ["Survey", "12 published gimbal designs, every number sourced", null],
      ["Motor", "Estes F15, 25.26 N peak", "designed"],
      ["Gimbal", "2-axis, MG90S metal-gear servos", "planned"],
      ["Liftoff mass", "679 g with avionics and battery, over my 595 g limit", "simulated"],
      ["Gimbal range", "±5° on one axis keeps 99.62% of thrust axial", "estimated"],
      ["Step 1", "Static-fire gimbal rig with the 50 mm fan as a reusable stand-in", "planned"]
    ],
    note: "Before starting CAD, I surveyed 12 published TVC gimbal designs, from hobby mounts to a SEDS UCSD liquid-engine gimbal, and judged each one against my build. The ring geometry is solved. Designs fail at the pivots and in calibration, and none of the sources report a measured mount or servo temperature during a burn, which is the gap a thermal and materials study of the mount would fill. My current plan is to start from the free K-9 STEP model, keep the servos high and away from the motor, and build a centering jig. That is a recommendation, not a final decision. The design is still over its mass limit, so cutting mass comes first.",
    links: [["Gimbal design survey (PDF)", "files/TVC_Gimbal_Design_Survey.pdf"], ["Project repo on GitHub", "https://github.com/laurenzf/self-leveling-rocket"]]
  },
  {
    title: "EDF flying wing",
    meta: "Personal project · Oct to Dec 2026",
    status: "Shelved, not flown",
    summary: "A 3D-printed GASB ONE flying wing I converted from a propeller to a 50 mm electric ducted fan, with its own ground station. I shelved it before first flight to put the time into the thrust bench, which now uses the wing's fan.",
    images: [
      { src: "images/edf-flight-board.png", more: true, paper: true, alt: "Layout plan for a 5 by 7 cm perfboard: Arduino Nano, HC-12 radio, a voltage divider, a STEMMA QT header, and servo and ESC headers.", caption: "Planned perfboard layout for the flight electronics (v2)." },
      { src: "images/edf-nacelle.jpg", alt: "The black printed flying wing seen from behind, showing the round slide-on nacelle mount at the center.", caption: "The slide-on nacelle mount on the wing." },
      { src: "images/edf-slide-rail.jpg", alt: "The fan nacelle held above the thrust stand, showing the printed rail that slides into the stand's mount.", caption: "The nacelle slides onto a rail and locks with an M3 screw." },
      { src: "images/edf-mount-versions.jpg", alt: "Two black printed nacelle cradles side by side, each with a motor mounting face, showing changes between versions.", caption: "Two versions of the nacelle cradle, adjusted after each fit check." }
    ],
    spec: [
      ["Airframe", "Printed PETG with carbon fiber spars", null],
      ["Nacelle", "Slide-on rail, locks with an M3 screw", "designed"],
      ["Nacelle material", "PETG test prints, PA-CF for flight", "designed"],
      ["Ground station", "HC-12 radio on a 3 x 7 cm perfboard, in a printed case", null],
      ["Radio test", "10 of 10 packets both ways on the bench", "tested"],
      ["Radio failsafe", "Throttle cut after 500 ms without signal", "designed"],
      ["Flight PCB", "72 x 40 mm, two layers, passes DRC, not ordered", "designed"],
      ["First flight", "Not flown", null]
    ],
    note: "The ground station is an HC-12 radio that plugs into my laptop through a USB serial adapter, housed in a two-piece PLA case I designed around the measured board. The flight electronics were moving onto a soldered perfboard with the Nano, STEMMA headers, and a power rail, and I laid out the same pinout as a two-layer PCB in KiCad so the firmware would not change. I shelved the plane to focus on the bench, and the fan, ESC, and battery carried over."
  }
];

/* Small builds go here too. Copy a block to add one. */
CARDS.push({
  title: "Kendama wall hook",
  meta: "Personal project · Nov 2026",
  status: "Printed and in use",
  summary: "A wall hook I designed in SolidWorks and 3D printed for my kendama. It is also my first GD&T drawing, which I made after a recruiter suggested I practice it. Two prongs cradle the cross cup so it hangs flat against the wall, and it sticks up with Command strips, no screws. I made it universal for modern kendamas so I can print them for friends.",
  images: [
    { src: "images/drawings/kh-001-rev-c.jpg", paper: true, alt: "SolidWorks drawing KH-001 Rev C of the kendama wall hook: side and front views with basic dimensions, a flatness callout on datum A, profile, perpendicularity, and position tolerances, an isometric view, and notes.", caption: "Drawing KH-001, Rev C. My first GD&T drawing, dimensioned per ASME Y14.5-2018." },
    { src: "images/kendama-mounted.jpg", alt: "A wooden Sweets kendama with a blue ball hanging flat against a wall on a white 3D-printed hook.", caption: "Mounted on the wall with my Sweets kendama." },
    { src: "images/kendama-fit.jpg", alt: "Hand holding the kendama with the white hook's two prongs under the cross cup.", caption: "The two prongs cradle the cross cup." },
    { src: "images/kendama-print.jpg", alt: "The white printed hook lying on graph paper: a flat base with two curved prongs.", caption: "The printed part, straight off the printer." }
  ],
  spec: [
    ["Drawing", "KH-001 Rev C, ASME Y14.5-2018", null],
    ["GD&T used", "Flatness, profile, perpendicularity, position", null],
    ["Material", "PLA", "designed"],
    ["Mass", "About 23 g", "estimated"],
    ["Printer", "My Bambu Lab X2D", null],
    ["Mount", "Command strips, no tools", "designed"],
    ["Fit", "Held my kendama on the wall", "tested"],
    ["Price to friends", "$1 each", "planned"]
  ],
  note: "A small one, but it is the full loop on my own: measure the part, model it, draw it to a real standard with datums and tolerances, print it, test the fit, and make it general enough for other people's kendamas."
});

const ABOUT = {
  photo: "images/headshot.jpg",
  photoAlt: "Laurenz Felix smiling, wearing glasses, a white shirt, and a black tie",
  id: ["B.S. Chemical Engineering, Energy and Sustainability", "Minor in Materials Science and Engineering", "UC Irvine, expected June 2028", "U.S. citizen"],
  body: [
    "In third grade I picked up an astronomy encyclopedia at my school's book fair and read the whole thing. That is where space started for me.",
    "I just did not know how to turn it into a career. I am a first-generation Filipino-American from Sacramento, and I figured school out my own way. I tinkered with whatever I could, joined the robotics team in middle school, ended up on the drumline in high school, and came into college thinking I was headed into medicine.",
    "Then it clicked that engineering was how I could work on space. I chose chemical engineering, specializing in energy and sustainability, with a materials science minor. It gives me a different angle on hardware: what a part is made of, how it handles heat, and how it gets made. Most of my projects are built on my own time and budget, in a garage maker space I set up with 3D printers and a full set of tools.",
    "In five years I want to be working on rockets, or anything that goes to space. Outside of engineering I make videos, and one of my personal projects passed a million views."
  ],
  links: [["Watch one of my videos", "https://youtu.be/hvHscqjvV-I"]],
  galleryTitle: "Where I build",
  gallery: [
    { src: "images/maker-space.jpg", alt: "A corner of a garage set up as a workshop: a desk with two laptops, a Bambu Lab 3D printer on a workbench, a cutting mat, pegboard, shelves, and a sewing machine on the top shelf.", caption: "My garage maker space: the pegboard and power tools, my desk, and the 3D printers." },
    { src: "images/workbench.jpg", alt: "My roommate's electronics bench: a Rigol oscilloscope, a Hakko soldering station, a hot air rework station, flux, and a perfboard held in a helping-hands clamp on a blue mat.", caption: "My roommate's electronics bench. He studies electrical engineering, and I use it to test and solder my avionics." }
  ],
  quotes: []   // the quotes block was removed; add ["quote", "who said it"] items here to bring it back
};

const SKILLS = [
  ["CAD and analysis", "SolidWorks, SolidWorks Flow Simulation (beginner), OpenRocket, GD&T, Excel, Fusion 360 (basic), Minitab (in training)"],
  ["Programming", "Arduino IDE (C++ firmware for sensors, ESCs, servos, and serial links) and Python, both with AI assistance, MATLAB (basic, Onramp certificate)"],
  ["Hardware", "Teensy, Arduino, and Adafruit Feather boards, load cells with HX711, I2C and STEMMA QT sensors, soldering, breadboarding, multimeter debugging, 3D printing in PETG and PA-CF, shop tools"],
  ["Chemistry lab", "Titration, distillation, recrystallization, extraction, thin-layer chromatography, melting point, IR spectroscopy, calorimetry"],
  ["Engineering process", "Trade studies, requirements writing, material selection, load cell calibration, hysteresis and drift checks, troubleshooting, technical writing, literature review"],
  ["Safety", "PPE, chemical handling, Safety Data Sheets"],
  ["Coursework", "Material balances, nuclear and radiochemistry, engineering biology, physics, general and organic chemistry with labs. Winter 2027: thermodynamics and materials science"],
  ["Languages", "English, Japanese (Seal of Biliteracy)"],
  ["Also", "Video and photo editing (DaVinci Resolve), Canva, Google Workspace"]
];

const CREDENTIALS = [
  ["Ham Radio Technician", "FCC amateur radio license. My 433 MHz telemetry radios passed a two-way bench test."],
  ["MATLAB Onramp", "MathWorks certificate, December 2026."],
  ["Hexapod robot", "Next FUSION Engineering Project. I join as a mechanical engineer, January to May 2027. Work has not started yet."],
  ["Teams", "SEDS UCI, Zotckets, FUSION, AIChE"]
];

const LEADERSHIP = [
  ["FUSION at UCI", "External Vice President Intern · Jan to Jun 2026", "FUSION is UCI's Filipino organization for engineering and computer science students. I did a 10-week internship that rotated through every board position, supporting each board member with their work, including outreach to Alyansa and other cultural organizations. I kept helping the board and club through June after the 10 weeks ended."],
  ["ACEing Autism", "External Outreach Manager · Jan 2025 to May 2026", "ACEing Autism uses tennis to help children with autism build physical and social skills. I volunteered every week and served on the club's board, working with the other officers to keep things running well. I ran the club's social media and outreach, including finding volunteer opportunities, contacted two or more organizations a week across Orange County, and built connections including Easterseals."]
];

const CONTACT = {
  line: "I am looking for a Summer 2027 internship in propulsion test, materials and processes, fluid systems, or process and manufacturing engineering, in space, defense, or semiconductors. I am a U.S. citizen. Email is the best way to reach me.",
  emails: [["School", "laurenzf@uci.edu"]],
  links: [["LinkedIn", "linkedin.com/in/laurenzfelix", "https://www.linkedin.com/in/laurenzfelix/"], ["GitHub", "github.com/laurenzf", "https://github.com/laurenzf"]]
};
/* Visitor stats: after making a GoatCounter account, paste its one-line script tag at the very end of index.html, just before </body>. */
