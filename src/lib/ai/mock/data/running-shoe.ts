import type { ImageAnalysis } from "@/types/analysis";
import type { BuildStage } from "@/types/story";

export const runningShoeAnalysis: ImageAnalysis = {
  objectName: "Running shoe",
  category: "footwear",
  description:
    "A modern athletic running shoe with a mesh upper, rubber outsole, foam midsole, and lace-up closure. Features visible cushioning technology and a breathable knit design.",
  confidence: 0.89,
  visibleMaterials: [
    "engineered mesh/knit",
    "EVA or TPU foam midsole",
    "rubber outsole",
    "synthetic overlays",
    "fabric laces",
  ],
  visibleFeatures: [
    "breathable mesh upper",
    "thick cushioned midsole",
    "rubber outsole with tread",
    "heel counter",
    "padded collar",
    "lace-up closure",
  ],
  possibleConstructionMethod:
    "Combination of knitting/weaving for upper, injection molding for midsole, and cementing/stitching assembly",
  limitations: [
    "Internal support structures not visible",
    "Exact foam compound unknown",
    "Carbon plate presence cannot be confirmed from exterior",
  ],
};

export const runningShoeStages: BuildStage[] = [
  {
    stageNumber: 1,
    title: "Design and material selection",
    shortExplanation:
      "Designers create the shoe on computers, choosing special foams for cushioning and fabrics for breathability.",
    technicalExplanation:
      "CAD design with biomechanical data input. Material specifications defined: EVA or TPU foam density for midsole, engineered mesh specifications for upper, rubber compound for outsole durability and grip. Prototype samples created and wear-tested by athletes.",
    materials: ["design software", "material samples", "prototypes"],
    toolsOrMachines: ["CAD workstation", "3D printer for prototypes", "testing treadmill"],
    visualDescription:
      "A designer's screen showing a 3D model of a running shoe rotating. Around it, material samples are pinned — foam swatches, mesh fabrics, rubber pieces. Color palettes and sketches on the wall. Creative, high-tech studio.",
    certainty: "common-process",
  },
  {
    stageNumber: 2,
    title: "Upper knitting and cutting",
    shortExplanation:
      "Computerized knitting machines create the shoe's breathable mesh upper in one piece, with different zones for support and airflow.",
    technicalExplanation:
      "Flatbed or circular knitting machines produce engineered mesh with varying density zones — tighter for support, looser for breathability. Multiple uppers cut from rolls or knit individually (Flyknit-style). Synthetic overlays laser-cut for reinforcement areas. All pieces organized by size.",
    materials: ["polyester yarn", "nylon yarn", "thermoplastic yarn", "synthetic leather"],
    toolsOrMachines: ["knitting machine", "laser cutter", "die-cutting press"],
    visualDescription:
      "A knitting machine producing colorful shoe fabric with intricate patterns. The mesh has visible zones — denser at the sides, more open at the top. Cut pieces laid out in shoe shapes on a table, organized by size.",
    certainty: "common-process",
  },
  {
    stageNumber: 3,
    title: "Midsole molding",
    shortExplanation:
      "Foam pellets are heated and pressed in a mold to create the thick, springy midsole that gives the shoe its bounce and cushioning.",
    technicalExplanation:
      "EVA or TPU foam pellets injected into midsole mold under heat and pressure. Supercritical foam process or compression molding creates lightweight, resilient foam. Midsole may include embedded carbon fiber plate or air units. Each mold precisely shaped for the shoe's specific geometry.",
    materials: ["EVA/TPU foam pellets", "carbon fiber plate (optional)", "mold release"],
    toolsOrMachines: ["injection molding machine", "midsole molds", "oven", "trimming tools"],
    visualDescription:
      "A mold opening to reveal a freshly formed midsole — thick, white, and perfectly shaped with a unique geometry. Foam pellets pour into the machine on one side. The finished midsole looks springy and light. Steam rises from the warm mold.",
    certainty: "common-process",
  },
  {
    stageNumber: 4,
    title: "Outsole production",
    shortExplanation:
      "Rubber is pressed into molds to create the bottom of the shoe with its grip pattern designed for running on roads.",
    technicalExplanation:
      "Carbon rubber or blown rubber compound mixed and vulcanized in outsole molds. Tread pattern designed for specific surface grip and durability. Multi-density zones possible (harder heel for durability, softer forefoot for flexibility). Outsole trimmed and inspected.",
    materials: ["rubber compound", "vulcanizing agents", "colorants"],
    toolsOrMachines: ["rubber mixer", "vulcanizing press", "outsole molds", "trimming tools"],
    visualDescription:
      "A press opening to show a black rubber outsole with an intricate tread pattern. The pattern has wavy lines and hexagonal shapes for grip. Several outsoles in different colors cool on a rack. The texture is detailed and purposeful.",
    certainty: "common-process",
  },
  {
    stageNumber: 5,
    title: "Upper stitching and lasting",
    shortExplanation:
      "The flat mesh pieces are sewn together and stretched over a foot-shaped form called a 'last' to give the shoe its 3D shape.",
    technicalExplanation:
      "Upper components stitched together: tongue attached, heel counter inserted, collar padding added. Assembled upper pulled over a last (foot-shaped form) and heated to set shape. Strobel board stitched to upper bottom to create a cup shape. Lace holes reinforced.",
    materials: ["assembled upper pieces", "thread", "heel counter", "strobel board", "lining"],
    toolsOrMachines: ["sewing machine", "lasting machine", "heat gun", "last forms"],
    visualDescription:
      "A shoe upper being stretched over a white plastic foot-shaped form (last). Sewing machines stitch pieces together in the background. The flat fabric transforms into a 3D shoe shape. Workers' skilled hands guide the material precisely.",
    certainty: "common-process",
  },
  {
    stageNumber: 6,
    title: "Cementing and assembly",
    shortExplanation:
      "The upper, midsole, and outsole are glued together with strong adhesive and pressed firmly to bond permanently.",
    technicalExplanation:
      "Midsole surface roughened and primer applied. Adhesive (polyurethane cement) applied to both midsole top and upper bottom. Heat-activated and pressed together in a sole-attaching press. Outsole cemented to midsole bottom. Entire assembly pressed in a cold press for final bond. Last removed.",
    materials: ["polyurethane cement", "primer", "activator"],
    toolsOrMachines: ["roughing machine", "cement applicator", "heat activator", "sole press"],
    visualDescription:
      "The three parts coming together: mesh upper being pressed onto the foam midsole, which sits on the rubber outsole. A press machine squeezes them firmly. The shoe emerges as a complete, recognizable running shoe for the first time.",
    certainty: "common-process",
  },
  {
    stageNumber: 7,
    title: "Finishing and quality control",
    shortExplanation:
      "Laces are added, insoles inserted, and every shoe is checked to make sure it's perfect — no glue spots, even stitching, correct size.",
    technicalExplanation:
      "Laces threaded. Removable insole inserted. Shoe cleaned of excess cement. Visual inspection for defects: cement stains, crooked stitching, color consistency. Flex testing and bond strength sampling. Pair matching for consistent sizing. Each shoe must pass 15+ quality checkpoints.",
    materials: ["laces", "insoles", "cleaning solution", "tissue paper"],
    toolsOrMachines: ["inspection light", "flex tester", "size gauge"],
    visualDescription:
      "A quality inspector examining a finished running shoe under bright light. Laces are freshly threaded. The shoe is pristine and colorful. A row of perfect shoes behind, each pair matched. A checklist shows all green checks.",
    certainty: "common-process",
  },
  {
    stageNumber: 8,
    title: "Boxed and ready to run",
    shortExplanation:
      "The shoes are paired, wrapped in tissue, placed in their branded box, and shipped to stores where runners will find their perfect pair.",
    technicalExplanation:
      "Shoes paired and stuffed with tissue paper to maintain shape. Placed in branded shoe box with size and style labels. Boxes packed in shipping cartons. Distributed globally through retail and e-commerce channels. End-to-end manufacturing time: approximately 3-4 hours per pair.",
    materials: ["shoe box", "tissue paper", "size labels", "shipping carton"],
    toolsOrMachines: ["boxing station", "labeling machine"],
    visualDescription:
      "The beautiful finished running shoe sitting in its open box with tissue paper — looking exactly like the photographed shoe in cartoon style. A runner laces them up in the background, ready to hit the road. Energy and excitement in the scene.",
    certainty: "likely",
  },
];
