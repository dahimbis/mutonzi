import type { ImageAnalysis } from "@/types/analysis";
import type { BuildStage } from "@/types/story";

export const plasticBottleAnalysis: ImageAnalysis = {
  objectName: "Plastic water bottle",
  category: "consumer-product",
  description:
    "A clear PET plastic water bottle with a screw cap, curved body shape, and label. The transparent material shows it's likely made from polyethylene terephthalate (PET).",
  confidence: 0.93,
  visibleMaterials: ["PET plastic", "polypropylene cap", "printed label", "adhesive"],
  visibleFeatures: ["screw thread neck", "curved body", "flat base", "printed label", "clear walls"],
  possibleConstructionMethod:
    "Injection stretch blow molding from PET preforms, followed by filling and labeling",
  limitations: [
    "Exact PET grade cannot be determined visually",
    "Wall thickness not measurable from image",
    "Recycled content percentage unknown",
  ],
};

export const plasticBottleStages: BuildStage[] = [
  {
    stageNumber: 1,
    title: "Raw material preparation",
    shortExplanation:
      "Tiny plastic pellets called PET resin are made from oil and chemicals. These are the building blocks of the bottle.",
    technicalExplanation:
      "PET (polyethylene terephthalate) resin produced by polymerization of ethylene glycol and terephthalic acid. Resin pellets dried to remove moisture that would degrade material during heating. Pellets stored in climate-controlled silos.",
    materials: ["PET resin pellets", "ethylene glycol", "terephthalic acid"],
    toolsOrMachines: ["polymerization reactor", "pelletizer", "drying hopper"],
    visualDescription:
      "A factory setting with clear plastic pellets pouring from a hopper into a machine. The pellets are tiny, translucent, and rice-shaped. A worker monitors the equipment. Pipes and silos in the background.",
    certainty: "common-process",
  },
  {
    stageNumber: 2,
    title: "Preform injection molding",
    shortExplanation:
      "The pellets are melted and injected into a mold to create a small thick tube called a preform — like a tiny test tube with a bottle cap thread.",
    technicalExplanation:
      "PET pellets heated to 270-280°C and injected under high pressure into a preform mold. The mold shapes the neck thread and creates a thick-walled test-tube shape. Preforms cool and solidify in seconds. Multiple preforms produced simultaneously in multi-cavity molds.",
    materials: ["melted PET resin", "preform molds"],
    toolsOrMachines: ["injection molding machine", "mold cooling system", "conveyor"],
    visualDescription:
      "An injection molding machine with small test-tube shaped preforms emerging on a conveyor. The preforms are clear and thick-walled, with the bottle neck thread already formed at the top. Dozens come out per minute.",
    certainty: "common-process",
  },
  {
    stageNumber: 3,
    title: "Stretch blow molding",
    shortExplanation:
      "The preform is heated and inflated like a balloon inside a bottle-shaped mold. It stretches and takes the exact shape of the final bottle.",
    technicalExplanation:
      "Preforms reheated to 95-110°C (softening point). Placed in bottle-shaped blow mold. A stretch rod pushes down while high-pressure air (25-40 bar) inflates the preform bi-axially. The material stretches to final bottle shape and wall thickness (0.2-0.4mm). Mold opens to release finished bottle.",
    materials: ["heated preform", "compressed air"],
    toolsOrMachines: ["blow molding machine", "infrared heaters", "bottle mold"],
    visualDescription:
      "A dramatic split-view showing a small preform on the left transforming into a full-sized bottle on the right. Inside the mold, air pressure expands the glowing preform. The bottle shape emerges perfectly formed.",
    certainty: "common-process",
  },
  {
    stageNumber: 4,
    title: "Quality inspection",
    shortExplanation:
      "Cameras and sensors check every bottle for defects — no holes, correct shape, uniform thickness, and clear material.",
    technicalExplanation:
      "Automated vision systems inspect for visual defects. Leak testing with pressure or vacuum. Wall thickness measured with infrared sensors. Bottles rejected if they fail any criterion. Statistical sampling for detailed lab testing of burst pressure and material properties.",
    materials: ["compressed air for testing"],
    toolsOrMachines: ["vision inspection cameras", "leak tester", "thickness gauge"],
    visualDescription:
      "Bottles zooming past on a conveyor belt under bright inspection lights. Camera systems photograph each bottle. A screen shows OK/REJECT status. Most bottles pass through glowing green; one is pushed off the line by a mechanical arm.",
    certainty: "common-process",
  },
  {
    stageNumber: 5,
    title: "Filling and capping",
    shortExplanation:
      "Clean water is poured into each bottle at high speed, then a cap is screwed on tight to seal it completely.",
    technicalExplanation:
      "Bottles sterilized with ozone or UV light. Filled with filtered, treated water in a clean-room environment at speeds up to 80,000 bottles per hour. Polypropylene caps applied and torqued to specification. Fill level verified by sensors.",
    materials: ["purified water", "polypropylene caps"],
    toolsOrMachines: ["filling machine", "capping machine", "sterilizer", "fill-level sensor"],
    visualDescription:
      "A high-speed filling line with water pouring into bottles in a perfectly timed sequence. Caps fly onto the bottles and twist shut. Everything moves in smooth synchronized motion. The filled bottles sparkle with clean water.",
    certainty: "common-process",
  },
  {
    stageNumber: 6,
    title: "Labeling and packaging",
    shortExplanation:
      "A printed label is wrapped around each bottle, then bottles are grouped into packs and placed on pallets ready for delivery.",
    technicalExplanation:
      "Shrink-sleeve or adhesive labels applied at high speed. Date codes and batch numbers printed. Bottles grouped into packs (6, 12, or 24) and shrink-wrapped. Packs palletized by robotic arms. Pallets stretch-wrapped for transport stability.",
    materials: ["printed labels", "shrink wrap", "cardboard trays", "pallet wrap"],
    toolsOrMachines: ["labeling machine", "shrink tunnel", "palletizer robot", "printer"],
    visualDescription:
      "The finished water bottle with its colorful label, sitting among a pack of identical bottles on a pallet. A robot arm stacks packs. The bottle looks exactly like the photographed bottle in cartoon style — clear, labeled, and ready to drink.",
    certainty: "common-process",
  },
  {
    stageNumber: 7,
    title: "Distribution and store shelf",
    shortExplanation:
      "Trucks carry the bottles to stores all over the region. Finally, the bottle sits on a shop shelf waiting for you!",
    technicalExplanation:
      "Pallets loaded onto distribution trucks. Temperature-controlled transport in some climates. Delivered to warehouses and retail locations. Shelf-stocked according to retail planograms. Supply chain typically takes 1-7 days from factory to consumer.",
    materials: ["pallets", "trucks"],
    toolsOrMachines: ["delivery trucks", "forklifts", "warehouse systems"],
    visualDescription:
      "A delivery truck opening its doors to reveal stacks of water bottle cases. A store shelf neatly stocked with the bottles. A happy customer reaching for one. The bottle is the star of the scene.",
    certainty: "likely",
  },
  {
    stageNumber: 8,
    title: "Recycling and new life",
    shortExplanation:
      "After you drink the water, the empty bottle can be recycled into new bottles, clothing, or other useful products!",
    technicalExplanation:
      "PET bottles collected through recycling programs. Sorted, cleaned, and shredded into flakes. Flakes washed and decontaminated. Melted and re-pelletized for use in new bottles (bottle-to-bottle recycling) or converted to rPET fiber for clothing and packaging.",
    materials: ["empty bottles", "recycled PET flakes"],
    toolsOrMachines: ["sorting machines", "shredder", "washing system", "extruder"],
    visualDescription:
      "A circular journey: an empty bottle enters a recycling bin, goes through a colorful recycling facility, and emerges as new products — another bottle, a t-shirt, a bag. Arrows show the circular loop. Bright, optimistic colors.",
    certainty: "common-process",
  },
];
