import type { ImageAnalysis } from "@/types/analysis";
import type { BuildStage } from "@/types/story";

export const woodenChairAnalysis: ImageAnalysis = {
  objectName: "Wooden dining chair",
  category: "furniture",
  description:
    "A traditional wooden dining chair with four legs, a contoured seat, and a slatted backrest. The wood appears to be oak or similar hardwood with a clear varnish finish.",
  confidence: 0.91,
  visibleMaterials: ["hardwood (likely oak)", "varnish/lacquer", "wood glue joints"],
  visibleFeatures: [
    "four legs",
    "slatted backrest",
    "contoured seat",
    "turned legs",
    "mortise and tenon joints",
  ],
  possibleConstructionMethod:
    "Traditional joinery with mortise and tenon joints, shaped on a lathe, and finished with varnish",
  limitations: [
    "Exact wood species hard to confirm from image alone",
    "Internal joinery method not fully visible",
    "Whether hand-crafted or factory-produced unclear",
  ],
};

export const woodenChairStages: BuildStage[] = [
  {
    stageNumber: 1,
    title: "Wood selection and drying",
    shortExplanation:
      "The right type of wood is chosen from the lumber yard. It needs to be dried so it won't warp later.",
    technicalExplanation:
      "Hardwood lumber (oak, beech, or maple) selected for grain quality and absence of defects. Wood kiln-dried to 6-8% moisture content to prevent future warping and cracking. Boards inspected for knots, splits, and grain direction.",
    materials: ["hardwood lumber", "moisture meter"],
    toolsOrMachines: ["kiln dryer", "moisture meter", "lumber rack"],
    visualDescription:
      "A lumber yard with stacks of golden-brown hardwood planks. A craftsperson inspects a board, holding it up to the light. A moisture meter shows a reading. The wood has beautiful grain patterns.",
    certainty: "common-process",
  },
  {
    stageNumber: 2,
    title: "Cutting the components",
    shortExplanation:
      "The wood is cut into all the pieces needed: four legs, seat board, backrest slats, and support rails.",
    technicalExplanation:
      "Lumber rough-cut to approximate dimensions on a table saw. Each piece cut slightly oversized to allow for planing. Components marked and organized: 4 legs, 1 seat blank, 3-4 backrest slats, 4 side rails, 2 cross rails.",
    materials: ["hardwood lumber", "pencil markings"],
    toolsOrMachines: ["table saw", "miter saw", "measuring tape", "square"],
    visualDescription:
      "A workshop table with freshly cut wooden pieces laid out neatly. Four leg blanks, a large seat piece, and several rail pieces. Sawdust on the floor. A table saw in the background.",
    certainty: "common-process",
  },
  {
    stageNumber: 3,
    title: "Shaping the seat, legs, and backrest",
    shortExplanation:
      "Each piece is carefully shaped. The legs are turned on a lathe to get their elegant round profile. The seat is carved for comfort.",
    technicalExplanation:
      "Legs turned on a lathe to create tapered or decorative profiles. Seat blank shaped with a bandsaw for contour, then carved with an angle grinder or spokeshave for the dished sitting surface. Backrest slats shaped with rounded edges.",
    materials: ["cut wood pieces", "sandpaper"],
    toolsOrMachines: ["wood lathe", "bandsaw", "spokeshave", "angle grinder", "chisels"],
    visualDescription:
      "A craftsperson at a spinning lathe shaping a chair leg. Wood shavings curl away. Nearby, a carved seat with a smooth concave surface. Several finished turned legs stand upright on the bench.",
    certainty: "common-process",
  },
  {
    stageNumber: 4,
    title: "Drilling and preparing joints",
    shortExplanation:
      "Precise holes and slots are cut where pieces will connect. These joints make the chair strong without needing metal screws.",
    technicalExplanation:
      "Mortise and tenon joints cut using a mortising machine or drill press and chisel. Mortises cut into legs for rail tenons. Dowel holes drilled for additional reinforcement. All joints test-fitted dry to ensure tight fit.",
    materials: ["shaped components", "dowel pins"],
    toolsOrMachines: ["mortising machine", "drill press", "chisels", "mallet"],
    visualDescription:
      "Close-up of a chair leg clamped in a vice with a square hole (mortise) being cut with a chisel. Nearby, a rail piece with a matching protruding tenon. Test-fitted joints visible on the bench.",
    certainty: "common-process",
  },
  {
    stageNumber: 5,
    title: "Assembly and gluing",
    shortExplanation:
      "All the pieces are joined together with strong wood glue and clamped tightly until the glue dries completely.",
    technicalExplanation:
      "Wood glue (PVA) applied to all joint surfaces. Chair assembled in stages: first the side frames (legs + side rails), then connected with front and back rails. Clamps applied to ensure tight joints. Seat attached last with screws from below or glue.",
    materials: ["wood glue (PVA)", "clamps", "screws"],
    toolsOrMachines: ["bar clamps", "mallet", "screwdriver", "square"],
    visualDescription:
      "A chair frame being clamped together with multiple orange bar clamps. Glue squeezes out slightly from the joints. The chair shape is now clearly visible. A square checks that everything is at right angles.",
    certainty: "common-process",
  },
  {
    stageNumber: 6,
    title: "Sanding and finishing",
    shortExplanation:
      "The entire chair is sanded perfectly smooth, then coated with varnish or lacquer to protect the wood and make it shine.",
    technicalExplanation:
      "Progressive sanding from 80-grit through 120, 180, to 220-grit for glass-smooth surface. Dust removed with tack cloth. Multiple coats of polyurethane varnish or lacquer applied with light sanding between coats. Final coat buffed for even sheen.",
    materials: ["sandpaper (multi-grit)", "varnish/lacquer", "tack cloth"],
    toolsOrMachines: ["orbital sander", "sanding block", "brush", "spray gun"],
    visualDescription:
      "The finished chair gleaming with fresh varnish. Beautiful wood grain visible through the clear coating. The chair sits in warm workshop light, looking elegant and sturdy. A brush and varnish tin sit nearby.",
    certainty: "common-process",
  },
  {
    stageNumber: 7,
    title: "Quality inspection",
    shortExplanation:
      "The finished chair is carefully inspected, tested for strength, and checked that it wobbles and sits perfectly.",
    technicalExplanation:
      "Chair tested on flat surface for stability. Weight-bearing test to verify joint integrity. Surface inspected for finish defects. Dimensions verified against specifications. Any imperfections touched up.",
    materials: ["testing weights", "flat surface"],
    toolsOrMachines: ["level", "measuring tools", "inspection light"],
    visualDescription:
      "The completed wooden dining chair sitting proudly on a flat surface. A person sits in it testing comfort. The chair matches the original photo perfectly in cartoon style. Warm, inviting workshop setting.",
    certainty: "common-process",
  },
  {
    stageNumber: 8,
    title: "Ready for the dining table",
    shortExplanation:
      "The chair is complete and ready to take its place at the dining table for years of family meals and conversations.",
    technicalExplanation:
      "Chair packaged or placed at its destination. Felt pads applied to leg bottoms to protect flooring. Care instructions provided. A well-made wooden chair can last generations with proper care.",
    materials: ["felt pads", "packaging"],
    toolsOrMachines: [],
    visualDescription:
      "The beautiful finished wooden chair at a dining table set for dinner. Warm lighting, a cozy room. The chair is the star of the scene, looking exactly like the photographed chair but in friendly cartoon style.",
    certainty: "likely",
  },
];
