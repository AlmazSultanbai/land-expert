import { cn } from "@/lib/utils";
import type { PriorityCategory } from "@/types/plot";

const variants: Record<PriorityCategory, string> = {
  TOP: "bg-emerald-100 text-emerald-800",
  MEDIUM: "bg-amber-100 text-amber-800",
  LOW: "bg-rose-100 text-rose-800",
};

export function PriorityBadge({ category }: { category: PriorityCategory }) {
  return (
    <span className={cn("rounded-full px-3 py-1 text-xs font-semibold tracking-wide", variants[category])}>
      {category}
    </span>
  );
}
