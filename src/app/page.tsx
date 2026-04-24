"use client";

import { useMemo, useState } from "react";
import { DistributionChart } from "@/components/dashboard/distribution-chart";
import { KpiCards } from "@/components/dashboard/kpi-cards";
import { PlotsFilters } from "@/components/plots/plots-filters";
import { PlotsTable, filterPlots } from "@/components/plots/plots-table";
import { useLandExpertState } from "@/components/providers/app-state-provider";
import { PriorityBadge } from "@/components/ui/priority-badge";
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

export default function DashboardPage() {
  const { plots } = useLandExpertState();
  const [filters, setFilters] = useState<PlotFilters>(initialFilters);

  const districts = useMemo(
    () => [...new Set(plots.map((plot) => plot.district))].sort((a, b) => a.localeCompare(b)),
    [plots],
  );
  const topThree = useMemo(
    () =>
      [...filterPlots(plots, filters)]
        .sort((a, b) => (b.priorityScore ?? 0) - (a.priorityScore ?? 0))
        .slice(0, 3),
    [filters, plots],
  );

  return (
    <div className="space-y-6">
      <section className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-[32px] border border-[#d8ddd5] bg-[#102221] p-6 text-white shadow-sm">
          <p className="text-xs uppercase tracking-[0.26em] text-white/50">Priority engine</p>
          <h2 className="mt-3 max-w-2xl text-4xl font-semibold tracking-tight">
            Принимайте решение по участкам на основе нормализованного скоринга, а не интуиции.
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-white/70">
            Land Expert объединяет импорт Excel, настраиваемые веса, штрафы за риски и понятное объяснение,
            почему участок попадает в `TOP`, `MEDIUM` или `LOW`.
          </p>
        </div>

        <div className="rounded-[32px] border border-[#d8ddd5] bg-white p-6 shadow-sm">
          <p className="text-xs uppercase tracking-[0.24em] text-[#6f776e]">Shortlist</p>
          <h2 className="mt-2 text-xl font-semibold tracking-tight">Лучшие кандидаты</h2>
          <div className="mt-6 space-y-4">
            {topThree.map((plot) => (
              <div key={plot.id} className="rounded-2xl bg-[#f7f4ed] p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-semibold">{plot.name}</p>
                    <p className="mt-1 text-sm text-[#6f776e]">{plot.location}</p>
                  </div>
                  <PriorityBadge category={plot.priorityCategory ?? "LOW"} />
                </div>
                <p className="mt-3 text-sm leading-6 text-[#394544]">{plot.scoreExplanation?.[0]}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <KpiCards />

      <div className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
        <DistributionChart />
        <div className="space-y-6">
          <PlotsFilters filters={filters} onChange={setFilters} districts={districts} />
          <PlotsTable plots={plots} filters={filters} />
        </div>
      </div>
    </div>
  );
}
