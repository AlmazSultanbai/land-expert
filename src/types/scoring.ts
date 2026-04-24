import type { PlotFactorKey } from "@/types/plot";

export type ScoringWeights = Record<PlotFactorKey, number>;
export type ScoringToggles = Record<PlotFactorKey, boolean>;

export type ScoringPenalties = {
  noPermit: number;
  perMissingCommunication: number;
};

export type ScoringThresholds = {
  top: number;
  medium: number;
};

export type ScoringSettings = {
  weights: ScoringWeights;
  toggles: ScoringToggles;
  penalties: ScoringPenalties;
  thresholds: ScoringThresholds;
};
