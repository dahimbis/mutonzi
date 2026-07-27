import type { ImageAnalysis } from "@/types/analysis";
import type { BuildStage } from "@/types/story";

export const houseAnalysis: ImageAnalysis = {
  objectName: "Single-family house",
  category: "building",
  description:
    "A single-family residential house with a pitched roof, brick or wood siding exterior, windows, and a front door. The house has a typical suburban design with a garage or driveway.",
  confidence: 0.87,
  visibleMaterials: ["brick or wood siding", "asphalt shingles", "glass windows", "concrete path"],
  visibleFeatures: [
    "pitched roof",
    "front door",
    "windows",
    "chimney",
    "driveway",
    "landscaping",
  ],
  possibleConstructionMethod:
    "Wood-frame construction with brick veneer or siding, on a concrete foundation",
  limitations: [
    "Foundation depth and type not visible",
    "Framing material (wood vs steel studs) not visible from outside",
    "Insulation type cannot be determined",
    "Exact age of construction unclear",
  ],
};

export const houseStages: BuildStage[] = [
  {
    stageNumber: 1,
    title: "Planning and site preparation",
    shortExplanation:
      "Architects draw the house plans, permits are obtained, and the building site is cleared and leveled.",
    technicalExplanation:
      "Architectural plans drawn to local building codes. Building permits obtained from municipality. Site cleared of vegetation, topsoil stripped and stockpiled. Ground leveled and compacted. Utility locations marked. Layout stakes placed per survey.",
    materials: ["plans and permits", "survey stakes", "erosion control"],
    toolsOrMachines: ["excavator", "grading equipment", "surveying tools"],
    visualDescription:
      "An empty residential lot being cleared. Blueprint plans hover above showing the house layout. Orange stakes mark corners. A small excavator levels the ground. The neighborhood is visible around the edges.",
    certainty: "common-process",
  },
  {
    stageNumber: 2,
    title: "Foundation",
    shortExplanation:
      "A concrete foundation is poured into dug trenches. This is what the entire house will sit on.",
    technicalExplanation:
      "Trenches dug for strip footings or a full basement excavated. Rebar placed and inspected. Concrete poured for footings. Foundation walls built with concrete blocks or poured concrete. Waterproofing applied to below-grade walls. Perimeter drainage installed. Slab-on-grade or basement floor poured.",
    materials: ["concrete", "rebar", "foundation blocks", "waterproofing", "gravel"],
    toolsOrMachines: ["concrete truck", "vibrator", "forms", "trowels"],
    visualDescription:
      "Fresh concrete foundation walls forming a house-shaped rectangle in the ground. The concrete is smooth and wet. Rebar pokes up from the top for the framing to connect to. A concrete truck pours into forms.",
    certainty: "common-process",
  },
  {
    stageNumber: 3,
    title: "Framing",
    shortExplanation:
      "The wooden skeleton of the house goes up — walls, floor joists, and roof rafters. The shape of the house becomes clear!",
    technicalExplanation:
      "Floor joists placed on foundation sill plate. Subfloor sheathing nailed down. Wall frames built on ground (studs, top plate, bottom plate) and tilted up. Walls connected and braced. Second floor joists if applicable. Roof trusses or rafters craned into position and secured.",
    materials: ["dimensional lumber", "plywood sheathing", "nails", "roof trusses", "hurricane ties"],
    toolsOrMachines: ["nail gun", "circular saw", "crane", "ladders", "scaffolding"],
    visualDescription:
      "The wooden frame of a house standing proud — wall studs, floor joists, and triangular roof trusses all in golden wood. Workers nail sheathing onto the walls. The house shape is clearly visible for the first time. Blue sky behind.",
    certainty: "common-process",
  },
  {
    stageNumber: 4,
    title: "Roofing and exterior",
    shortExplanation:
      "The roof gets its waterproof shingles, and the outside walls get their final covering — siding, brick, or stucco.",
    technicalExplanation:
      "Roof deck sheathed with plywood. Underlayment and ice/water shield applied. Shingles installed from bottom up. Flashing at valleys, dormers, and chimney. House wrap applied to walls for moisture barrier. Windows and exterior doors installed. Siding, brick veneer, or stucco applied.",
    materials: [
      "asphalt shingles",
      "house wrap",
      "siding/brick",
      "windows",
      "flashing",
      "exterior door",
    ],
    toolsOrMachines: ["roofing nailer", "scaffolding", "caulking gun", "brick tools"],
    visualDescription:
      "The house now has a completed roof with dark shingles and siding going up on the walls. Windows are installed showing their glass glinting. A worker on the roof nails shingles while others attach siding below. The house is becoming weather-tight.",
    certainty: "common-process",
  },
  {
    stageNumber: 5,
    title: "Mechanical systems",
    shortExplanation:
      "Electricians, plumbers, and HVAC technicians install all the systems hidden inside the walls — wires, pipes, and air ducts.",
    technicalExplanation:
      "Rough electrical wiring run through studs with outlet and switch boxes placed. Plumbing supply and drain pipes routed through walls and floors. HVAC ductwork installed. Systems inspected by building officials. Insulation blown or batted into walls and attic after inspection.",
    materials: [
      "electrical wire",
      "PVC/copper pipes",
      "HVAC ducts",
      "insulation",
      "outlet boxes",
    ],
    toolsOrMachines: ["drill", "pipe cutters", "wire strippers", "insulation blower"],
    visualDescription:
      "A cutaway view of the house walls showing blue water pipes, white drain pipes, yellow electrical wires, and silver HVAC ducts all neatly routed through the wooden studs. Pink insulation fills the gaps. Organized chaos of systems.",
    certainty: "common-process",
  },
  {
    stageNumber: 6,
    title: "Interior finishing",
    shortExplanation:
      "Drywall covers the walls, then comes painting, flooring, cabinets, countertops, and all the finishing touches that make it feel like home.",
    technicalExplanation:
      "Drywall hung, taped, mudded, and sanded. Primer and paint applied. Trim and moldings installed. Flooring laid (hardwood, tile, carpet). Kitchen cabinets and countertops installed. Bathroom fixtures and tile work. Interior doors hung. Final electrical fixtures (lights, switches, outlets) installed.",
    materials: [
      "drywall",
      "paint",
      "flooring",
      "cabinets",
      "countertops",
      "trim",
      "fixtures",
    ],
    toolsOrMachines: ["drywall tools", "paint roller", "tile cutter", "miter saw"],
    visualDescription:
      "A beautiful interior taking shape — freshly painted walls, kitchen cabinets being installed, hardwood floors gleaming. One room is fully finished with furniture, another still has painters at work. The home is warm and inviting.",
    certainty: "common-process",
  },
  {
    stageNumber: 7,
    title: "Landscaping and final inspection",
    shortExplanation:
      "The yard is landscaped with grass, plants, and a driveway. Inspectors verify everything meets building codes.",
    technicalExplanation:
      "Driveway and walkways poured or paved. Grading ensures water flows away from foundation. Topsoil replaced, lawn seeded or sodded. Landscaping planted. Final building inspection covers all systems. Certificate of occupancy issued. Utility meters set and connected.",
    materials: ["concrete/pavers", "topsoil", "sod/seed", "plants", "mulch"],
    toolsOrMachines: ["concrete truck", "grading equipment", "sod cutter"],
    visualDescription:
      "The completed house with a green lawn, planted garden beds, a paved driveway, and a welcoming front path. An inspector with a clipboard gives a thumbs up. The house looks exactly like the photographed house in cartoon style — warm, complete, and ready for its family.",
    certainty: "common-process",
  },
  {
    stageNumber: 8,
    title: "Moving in day",
    shortExplanation:
      "The keys are handed over and a family moves into their new home. From empty lot to dream house!",
    technicalExplanation:
      "Final cleaning completed. Keys transferred to owner at closing. Moving truck arrives with belongings. Utility accounts activated. Home warranty documentation provided. Typical construction timeline: 6-12 months from foundation to move-in.",
    materials: ["keys", "moving boxes"],
    toolsOrMachines: ["moving truck"],
    visualDescription:
      "A joyful scene of a family receiving keys at the front door of their new home. A moving truck in the driveway, boxes being carried in. The house glows warmly from within. A sold sign on the lawn. Happy, welcoming atmosphere.",
    certainty: "likely",
  },
];
