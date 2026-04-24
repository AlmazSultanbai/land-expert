import { seedPlots } from "@/lib/mock-data";
import { scorePlots } from "@/lib/scoring";
import { supabase } from "@/lib/supabase/client";
import type { Plot } from "@/types/plot";
import type { ScoringSettings } from "@/types/scoring";

export async function getPlots(settings: ScoringSettings): Promise<Plot[]> {
  if (!supabase) {
    return scorePlots(seedPlots, settings);
  }

  const { data, error } = await supabase.from("plots").select("*").order("updated_at", { ascending: false });

  if (error || !data) {
    return scorePlots(seedPlots, settings);
  }

  const mapped = data.map((row) => ({
    id: row.id,
    externalId: row.external_id ?? undefined,
    name: row.name,
    location: row.location,
    district: row.district,
    country: row.country,
    areaSqm: Number(row.area_sqm),
    pricePerSqm: Number(row.price_per_sqm),
    distanceToCenterKm: Number(row.distance_to_center_km),
    hasWater: Boolean(row.has_water),
    hasElectricity: Boolean(row.has_electricity),
    hasGas: Boolean(row.has_gas),
    landType: row.land_type,
    buildingPermit: Boolean(row.building_permit),
    infrastructureScore: Number(row.infrastructure_score),
    demandScore: Number(row.demand_score),
    extraAttributes: row.extra_attributes ?? {},
    source: "import" as const,
    updatedAt: row.updated_at,
  }));

  return scorePlots(mapped, settings);
}
