import type { ImageAnalysis } from "@/types/analysis";
import type { BuildStage } from "@/types/story";

export const apartmentBuildingAnalysis: ImageAnalysis = {
  objectName: "Reinforced concrete apartment building",
  category: "building",
  description:
    "A modern multi-story reinforced concrete apartment building with balconies, rectangular windows, and a flat roof. The facade shows painted concrete with some decorative elements.",
  confidence: 0.88,
  visibleMaterials: ["reinforced concrete", "glass", "steel railings", "painted plaster"],
  visibleFeatures: [
    "multiple floors",
    "balconies",
    "rectangular windows",
    "flat roof",
    "main entrance",
  ],
  possibleConstructionMethod:
    "Reinforced concrete frame construction with masonry infill walls and plastered exterior",
  limitations: [
    "Foundation type cannot be determined from exterior view",
    "Internal structural layout not visible",
    "Exact number of reinforcement bars unknown",
    "Utility routing not visible",
  ],
};

export const apartmentBuildingStages: BuildStage[] = [
  {
    stageNumber: 1,
    title: "Site preparation and surveying",
    shortExplanation:
      "The construction site is cleared, leveled, and marked with precise measurements for the building's footprint.",
    technicalExplanation:
      "Topographical survey establishes elevation benchmarks. Vegetation and topsoil removed. Geotechnical investigation determines soil bearing capacity. Site boundaries marked with batter boards and string lines per architectural plans.",
    materials: ["survey stakes", "batter boards", "string lines"],
    toolsOrMachines: ["bulldozer", "total station surveyor", "excavator"],
    visualDescription:
      "A flat cleared lot with orange survey stakes and string lines marking the rectangular building outline. A bulldozer sits nearby. Workers in hard hats review blueprints.",
    certainty: "common-process",
  },
  {
    stageNumber: 2,
    title: "Excavation and foundation",
    shortExplanation:
      "Deep trenches are dug and a strong concrete foundation is poured to support the entire weight of the building.",
    technicalExplanation:
      "Excavation to load-bearing stratum. Steel reinforcement cages placed in formwork for strip or raft foundation. Concrete poured and vibrated to remove air pockets. Waterproofing membrane applied after curing.",
    materials: ["concrete", "steel rebar", "formwork timber", "waterproofing membrane"],
    toolsOrMachines: ["excavator", "concrete pump", "vibrator", "crane"],
    visualDescription:
      "A deep rectangular excavation with steel rebar cages visible. Concrete is being poured from a mixer truck through a pump. Wooden formwork holds the shape.",
    certainty: "common-process",
  },
  {
    stageNumber: 3,
    title: "Concrete frame and columns",
    shortExplanation:
      "Tall concrete columns and horizontal beams rise up, creating the skeleton of the building floor by floor.",
    technicalExplanation:
      "Vertical columns cast in steel formwork with rebar cages. Horizontal beams connect columns at each floor level. Scaffolding supports formwork during curing. Each floor slab is poured on temporary supports.",
    materials: ["reinforced concrete", "steel formwork", "scaffolding", "rebar"],
    toolsOrMachines: ["tower crane", "concrete pump", "formwork systems", "scaffolding"],
    visualDescription:
      "A rising concrete frame with columns and beams forming a grid pattern. A tower crane lifts materials. Scaffolding surrounds the structure. Multiple floors are visible as flat concrete slabs.",
    certainty: "common-process",
  },
  {
    stageNumber: 4,
    title: "Walls, floors, and stairs",
    shortExplanation:
      "Brick or block walls fill in between the columns, creating rooms. Stairs connect each floor.",
    technicalExplanation:
      "Masonry infill walls built between columns using concrete blocks or clay bricks with mortar. Precast or cast-in-place staircase installed. Floor screeding levels the concrete slabs. Internal partition walls divide space into apartments.",
    materials: ["concrete blocks", "mortar", "cement screed", "precast stairs"],
    toolsOrMachines: ["mortar mixer", "trowels", "spirit level", "block cutter"],
    visualDescription:
      "The concrete frame now has brick walls being laid between columns. Workers on scaffolding lay blocks. A concrete staircase is visible inside. The building shape is recognizable.",
    certainty: "common-process",
  },
  {
    stageNumber: 5,
    title: "Roofing, windows, and exterior",
    shortExplanation:
      "The roof is sealed, windows are installed, and the outside walls are plastered and painted to protect the building from weather.",
    technicalExplanation:
      "Flat roof constructed with waterproof membrane and insulation. Aluminum or PVC window frames installed with double glazing. External walls plastered with cement render and painted. Balcony railings fabricated and welded in place.",
    materials: [
      "roof membrane",
      "insulation",
      "window frames",
      "glass panes",
      "plaster",
      "paint",
      "steel railings",
    ],
    toolsOrMachines: ["plastering tools", "welding equipment", "glass suction lifter", "roller"],
    visualDescription:
      "The building now has windows installed and fresh plaster on the walls. Workers paint the facade. Balcony railings are being attached. The roof is flat with a waterproof covering.",
    certainty: "common-process",
  },
  {
    stageNumber: 6,
    title: "Electrical, plumbing, and interior finishing",
    shortExplanation:
      "Wires, pipes, and ducts are installed inside the walls. Then the floors are tiled, walls painted, and kitchens and bathrooms fitted.",
    technicalExplanation:
      "Electrical wiring routed through conduits in walls and ceilings. Plumbing pipes for water supply and drainage installed. HVAC ductwork placed. Interior walls plastered and painted. Floor tiles or laminate laid. Kitchen and bathroom fixtures installed.",
    materials: [
      "electrical cable",
      "PVC pipes",
      "tiles",
      "interior paint",
      "kitchen units",
      "bathroom fixtures",
    ],
    toolsOrMachines: ["drill", "pipe cutter", "tile cutter", "paintbrush", "electrical tester"],
    visualDescription:
      "A cutaway view showing wires and pipes in walls. One apartment is fully finished with painted walls, tiled floor, and a kitchen. The building exterior is complete and beautiful.",
    certainty: "common-process",
  },
  {
    stageNumber: 7,
    title: "Landscaping, inspection, and handover",
    shortExplanation:
      "The area around the building is landscaped with paths and plants. Inspectors check everything is safe and correct.",
    technicalExplanation:
      "External landscaping including paving, planting, and parking areas. Fire safety systems tested. Electrical and plumbing inspections conducted. Building code compliance verified. Occupancy certificate issued.",
    materials: ["paving stones", "topsoil", "plants", "signage"],
    toolsOrMachines: ["testing equipment", "inspection checklists"],
    visualDescription:
      "The completed apartment building with landscaped gardens, a paved entrance path, and parked cars. The building looks exactly like the original photo but in cartoon style. A 'Welcome Home' banner hangs at the entrance.",
    certainty: "common-process",
  },
  {
    stageNumber: 8,
    title: "Residents move in",
    shortExplanation:
      "The building is complete! Families move into their new apartments, making the building a home.",
    technicalExplanation:
      "Final cleaning and punch list items completed. Utility connections activated. Building management systems commissioned. Residents receive keys and move-in documentation. Common areas and elevators operational.",
    materials: ["cleaning supplies", "documentation", "keys"],
    toolsOrMachines: ["cleaning equipment"],
    visualDescription:
      "A cheerful scene of the finished apartment building with people moving in. Moving trucks and happy families carrying boxes. Lights glow warmly from windows. The building is vibrant and alive.",
    certainty: "likely",
  },
];
