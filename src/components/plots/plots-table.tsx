"use client";

import Link from "next/link";
import { useMemo } from "react";
import { PriorityBadge } from "@/components/ui/priority-badge";
import { ScoreBar } from "@/components/ui/score-bar";
import { formatNumber } from "@/lib/utils";
import type { Plot, PlotFilters } from "@/types/plot";

type Props = {
  plots: Plot[];
  filters: PlotFilters;
  onPlotChange?: (plot: Plot) => void;
};

export function filterPlots(plots: Plot[], filters: PlotFilters) {
  return plots.filter((plot) => {
    const matchesQuery =
      !filters.query ||
      `${plot.name} ${plot.location}`.toLowerCase().includes(filters.query.toLowerCase());
    const matchesDistrict = !filters.district || plot.district === filters.district;
    const matchesPriority = filters.priority === "ALL" || plot.priorityCategory === filters.priority;
    const matchesMinPrice = filters.minPrice === null || plot.pricePerSqm >= filters.minPrice;
    const matchesMinArea = filters.minArea === null || plot.areaSqm >= filters.minArea;
    const matchesMaxPrice = filters.maxPrice === null || plot.pricePerSqm <= filters.maxPrice;
    const matchesMaxArea = filters.maxArea === null || plot.areaSqm <= filters.maxArea;

    return (
      matchesQuery &&
      matchesDistrict &&
      matchesPriority &&
      matchesMinPrice &&
      matchesMinArea &&
      matchesMaxPrice &&
      matchesMaxArea
    );
  });
}

export function PlotsTable({ plots, filters, onPlotChange }: Props) {
  const filtered = useMemo(
    () => filterPlots(plots, filters).sort((a, b) => (b.priorityScore ?? 0) - (a.priorityScore ?? 0)),
    [filters, plots],
  );

  return (
    <article className="overflow-hidden rounded-[32px] border border-[#d8ddd5] bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="min-w-full text-left">
          <thead className="bg-[#f7f4ed] text-xs uppercase tracking-[0.2em] text-[#6f776e]">
            <tr>
              <th className="px-5 py-4">Участок</th>
              <th className="px-5 py-4">Локация</th>
              <th className="px-5 py-4">Площадь</th>
              <th className="px-5 py-4">Цена / м²</th>
              <th className="px-5 py-4">Инфра</th>
              <th className="px-5 py-4">Спрос</th>
              <th className="px-5 py-4">Приоритет</th>
              <th className="px-5 py-4">Категория</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((plot) => (
              <tr key={plot.id} className="border-t border-[#ece7db] align-top">
                <td className="px-5 py-4">
                  <Link href={`/plots/${plot.id}`} className="font-semibold hover:underline">
                    {plot.name}
                  </Link>
                  <p className="mt-1 text-sm text-[#6f776e]">{plot.landType}</p>
                </td>
                <td className="px-5 py-4">
                  <div className="space-y-1">
                    <p>{plot.location}</p>
                    <p className="text-sm text-[#6f776e]">{plot.district}</p>
                  </div>
                </td>
                <td className="px-5 py-4">
                  {onPlotChange ? (
                    <input
                      type="number"
                      className="w-28 rounded-xl border border-[#d8ddd5] px-3 py-2"
                      value={plot.areaSqm}
                      onChange={(event) =>
                        onPlotChange({
                          ...plot,
                          areaSqm: Number(event.target.value),
                          updatedAt: new Date().toISOString(),
                        })
                      }
                    />
                  ) : (
                    `${formatNumber(plot.areaSqm)} м²`
                  )}
                </td>
                <td className="px-5 py-4">
                  {onPlotChange ? (
                    <input
                      type="number"
                      className="w-24 rounded-xl border border-[#d8ddd5] px-3 py-2"
                      value={plot.pricePerSqm}
                      onChange={(event) =>
                        onPlotChange({
                          ...plot,
                          pricePerSqm: Number(event.target.value),
                          updatedAt: new Date().toISOString(),
                        })
                      }
                    />
                  ) : (
                    `$${formatNumber(plot.pricePerSqm)}`
                  )}
                </td>
                <td className="px-5 py-4">{plot.infrastructureScore}/10</td>
                <td className="px-5 py-4">{plot.demandScore}/10</td>
                <td className="px-5 py-4 min-w-44">
                  <ScoreBar score={plot.priorityScore ?? 0} />
                </td>
                <td className="px-5 py-4">
                  <PriorityBadge category={plot.priorityCategory ?? "LOW"} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </article>
  );
}
