"use client";

import type { PlotFilters } from "@/types/plot";

type Props = {
  filters: PlotFilters;
  onChange: (filters: PlotFilters) => void;
  districts: string[];
};

export function PlotsFilters({ filters, onChange, districts }: Props) {
  return (
    <section className="grid gap-3 rounded-[28px] border border-[#d8ddd5] bg-white p-5 shadow-sm lg:grid-cols-5">
      <input
        value={filters.query}
        onChange={(event) => onChange({ ...filters, query: event.target.value })}
        className="rounded-2xl border border-[#d8ddd5] px-4 py-3 outline-none ring-0"
        placeholder="Поиск по названию и локации"
      />
      <select
        value={filters.district}
        onChange={(event) => onChange({ ...filters, district: event.target.value })}
        className="rounded-2xl border border-[#d8ddd5] px-4 py-3 outline-none"
      >
        <option value="">Все районы</option>
        {districts.map((district) => (
          <option key={district} value={district}>
            {district}
          </option>
        ))}
      </select>
      <select
        value={filters.priority}
        onChange={(event) => onChange({ ...filters, priority: event.target.value as PlotFilters["priority"] })}
        className="rounded-2xl border border-[#d8ddd5] px-4 py-3 outline-none"
      >
        <option value="ALL">Все приоритеты</option>
        <option value="TOP">TOP</option>
        <option value="MEDIUM">MEDIUM</option>
        <option value="LOW">LOW</option>
      </select>
      <input
        type="number"
        value={filters.minPrice ?? ""}
        onChange={(event) =>
          onChange({ ...filters, minPrice: event.target.value ? Number(event.target.value) : null })
        }
        className="rounded-2xl border border-[#d8ddd5] px-4 py-3 outline-none"
        placeholder="Цена от"
      />
      <input
        type="number"
        value={filters.minArea ?? ""}
        onChange={(event) =>
          onChange({ ...filters, minArea: event.target.value ? Number(event.target.value) : null })
        }
        className="rounded-2xl border border-[#d8ddd5] px-4 py-3 outline-none"
        placeholder="Площадь от"
      />
    </section>
  );
}
