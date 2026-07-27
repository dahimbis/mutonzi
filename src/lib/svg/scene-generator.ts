/**
 * Generates simple SVG illustrations showing progressive construction.
 * Used in mock mode to provide visual scene cards without AI generation.
 */

const PALETTES = {
  building: {
    sky: "#e8f4fd",
    ground: "#8B7355",
    primary: "#607D8B",
    secondary: "#90A4AE",
    accent: "#FF9800",
    highlight: "#4CAF50",
  },
  infrastructure: {
    sky: "#e3f2fd",
    ground: "#5D4037",
    primary: "#37474F",
    secondary: "#78909C",
    accent: "#F44336",
    highlight: "#2196F3",
  },
  furniture: {
    sky: "#FFF8E1",
    ground: "#BCAAA4",
    primary: "#795548",
    secondary: "#A1887F",
    accent: "#FF5722",
    highlight: "#FFC107",
  },
  "consumer-product": {
    sky: "#E8F5E9",
    ground: "#BDBDBD",
    primary: "#1565C0",
    secondary: "#42A5F5",
    accent: "#00BCD4",
    highlight: "#4CAF50",
  },
  electronics: {
    sky: "#ECEFF1",
    ground: "#455A64",
    primary: "#263238",
    secondary: "#546E7A",
    accent: "#00BCD4",
    highlight: "#76FF03",
  },
  footwear: {
    sky: "#FFF3E0",
    ground: "#EFEBE9",
    primary: "#E65100",
    secondary: "#FF9800",
    accent: "#212121",
    highlight: "#FFFFFF",
  },
};

type CategoryKey = keyof typeof PALETTES;

function getPalette(category: string) {
  if (category in PALETTES) return PALETTES[category as CategoryKey];
  return PALETTES.building;
}

function buildingScene(stageNumber: number, totalStages: number, palette: typeof PALETTES.building): string {
  const progress = stageNumber / totalStages;
  const buildingHeight = 60 + progress * 140;
  const floors = Math.floor(progress * 6);
  const hasRoof = progress > 0.6;
  const hasWindows = progress > 0.4;
  const hasDetails = progress > 0.8;

  let elements = "";

  // Ground
  elements += `<rect x="0" y="220" width="400" height="80" fill="${palette.ground}" rx="0"/>`;

  // Building body
  if (progress > 0.1) {
    const y = 220 - buildingHeight;
    elements += `<rect x="120" y="${y}" width="160" height="${buildingHeight}" fill="${palette.primary}" rx="4"/>`;

    // Floors
    for (let i = 0; i < floors; i++) {
      const floorY = 220 - (i + 1) * (buildingHeight / (floors + 1));
      elements += `<rect x="120" y="${floorY}" width="160" height="2" fill="${palette.secondary}" opacity="0.5"/>`;
    }

    // Windows
    if (hasWindows) {
      for (let row = 0; row < Math.min(floors, 5); row++) {
        for (let col = 0; col < 3; col++) {
          const wx = 140 + col * 45;
          const wy = 200 - row * 35;
          if (wy > y + 10) {
            elements += `<rect x="${wx}" y="${wy}" width="20" height="25" fill="#81D4FA" rx="2"/>`;
          }
        }
      }
    }

    // Roof
    if (hasRoof) {
      elements += `<rect x="115" y="${y - 8}" width="170" height="10" fill="${palette.secondary}" rx="2"/>`;
    }

    // Details (door, landscaping)
    if (hasDetails) {
      elements += `<rect x="185" y="195" width="30" height="25" fill="${palette.accent}" rx="3"/>`;
      elements += `<circle cx="100" cy="210" r="15" fill="${palette.highlight}" opacity="0.8"/>`;
      elements += `<circle cx="310" cy="210" r="12" fill="${palette.highlight}" opacity="0.8"/>`;
    }
  }

  // Construction elements for early stages
  if (progress < 0.5) {
    elements += `<rect x="320" y="180" width="8" height="60" fill="${palette.accent}"/>`;
    elements += `<rect x="300" y="180" width="48" height="4" fill="${palette.accent}"/>`;
  }

  return elements;
}

function objectScene(stageNumber: number, totalStages: number, palette: typeof PALETTES.building, category: string): string {
  const progress = stageNumber / totalStages;
  let elements = "";

  // Workbench/table surface
  elements += `<rect x="0" y="230" width="400" height="70" fill="${palette.ground}" rx="0"/>`;
  elements += `<rect x="30" y="220" width="340" height="12" fill="${palette.secondary}" rx="4"/>`;

  // Progressive object construction
  const centerX = 200;
  const centerY = 160;
  const size = 40 + progress * 60;

  if (category === "furniture") {
    // Chair-like shape building up
    if (progress > 0.15) {
      // Legs
      const legH = progress * 80;
      elements += `<rect x="${centerX - 35}" y="${220 - legH}" width="8" height="${legH}" fill="${palette.primary}" rx="2"/>`;
      elements += `<rect x="${centerX + 27}" y="${220 - legH}" width="8" height="${legH}" fill="${palette.primary}" rx="2"/>`;
      if (progress > 0.3) {
        elements += `<rect x="${centerX - 35}" y="${220 - legH}" width="8" height="${legH * 0.7}" fill="${palette.primary}" rx="2" transform="translate(-25, -10)"/>`;
        elements += `<rect x="${centerX + 27}" y="${220 - legH}" width="8" height="${legH * 0.7}" fill="${palette.primary}" rx="2" transform="translate(25, -10)"/>`;
      }
    }
    if (progress > 0.5) {
      // Seat
      elements += `<rect x="${centerX - 40}" y="${220 - 80}" width="80" height="10" fill="${palette.primary}" rx="4"/>`;
    }
    if (progress > 0.7) {
      // Backrest
      elements += `<rect x="${centerX - 40}" y="${220 - 130}" width="80" height="8" fill="${palette.primary}" rx="4"/>`;
      elements += `<rect x="${centerX - 35}" y="${220 - 130}" width="6" height="50" fill="${palette.primary}" rx="2"/>`;
      elements += `<rect x="${centerX + 29}" y="${220 - 130}" width="6" height="50" fill="${palette.primary}" rx="2"/>`;
    }
    if (progress > 0.9) {
      // Shine/finish
      elements += `<ellipse cx="${centerX}" cy="${220 - 85}" rx="35" ry="3" fill="white" opacity="0.3"/>`;
    }
  } else if (category === "consumer-product") {
    // Bottle shape building up
    const bottleH = size * 1.5;
    const bottleW = size * 0.5;
    if (progress > 0.2) {
      elements += `<rect x="${centerX - bottleW / 2}" y="${220 - bottleH}" width="${bottleW}" height="${bottleH}" fill="${palette.primary}" rx="${bottleW / 4}" opacity="${0.3 + progress * 0.7}"/>`;
    }
    if (progress > 0.4) {
      // Neck
      elements += `<rect x="${centerX - 8}" y="${220 - bottleH - 20}" width="16" height="25" fill="${palette.primary}" rx="4"/>`;
    }
    if (progress > 0.6) {
      // Cap
      elements += `<rect x="${centerX - 10}" y="${220 - bottleH - 28}" width="20" height="10" fill="${palette.accent}" rx="4"/>`;
    }
    if (progress > 0.8) {
      // Label
      elements += `<rect x="${centerX - bottleW / 2 + 4}" y="${220 - bottleH / 2 - 15}" width="${bottleW - 8}" height="30" fill="white" rx="2" opacity="0.8"/>`;
    }
  } else if (category === "electronics") {
    // Phone shape
    const phoneW = 50 + progress * 20;
    const phoneH = 90 + progress * 30;
    if (progress > 0.1) {
      elements += `<rect x="${centerX - phoneW / 2}" y="${centerY - phoneH / 2}" width="${phoneW}" height="${phoneH}" fill="${palette.primary}" rx="8"/>`;
    }
    if (progress > 0.4) {
      // Screen
      elements += `<rect x="${centerX - phoneW / 2 + 4}" y="${centerY - phoneH / 2 + 6}" width="${phoneW - 8}" height="${phoneH - 12}" fill="${palette.accent}" rx="4" opacity="0.8"/>`;
    }
    if (progress > 0.7) {
      // Camera dot
      elements += `<circle cx="${centerX}" cy="${centerY - phoneH / 2 + 15}" r="5" fill="${palette.secondary}"/>`;
    }
    if (progress > 0.9) {
      // Screen glow
      elements += `<rect x="${centerX - phoneW / 2 + 8}" y="${centerY - phoneH / 2 + 20}" width="${phoneW - 16}" height="${phoneH - 40}" fill="${palette.highlight}" rx="2" opacity="0.5"/>`;
    }
  } else if (category === "footwear") {
    // Shoe shape
    if (progress > 0.2) {
      // Sole
      const soleW = 50 + progress * 70;
      elements += `<ellipse cx="${centerX}" cy="205" rx="${soleW / 2}" ry="12" fill="${palette.accent}"/>`;
    }
    if (progress > 0.4) {
      // Midsole
      elements += `<ellipse cx="${centerX}" cy="195" rx="${45 + progress * 25}" ry="15" fill="white"/>`;
    }
    if (progress > 0.5) {
      // Upper
      elements += `<path d="M${centerX - 50} 195 Q${centerX - 30} 140 ${centerX + 10} 145 Q${centerX + 50} 150 ${centerX + 60} 195" fill="${palette.primary}" opacity="${0.5 + progress * 0.5}"/>`;
    }
    if (progress > 0.8) {
      // Details (laces, tongue)
      elements += `<line x1="${centerX - 15}" y1="165" x2="${centerX + 5}" y2="160" stroke="white" stroke-width="2"/>`;
      elements += `<line x1="${centerX - 10}" y1="170" x2="${centerX + 10}" y2="165" stroke="white" stroke-width="2"/>`;
    }
  } else {
    // Generic building (like bridge)
    if (progress > 0.1) {
      elements += `<rect x="${centerX - 80}" y="180" width="20" height="${40 + progress * 60}" fill="${palette.primary}" rx="2"/>`;
      elements += `<rect x="${centerX + 60}" y="180" width="20" height="${40 + progress * 60}" fill="${palette.primary}" rx="2"/>`;
    }
    if (progress > 0.4) {
      // Deck/span
      elements += `<rect x="${centerX - 80}" y="175" width="180" height="8" fill="${palette.secondary}" rx="2"/>`;
    }
    if (progress > 0.6) {
      // Cables
      elements += `<path d="M${centerX - 70} 140 Q${centerX} 170 ${centerX + 70} 140" fill="none" stroke="${palette.accent}" stroke-width="3"/>`;
    }
    if (progress > 0.8) {
      // Road markings
      elements += `<line x1="${centerX - 60}" y1="179" x2="${centerX + 60}" y2="179" stroke="white" stroke-width="1" stroke-dasharray="8,4"/>`;
    }
  }

  // Tools for early stages
  if (progress < 0.4) {
    elements += `<rect x="320" y="190" width="4" height="30" fill="${palette.accent}" rx="1"/>`;
    elements += `<rect x="315" y="185" width="14" height="8" fill="${palette.accent}" rx="2"/>`;
  }

  return elements;
}

export function generateSceneSVG(
  stageNumber: number,
  totalStages: number,
  category: string,
  title: string
): string {
  const palette = getPalette(category);
  const isBuilding = category === "building" || category === "infrastructure";

  const sceneElements = isBuilding
    ? buildingScene(stageNumber, totalStages, palette)
    : objectScene(stageNumber, totalStages, palette, category);

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" width="400" height="300">
    <!-- Background -->
    <rect width="400" height="300" fill="${palette.sky}"/>
    
    <!-- Scene elements -->
    ${sceneElements}
    
    <!-- Stage indicator -->
    <circle cx="30" cy="30" r="18" fill="${palette.accent}" opacity="0.9"/>
    <text x="30" y="36" text-anchor="middle" fill="white" font-size="16" font-weight="bold" font-family="system-ui">${stageNumber}</text>
  </svg>`;

  return `data:image/svg+xml;base64,${btoa(svg)}`;
}
