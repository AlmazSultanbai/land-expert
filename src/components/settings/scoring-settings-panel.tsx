"use client";

import { useLandExpertState } from "@/components/providers/app-state-provider";
import type { PlotFactorKey } from "@/types/plot";

const labels: Record<PlotFactorKey, string> = {
  area: "Площадь",
  price: "Обратная цена",
  distance: "Обратное расстояние",
  infrastructure: "Инфраструктура",
  demand: "Спрос",
  communications: "Коммуникации",
  permit: "Разрешение",
};

export function ScoringSettingsPanel() {
  const { settings, updateSettings } = useLandExpertState();

  return (
    <section className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
      <article className="rounded-[32px] border border-[#d8ddd5] bg-white p-6 shadow-sm">
        <p className="text-xs uppercase tracking-[0.24em] text-[#6f776e]">Scoring controls</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight">Веса и факторы</h2>
        <div className="mt-6 space-y-5">
          {(Object.keys(settings.weights) as PlotFactorKey[]).map((key) => (
            <div key={key} className="rounded-2xl border border-[#ece7db] p-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="font-medium">{labels[key]}</p>
                  <p className="text-sm text-[#6f776e]">Включайте/выключайте фактор и меняйте его вклад.</p>
                </div>
                <label className="inline-flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    checked={settings.toggles[key]}
                    onChange={(event) =>
                      updateSettings({
                        ...settings,
                        toggles: { ...settings.toggles, [key]: event.target.checked },
                      })
                    }
                  />
                  Активен
                </label>
              </div>
              <div className="mt-4 flex items-center gap-4">
                <input
                  type="range"
                  min={0}
                  max={30}
                  value={settings.weights[key]}
                  onChange={(event) =>
                    updateSettings({
                      ...settings,
                      weights: { ...settings.weights, [key]: Number(event.target.value) },
                    })
                  }
                  className="w-full"
                />
                <div className="min-w-16 rounded-xl bg-[#f7f4ed] px-3 py-2 text-center text-sm font-semibold">
                  {settings.weights[key]}
                </div>
              </div>
            </div>
          ))}
        </div>
      </article>

      <article className="rounded-[32px] border border-[#d8ddd5] bg-white p-6 shadow-sm">
        <p className="text-xs uppercase tracking-[0.24em] text-[#6f776e]">Policy</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight">Штрафы и пороги</h2>
        <div className="mt-6 space-y-5">
          <label className="block space-y-2">
            <span className="text-sm font-medium">Штраф за отсутствие разрешения</span>
            <input
              type="number"
              value={settings.penalties.noPermit}
              onChange={(event) =>
                updateSettings({
                  ...settings,
                  penalties: { ...settings.penalties, noPermit: Number(event.target.value) },
                })
              }
              className="w-full rounded-2xl border border-[#d8ddd5] px-4 py-3"
            />
          </label>
          <label className="block space-y-2">
            <span className="text-sm font-medium">Штраф за каждую недостающую коммуникацию</span>
            <input
              type="number"
              value={settings.penalties.perMissingCommunication}
              onChange={(event) =>
                updateSettings({
                  ...settings,
                  penalties: {
                    ...settings.penalties,
                    perMissingCommunication: Number(event.target.value),
                  },
                })
              }
              className="w-full rounded-2xl border border-[#d8ddd5] px-4 py-3"
            />
          </label>
          <label className="block space-y-2">
            <span className="text-sm font-medium">Порог для TOP</span>
            <input
              type="number"
              value={settings.thresholds.top}
              onChange={(event) =>
                updateSettings({
                  ...settings,
                  thresholds: { ...settings.thresholds, top: Number(event.target.value) },
                })
              }
              className="w-full rounded-2xl border border-[#d8ddd5] px-4 py-3"
            />
          </label>
          <label className="block space-y-2">
            <span className="text-sm font-medium">Порог для MEDIUM</span>
            <input
              type="number"
              value={settings.thresholds.medium}
              onChange={(event) =>
                updateSettings({
                  ...settings,
                  thresholds: { ...settings.thresholds, medium: Number(event.target.value) },
                })
              }
              className="w-full rounded-2xl border border-[#d8ddd5] px-4 py-3"
            />
          </label>
        </div>
      </article>
    </section>
  );
}
