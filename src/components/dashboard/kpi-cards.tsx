"use client";

import { useMemo } from "react";
import { ArrowUpRight, CircleAlert, Trophy, Warehouse } from "lucide-react";
import { useLandExpertState } from "@/components/providers/app-state-provider";
import { formatNumber } from "@/lib/utils";

export function KpiCards() {
  const { plots } = useLandExpertState();

  const metrics = useMemo(() => {
    const sorted = [...plots].sort((a, b) => (b.priorityScore ?? 0) - (a.priorityScore ?? 0));
    const averageScore =
      plots.reduce((sum, item) => sum + (item.priorityScore ?? 0), 0) / Math.max(plots.length, 1);

    return [
      {
        label: "Участков в системе",
        value: formatNumber(plots.length),
        accent: "bg-[#d5f36b]",
        icon: Warehouse,
      },
      {
        label: "Средний приоритет",
        value: `${averageScore.toFixed(1)} / 100`,
        accent: "bg-[#e7e0c7]",
        icon: ArrowUpRight,
      },
      {
        label: "Лучший кандидат",
        value: sorted[0]?.name ?? "Нет данных",
        accent: "bg-[#c7efe8]",
        icon: Trophy,
      },
      {
        label: "Нуждаются в разрешении",
        value: `${plots.filter((plot) => !plot.buildingPermit).length}`,
        accent: "bg-[#f7d1c8]",
        icon: CircleAlert,
      },
    ];
  }, [plots]);

  return (
    <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {metrics.map(({ label, value, accent, icon: Icon }) => (
        <article key={label} className="rounded-[28px] border border-[#d8ddd5] bg-white p-5 shadow-sm">
          <div className={`inline-flex rounded-2xl p-3 ${accent}`}>
            <Icon className="size-5" />
          </div>
          <p className="mt-5 text-sm text-[#6f776e]">{label}</p>
          <p className="mt-2 text-2xl font-semibold tracking-tight text-[#132123]">{value}</p>
        </article>
      ))}
    </section>
  );
}
