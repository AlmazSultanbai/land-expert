import { PriorityBadge } from "@/components/ui/priority-badge";
import { ScoreBar } from "@/components/ui/score-bar";
import type { Plot } from "@/types/plot";

export function RecommendationCard({ plot }: { plot: Plot }) {
  return (
    <article className="rounded-[32px] border border-[#d8ddd5] bg-white p-6 shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.24em] text-[#6f776e]">AI recommendation</p>
          <h2 className="mt-2 text-xl font-semibold tracking-tight">Почему участок в этом сегменте</h2>
        </div>
        <PriorityBadge category={plot.priorityCategory ?? "LOW"} />
      </div>
      <div className="mt-6">
        <ScoreBar score={plot.priorityScore ?? 0} />
      </div>
      <div className="mt-6 space-y-3">
        {(plot.scoreExplanation ?? []).map((item) => (
          <div key={item} className="rounded-2xl bg-[#f7f4ed] px-4 py-3 text-sm leading-6 text-[#31403f]">
            {item}
          </div>
        ))}
      </div>
    </article>
  );
}
