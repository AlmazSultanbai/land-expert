import { defaultScoringSettings } from "@/lib/mock-data";
import type { ScoringSettings } from "@/types/scoring";

export async function getScoringSettings(): Promise<ScoringSettings> {
  return defaultScoringSettings;
}
