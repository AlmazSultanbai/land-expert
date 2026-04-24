import type { Plot } from "@/types/plot";

const labels: Record<string, string> = {
  area: "Площадь",
  price: "Цена",
  distance: "Расстояние",
  infrastructure: "Инфраструктура",
  demand: "Спрос",
  communications: "Коммуникации",
  permit: "Разрешение",
};

export function ScoreBreakdownCard({ plot }: { plot: Plot }) {
  return (
    <article className="rounded-[32px] border border-[#d8ddd5] bg-white p-6 shadow-sm">
      <p className="text-xs uppercase tracking-[0.24em] text-[#6f776e]">Score breakdown</p>
      <h2 className="mt-2 text-xl font-semibold tracking-tight">Вклад факторов</h2>
      <div className="mt-6 space-y-4">
        {Object.entries(plot.scoreBreakdown ?? {}).map(([key, value]) => (
          <div key={key} className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span>{labels[key]}</span>
              <span>{value.toFixed(1)}</span>
            </div>
            <div className="h-2 rounded-full bg-[#ece7db]">
              <div className="h-full rounded-full bg-[#0f7b6f]" style={{ width: `${Math.min(value, 100)}%` }} />
            </div>
          </div>
        ))}
      </div>
    </article>
  );
}
