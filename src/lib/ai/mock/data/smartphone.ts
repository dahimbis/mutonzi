import type { ImageAnalysis } from "@/types/analysis";
import type { BuildStage } from "@/types/story";

export const smartphoneAnalysis: ImageAnalysis = {
  objectName: "Smartphone",
  category: "electronics",
  description:
    "A modern smartphone with a glass front display, metal or glass back, slim profile, and minimal bezels. Features a camera module on the back and USB-C or Lightning port on the bottom.",
  confidence: 0.9,
  visibleMaterials: [
    "gorilla glass",
    "aluminum frame",
    "glass or ceramic back",
    "camera lens glass",
  ],
  visibleFeatures: [
    "full-screen display",
    "camera module",
    "slim profile",
    "volume buttons",
    "charging port",
  ],
  possibleConstructionMethod:
    "Precision CNC machining for frame, automated PCB assembly, OLED display bonding, and clean-room final assembly",
  limitations: [
    "Internal components not visible",
    "Exact processor and RAM unknown",
    "Battery chemistry not determinable from image",
    "Specific manufacturing facility unknown",
  ],
};

export const smartphoneStages: BuildStage[] = [
  {
    stageNumber: 1,
    title: "Component sourcing and design",
    shortExplanation:
      "Hundreds of tiny parts from all over the world are designed and manufactured — chips, screens, cameras, and batteries.",
    technicalExplanation:
      "System-on-chip (SoC) designed with billions of transistors, fabricated at semiconductor foundries (3-7nm process). OLED display panels manufactured in clean rooms. Camera sensors, memory chips, and power management ICs sourced from specialized manufacturers. Bill of materials includes 1000+ components.",
    materials: ["silicon wafers", "rare earth elements", "lithium", "glass substrates"],
    toolsOrMachines: ["semiconductor fabrication facility", "clean rooms", "photolithography"],
    visualDescription:
      "A world map with lines connecting different factories to a central point. Tiny components float along the paths: a processor chip, a camera lens, a battery cell, a glass screen. Each component glows with importance.",
    certainty: "common-process",
  },
  {
    stageNumber: 2,
    title: "Circuit board assembly",
    shortExplanation:
      "The phone's brain — a circuit board — gets hundreds of tiny chips soldered onto it by precise robots in a perfectly clean factory.",
    technicalExplanation:
      "Multi-layer PCB (8-12 layers) produced with copper traces. Solder paste screen-printed on pads. Surface-mount components placed by pick-and-place machines at 30,000+ components per hour. Board passes through reflow oven at 250°C. Inspection by automated optical inspection (AOI) and X-ray.",
    materials: ["PCB", "solder paste", "SMD components", "IC chips", "connectors"],
    toolsOrMachines: [
      "pick-and-place machine",
      "reflow oven",
      "AOI system",
      "X-ray inspection",
    ],
    visualDescription:
      "A close-up of a green circuit board in a clean factory. Robot arms precisely place tiny silver components. The board passes through a glowing oven. Microscopic chips and capacitors are perfectly aligned in rows.",
    certainty: "common-process",
  },
  {
    stageNumber: 3,
    title: "Metal frame machining",
    shortExplanation:
      "A solid block of aluminum is carved by computer-controlled machines into the phone's thin, precise frame with spots for buttons and ports.",
    technicalExplanation:
      "Aluminum billet CNC-machined through multiple operations: rough cutting, fine milling, drilling for antenna lines, button cutouts, and port openings. Surface treated with anodizing for color and scratch resistance. Tolerances within 0.01mm.",
    materials: ["aluminum billet", "anodizing chemicals"],
    toolsOrMachines: ["CNC milling machine", "anodizing bath", "polishing equipment"],
    visualDescription:
      "A CNC machine carving a phone frame from a silver aluminum block. Metal chips fly as the precise tool works. The frame emerges slim and beautiful with perfect edges. Several finished frames gleam on a rack.",
    certainty: "common-process",
  },
  {
    stageNumber: 4,
    title: "Display and camera assembly",
    shortExplanation:
      "The delicate OLED screen is bonded to the glass with no air bubbles. The camera module with its tiny lenses is prepared separately.",
    technicalExplanation:
      "OLED display panel bonded to cover glass using optically clear adhesive (OCA) in vacuum to prevent bubbles. Touch sensor digitizer laminated. Camera module assembled: lens elements stacked, image sensor aligned, autofocus actuator attached. Both modules tested individually.",
    materials: ["OLED panel", "cover glass", "OCA adhesive", "camera lens elements", "sensor"],
    toolsOrMachines: ["vacuum laminator", "alignment jig", "optical testing equipment"],
    visualDescription:
      "A thin glowing OLED screen being carefully bonded to protective glass in a vacuum chamber. Nearby, a tiny camera module is assembled with miniature lenses stacked like a sandwich. Everything sparkles in clean-room lighting.",
    certainty: "common-process",
  },
  {
    stageNumber: 5,
    title: "Final assembly",
    shortExplanation:
      "All the parts come together! The screen, circuit board, battery, and cameras are fitted into the frame and sealed tight.",
    technicalExplanation:
      "Assembly line with 50-100+ stations. Battery placed in frame with adhesive. Main PCB inserted and connected via flex cables. Display bonded to frame with adhesive gasket for water resistance. Camera module inserted. Buttons and SIM tray installed. Back glass or panel attached.",
    materials: ["all sub-assemblies", "flex cables", "adhesive gaskets", "screws"],
    toolsOrMachines: ["assembly jigs", "precision screwdrivers", "adhesive dispensers"],
    visualDescription:
      "An assembly line showing a phone coming together step by step. Hands in gloves place the battery, snap in the circuit board, and press the screen into place. The phone takes shape from an empty frame to almost complete.",
    certainty: "common-process",
  },
  {
    stageNumber: 6,
    title: "Software loading and testing",
    shortExplanation:
      "The operating system is installed and every single feature is tested — screen, cameras, speakers, buttons, wireless signals, and more.",
    technicalExplanation:
      "Operating system and firmware flashed via automated station. Each phone undergoes 100+ tests: display uniformity, touch accuracy, camera calibration, microphone and speaker, cellular/WiFi/Bluetooth connectivity, accelerometer, GPS, face recognition sensors, water resistance.",
    materials: ["firmware image", "test fixtures"],
    toolsOrMachines: [
      "flashing station",
      "RF test chamber",
      "acoustic test box",
      "automated test software",
    ],
    visualDescription:
      "A row of phones plugged into a testing station, each screen showing different test patterns — colors, grids, camera views. Green checkmarks appear on a monitoring screen. One phone displays 'ALL TESTS PASSED' with a satisfying glow.",
    certainty: "common-process",
  },
  {
    stageNumber: 7,
    title: "Packaging and shipping",
    shortExplanation:
      "Each phone is placed in its box with accessories, sealed, and shipped to stores around the world.",
    technicalExplanation:
      "Phone placed in molded tray inside retail box. Accessories added: charging cable, documentation, SIM tool. Box sealed with tamper-evident sticker. Packed in master cartons, palletized, and shipped via air or sea freight. Customs clearance and regional distribution.",
    materials: ["retail box", "accessories", "packaging inserts", "master cartons"],
    toolsOrMachines: ["boxing machine", "sealing machine", "palletizer"],
    visualDescription:
      "A beautiful phone nestled in its sleek box being closed. Rows of identical boxes move along a conveyor into larger shipping boxes. A cargo plane and ship carry them across a stylized world map to waiting stores.",
    certainty: "common-process",
  },
  {
    stageNumber: 8,
    title: "Unboxing moment",
    shortExplanation:
      "Someone opens the box and powers on their new phone for the first time. Hundreds of parts from dozens of countries, working together in your hand!",
    technicalExplanation:
      "Consumer purchases device through retail or online channels. First-time setup activates device, connects to network, and configures user accounts. The device represents coordination of hundreds of suppliers across 30+ countries, containing billions of transistors and over 1000 individual components.",
    materials: [],
    toolsOrMachines: [],
    visualDescription:
      "Hands opening a phone box with a sense of wonder. The phone powers on with a bright welcome screen. A subtle glow emanates from the device. The phone looks exactly like the photographed smartphone in cartoon style — sleek, modern, alive with possibility.",
    certainty: "likely",
  },
];
