export interface ImageAnalysis {
  objectName: string;
  category: string;
  description: string;
  confidence: number;
  visibleMaterials: string[];
  visibleFeatures: string[];
  possibleConstructionMethod: string;
  limitations: string[];
}
