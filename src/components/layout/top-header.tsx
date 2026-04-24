"use client";

import { useMemo } from "react";
import { Search } from "lucide-react";
import { useLandExpertState } from "@/components/providers/app-state-provider";

export function TopHeader() {
  const { plots } = useLandExpertState();

  const topPlot = useMemo(
    () => [...plots].sort((a, b) => (b.priorityScore ?? 0) - (a.priorityScore ?? 0)).at(0),
    [plots],
  );

  return (
    <header className="sticky top-0 z-20 flex flex-wrap items-center justify-between gap-4 border-b border-[#d8ddd5] bg-[#f5f1e8]/90 px-6 py-5 backdrop-blur">
      <div>
        <p className="text-xs uppercase tracking-[0.26em] text-[#6f776e]">Decision cockpit</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-[#132123]">Land Expert</h1>
      </div>

      <div className="flex items-center gap-3">
        <div className="flex min-w-72 items-center gap-3 rounded-2xl border border-[#d8ddd5] bg-white px-4 py-3 shadow-sm">
          <Search className="size-4 text-[#6f776e]" />
          <span className="text-sm text-[#889087]">Скоринг, импорт и shortlist участков</span>
        </div>
        <div className="rounded-2xl border border-[#d8ddd5] bg-white px-4 py-3 shadow-sm">
          <p className="text-xs uppercase tracking-[0.22em] text-[#6f776e]">Top candidate</p>
          <p className="mt-1 text-sm font-semibold text-[#132123]">{topPlot?.name ?? "Нет данных"}</p>
        </div>
      </div>
    </header>
  );
}
