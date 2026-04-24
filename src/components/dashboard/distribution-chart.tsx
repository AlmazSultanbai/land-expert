"use client";

import { useEffect, useState } from "react";
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { useLandExpertState } from "@/components/providers/app-state-provider";

const colors = ["#20b26b", "#f4b63d", "#e4635d"];

export function DistributionChart() {
  const { plots } = useLandExpertState();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const data = [
    { name: "TOP", value: plots.filter((plot) => plot.priorityCategory === "TOP").length },
    { name: "MEDIUM", value: plots.filter((plot) => plot.priorityCategory === "MEDIUM").length },
    { name: "LOW", value: plots.filter((plot) => plot.priorityCategory === "LOW").length },
  ];

  return (
    <article className="rounded-[32px] border border-[#d8ddd5] bg-white p-6 shadow-sm">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-[0.24em] text-[#6f776e]">Analytics</p>
          <h2 className="mt-2 text-xl font-semibold tracking-tight">Распределение приоритетов</h2>
        </div>
      </div>
      <div className="mt-6 h-72">
        {mounted ? (
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={data} dataKey="value" innerRadius={70} outerRadius={110} paddingAngle={6}>
                {data.map((entry, index) => (
                  <Cell key={entry.name} fill={colors[index]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        ) : (
          <div className="h-full animate-pulse rounded-[28px] bg-[#f7f4ed]" />
        )}
      </div>
      <div className="grid gap-3 md:grid-cols-3">
        {data.map((item, index) => (
          <div key={item.name} className="rounded-2xl bg-[#f7f4ed] px-4 py-3">
            <div className="flex items-center gap-2">
              <span className="size-2.5 rounded-full" style={{ backgroundColor: colors[index] }} />
              <span className="text-sm font-medium">{item.name}</span>
            </div>
            <p className="mt-2 text-2xl font-semibold">{item.value}</p>
          </div>
        ))}
      </div>
    </article>
  );
}
