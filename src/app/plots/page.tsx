"use client";

import { useMemo, useState } from "react";
import { PlotsFilters } from "@/components/plots/plots-filters";
import { PlotsTable } from "@/components/plots/plots-table";
import { useLandExpertState } from "@/components/providers/app-state-provider";
import type { PlotFilters } from "@/types/plot";

const initialFilters: PlotFilters = {
  query: "",
  district: "",
  priority: "ALL",
  minPrice: null,
  maxPrice: null,
  minArea: null,
  maxArea: null,
};

export default function PlotsPage() {
  const { plots, upsertPlot } = useLandExpertState();
  const [filters, setFilters] = useState<PlotFilters>(initialFilters);

  const districts = useMemo(
    () => [...new Set(plots.map((plot) => plot.district))].sort((a, b) => a.localeCompare(b)),
    [plots],
  );

  return (
    <div className="space-y-6">
      <section>
        <p className="text-xs uppercase tracking-[0.24em] text-[#6f776e]">Registry</p>
        <h2 className="mt-2 text-3xl font-semibold tracking-tight">Участки</h2>
        <p className="mt-3 max-w-3xl text-sm leading-6 text-[#5d6865]">
          Excel-style таблица с inline-редактированием ключевых параметров. Любое изменение сразу пересчитывает
          `priority_score`.
        </p>
      </section>
      <PlotsFilters filters={filters} onChange={setFilters} districts={districts} />
      <PlotsTable plots={plots} filters={filters} onPlotChange={upsertPlot} />
    </div>
  );
}
