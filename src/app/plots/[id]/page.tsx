"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { RecommendationCard } from "@/components/plots/recommendation-card";
import { ScoreBreakdownCard } from "@/components/plots/score-breakdown-card";
import { PriorityBadge } from "@/components/ui/priority-badge";
import { useLandExpertState } from "@/components/providers/app-state-provider";
import { formatNumber } from "@/lib/utils";

export default function PlotDetailsPage() {
  const params = useParams<{ id: string }>();
  const { plots } = useLandExpertState();
  const plot = plots.find((item) => item.id === params.id);

  if (!plot) {
    return (
      <div className="rounded-[32px] border border-[#d8ddd5] bg-white p-8 shadow-sm">
        <p className="text-sm text-[#5d6865]">Участок не найден. Возможно, он был удалён из локального набора данных.</p>
        <Link href="/plots" className="mt-4 inline-flex text-sm font-medium hover:underline">
          Вернуться к списку
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <Link href="/plots" className="text-sm text-[#5d6865] hover:underline">
            Назад к списку
          </Link>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight">{plot.name}</h2>
          <p className="mt-2 text-sm text-[#5d6865]">
            {plot.location} · {plot.district} · {plot.country}
          </p>
        </div>
        <PriorityBadge category={plot.priorityCategory ?? "LOW"} />
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-[28px] border border-[#d8ddd5] bg-white p-5 shadow-sm">
          <p className="text-sm text-[#6f776e]">Площадь</p>
          <p className="mt-2 text-2xl font-semibold">{formatNumber(plot.areaSqm)} м²</p>
        </div>
        <div className="rounded-[28px] border border-[#d8ddd5] bg-white p-5 shadow-sm">
          <p className="text-sm text-[#6f776e]">Цена за м²</p>
          <p className="mt-2 text-2xl font-semibold">${formatNumber(plot.pricePerSqm)}</p>
        </div>
        <div className="rounded-[28px] border border-[#d8ddd5] bg-white p-5 shadow-sm">
          <p className="text-sm text-[#6f776e]">Удалённость от центра</p>
          <p className="mt-2 text-2xl font-semibold">{plot.distanceToCenterKm} км</p>
        </div>
        <div className="rounded-[28px] border border-[#d8ddd5] bg-white p-5 shadow-sm">
          <p className="text-sm text-[#6f776e]">Разрешение</p>
          <p className="mt-2 text-2xl font-semibold">{plot.buildingPermit ? "Есть" : "Нет"}</p>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <RecommendationCard plot={plot} />
        <ScoreBreakdownCard plot={plot} />
      </div>

      <article className="rounded-[32px] border border-[#d8ddd5] bg-white p-6 shadow-sm">
        <p className="text-xs uppercase tracking-[0.24em] text-[#6f776e]">Parameters</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight">Все параметры участка</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          <div className="rounded-2xl bg-[#f7f4ed] p-4">
            <p className="text-sm text-[#6f776e]">Тип земли</p>
            <p className="mt-2 font-medium">{plot.landType}</p>
          </div>
          <div className="rounded-2xl bg-[#f7f4ed] p-4">
            <p className="text-sm text-[#6f776e]">Инфраструктура</p>
            <p className="mt-2 font-medium">{plot.infrastructureScore} / 10</p>
          </div>
          <div className="rounded-2xl bg-[#f7f4ed] p-4">
            <p className="text-sm text-[#6f776e]">Спрос</p>
            <p className="mt-2 font-medium">{plot.demandScore} / 10</p>
          </div>
          <div className="rounded-2xl bg-[#f7f4ed] p-4">
            <p className="text-sm text-[#6f776e]">Вода</p>
            <p className="mt-2 font-medium">{plot.hasWater ? "Да" : "Нет"}</p>
          </div>
          <div className="rounded-2xl bg-[#f7f4ed] p-4">
            <p className="text-sm text-[#6f776e]">Электричество</p>
            <p className="mt-2 font-medium">{plot.hasElectricity ? "Да" : "Нет"}</p>
          </div>
          <div className="rounded-2xl bg-[#f7f4ed] p-4">
            <p className="text-sm text-[#6f776e]">Газ</p>
            <p className="mt-2 font-medium">{plot.hasGas ? "Да" : "Нет"}</p>
          </div>
        </div>
      </article>
    </div>
  );
}
