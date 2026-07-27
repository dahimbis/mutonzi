import type { ImageAnalysis } from "@/types/analysis";
import type { BuildStage } from "@/types/story";

export const bridgeAnalysis: ImageAnalysis = {
  objectName: "Steel suspension bridge",
  category: "infrastructure",
  description:
    "A steel suspension bridge spanning a river with two main towers, thick steel cables, and a road deck. The towers are made of concrete or steel, connected by main cables from which vertical suspender cables hang to support the deck.",
  confidence: 0.85,
  visibleMaterials: ["structural steel", "concrete towers", "steel cables", "asphalt deck"],
  visibleFeatures: [
    "two main towers",
    "main suspension cables",
    "vertical suspender cables",
    "road deck",
    "concrete anchorages",
  ],
  possibleConstructionMethod:
    "Tower construction first, then cable spinning, followed by deck section assembly hung from cables",
  limitations: [
    "Underwater foundation details not visible",
    "Internal cable structure unclear",
    "Exact steel grade cannot be determined",
    "Age and maintenance history unknown",
  ],
};

export const bridgeStages: BuildStage[] = [
  {
    stageNumber: 1,
    title: "Site survey and foundation design",
    shortExplanation:
      "Engineers study the river, its banks, and the ground below to design foundations that can hold the enormous bridge.",
    technicalExplanation:
      "Geotechnical surveys determine bedrock depth. Hydrological studies assess water flow and scour potential. Wind tunnel tests on scale models. Environmental impact assessment completed. Foundation type selected based on soil and water conditions.",
    materials: ["survey equipment", "soil samples", "scale models"],
    toolsOrMachines: ["drilling rigs", "sonar equipment", "wind tunnel"],
    visualDescription:
      "A wide river with engineers on both banks. Survey equipment points across the water. A blueprint overlay shows the planned bridge silhouette. Boats take measurements on the water.",
    certainty: "common-process",
  },
  {
    stageNumber: 2,
    title: "Tower foundations underwater",
    shortExplanation:
      "Huge watertight chambers called caissons are sunk to the river bottom and filled with concrete to create solid bases for the towers.",
    technicalExplanation:
      "Caissons (large watertight chambers) constructed and floated into position. Sunk to bedrock by excavating material from inside. Filled with concrete to form massive foundation blocks. Cofferdams may be used for shallower foundations. Each foundation handles thousands of tons of load.",
    materials: ["steel caissons", "concrete", "rebar", "cofferdams"],
    toolsOrMachines: ["barges", "cranes", "dredging equipment", "concrete pumps"],
    visualDescription:
      "A large cylindrical caisson being lowered into the river from barges. Cranes and construction vessels surround it. Underwater, concrete fills the base. Bubbles rise from the work below the waterline.",
    certainty: "common-process",
  },
  {
    stageNumber: 3,
    title: "Tower construction",
    shortExplanation:
      "The bridge's tall towers rise piece by piece from the foundations. They'll hold all the cables that support the road.",
    technicalExplanation:
      "Tower sections fabricated off-site and transported by barge. Sections lifted by crane and bolted together progressively. Internal access ladders and maintenance systems installed. Towers rise to full height of 100-200+ meters above water.",
    materials: ["steel or concrete sections", "high-strength bolts", "access ladders"],
    toolsOrMachines: ["tower cranes", "hydraulic jacks", "barges", "welding equipment"],
    visualDescription:
      "Two tall towers rising from the river, one complete and one still being built. A crane lifts a steel section to the top. Workers visible on scaffolding near the top. The towers are impressively tall against the sky.",
    certainty: "common-process",
  },
  {
    stageNumber: 4,
    title: "Main cable spinning",
    shortExplanation:
      "Thousands of thin steel wires are spun back and forth between the towers to form the thick main cables that will hold the bridge deck.",
    technicalExplanation:
      "A pilot cable is strung across towers first. Spinning wheels carry individual wires back and forth, building up cable cross-section. Thousands of parallel wires compacted and wrapped with protective wire. Cables draped in catenary curve between towers and anchored at both ends.",
    materials: ["high-tensile steel wire", "cable bands", "wrapping wire"],
    toolsOrMachines: ["spinning wheels", "cable compactors", "wrapping machines"],
    visualDescription:
      "Thick cables curving gracefully between the two towers. A spinning wheel travels along carrying wire. Workers in harnesses attach cable bands. The cables shimmer with thousands of parallel wires catching sunlight.",
    certainty: "common-process",
  },
  {
    stageNumber: 5,
    title: "Suspender cables and deck sections",
    shortExplanation:
      "Vertical cables hang down from the main cables. Road deck sections are lifted into place and attached to these hanging cables.",
    technicalExplanation:
      "Vertical suspender cables attached to main cables at regular intervals using cable bands. Prefabricated deck sections (steel truss or box girder) floated in on barges and lifted to position. Connected to suspender cables and bolted to adjacent sections. Built from towers outward to maintain balance.",
    materials: ["suspender cables", "steel deck sections", "bolts", "connections"],
    toolsOrMachines: ["floating cranes", "barges", "bolt tensioning equipment"],
    visualDescription:
      "Deck sections being lifted from a barge and attached to vertical cables hanging from the main cables. The road surface extends outward from both towers. The bridge is starting to look complete, spanning most of the river.",
    certainty: "common-process",
  },
  {
    stageNumber: 6,
    title: "Road surface and safety systems",
    shortExplanation:
      "The road is paved, barriers and lights are installed, and safety inspection systems are added throughout the bridge.",
    technicalExplanation:
      "Asphalt or concrete road surface laid on deck. Safety barriers and railings installed. Lighting system wired and tested. Drainage channels added. Expansion joints placed to allow thermal movement. Traffic management systems installed. Wind fairings attached if needed.",
    materials: ["asphalt", "safety barriers", "lighting", "drainage", "expansion joints"],
    toolsOrMachines: ["paving machines", "line-marking equipment", "electrical installers"],
    visualDescription:
      "The completed bridge with fresh smooth road surface, white lane markings, tall lighting poles, and safety barriers. The bridge spans the full river beautifully. Cars are ready to cross for the first time.",
    certainty: "common-process",
  },
  {
    stageNumber: 7,
    title: "Load testing and opening",
    shortExplanation:
      "Heavy trucks drive onto the bridge to test it can handle the weight. After passing all tests, the bridge opens to traffic with a celebration!",
    technicalExplanation:
      "Static and dynamic load tests using calibrated trucks. Deflection measurements compared to design predictions. Vibration and wind response monitored. All systems tested under load. Regulatory inspection and certification. Public opening ceremony.",
    materials: ["test trucks", "monitoring sensors"],
    toolsOrMachines: ["strain gauges", "accelerometers", "GPS monitoring"],
    visualDescription:
      "The magnificent completed suspension bridge with a line of test trucks driving across. A celebration with banners and crowds on the riverbank. The bridge looks exactly like the photographed bridge in cheerful cartoon style.",
    certainty: "common-process",
  },
  {
    stageNumber: 8,
    title: "Connecting communities",
    shortExplanation:
      "The bridge is open! Cars, trucks, and pedestrians cross freely, connecting two sides of the river that were once separated.",
    technicalExplanation:
      "Bridge enters service with ongoing monitoring and maintenance program. Sensors track structural health. Regular inspections ensure cable and deck integrity. The bridge serves the community for decades or even centuries.",
    materials: [],
    toolsOrMachines: ["structural monitoring system"],
    visualDescription:
      "A panoramic view of the beautiful suspension bridge bustling with traffic. Boats pass underneath. The sun sets behind the towers creating a golden glow. The bridge is a landmark connecting two vibrant communities.",
    certainty: "likely",
  },
];
