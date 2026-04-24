export type PriorityCategory = "TOP" | "MEDIUM" | "LOW";

export type PlotFactorKey =
  | "area"
  | "price"
  | "distance"
  | "infrastructure"
  | "demand"
  | "communications"
  | "permit";

export type Plot = {
  id: string;
  externalId?: string;
  name: string;
  location: string;
  district: string;
  country: string;
  areaSqm: number;
  pricePerSqm: number;
  distanceToCenterKm: number;
  hasWater: boolean;
  hasElectricity: boolean;
  hasGas: boolean;
  landType: string;
  buildingPermit: boolean;
  infrastructureScore: number;
  demandScore: number;
  priorityScore?: number;
  priorityCategory?: PriorityCategory;
  scoreExplanation?: string[];
  scoreBreakdown?: Record<PlotFactorKey, number>;
  extraAttributes: Record<string, string | number | boolean | null>;
  source: "manual" | "import" | "seed";
  updatedAt: string;
};

export type PlotFilters = {
  query: string;
  district: string;
  priority: PriorityCategory | "ALL";
  minPrice: number | null;
  maxPrice: number | null;
  minArea: number | null;
  maxArea: number | null;
};
