import { cn } from "@/lib/utils";

export function ScoreBar({ score }: { score: number }) {
  const tone = score >= 75 ? "bg-emerald-500" : score >= 45 ? "bg-amber-400" : "bg-rose-400";

  return (
    <div className="space-y-2">
      <div className="h-3 overflow-hidden rounded-full bg-[#e4e0d5]">
        <div className={cn("h-full rounded-full transition-all", tone)} style={{ width: `${score}%` }} />
      </div>
      <p className="text-sm font-medium text-[#56605e]">{score.toFixed(1)} / 100</p>
    </div>
  );
}
