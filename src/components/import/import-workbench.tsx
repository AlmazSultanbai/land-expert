"use client";

import { useMemo, useState } from "react";
import Papa from "papaparse";
import * as XLSX from "xlsx";
import { useLandExpertState } from "@/components/providers/app-state-provider";
import type { Plot } from "@/types/plot";

const fieldOptions = [
  { value: "ignore", label: "Игнорировать" },
  { value: "name", label: "Название участка" },
  { value: "location", label: "Локация" },
  { value: "district", label: "Район" },
  { value: "country", label: "Страна" },
  { value: "areaSqm", label: "Площадь м²" },
  { value: "pricePerSqm", label: "Цена за м²" },
  { value: "distanceToCenterKm", label: "Расстояние до центра" },
  { value: "landType", label: "Тип земли" },
  { value: "buildingPermit", label: "Разрешение" },
  { value: "infrastructureScore", label: "Инфраструктура" },
  { value: "demandScore", label: "Спрос" },
];

type PreviewState = {
  headers: string[];
  rows: Record<string, string>[];
  mapping: Record<string, string>;
};

function autoMap(headers: string[]) {
  const map: Record<string, string> = {};
  headers.forEach((header) => {
    const key = header.toLowerCase();
    if (key.includes("наз") || key.includes("project")) map[header] = "name";
    else if (key.includes("лок")) map[header] = "location";
    else if (key.includes("район")) map[header] = "district";
    else if (key.includes("площ")) map[header] = "areaSqm";
    else if (key.includes("цен")) map[header] = "pricePerSqm";
    else if (key.includes("distance") || key.includes("расст")) map[header] = "distanceToCenterKm";
    else if (key.includes("type") || key.includes("тип")) map[header] = "landType";
    else if (key.includes("permit") || key.includes("разреш")) map[header] = "buildingPermit";
    else if (key.includes("infra")) map[header] = "infrastructureScore";
    else if (key.includes("demand") || key.includes("спрос")) map[header] = "demandScore";
    else map[header] = "ignore";
  });
  return map;
}

function parseBoolean(value: string | undefined) {
  return ["true", "yes", "да", "1"].includes(String(value ?? "").toLowerCase());
}

export function ImportWorkbench() {
  const { importPlots } = useLandExpertState();
  const [preview, setPreview] = useState<PreviewState | null>(null);
  const [status, setStatus] = useState<string>("Загрузите CSV или XLSX, чтобы подготовить импорт.");

  const mappedPlots = useMemo(() => {
    if (!preview) return [];

    return preview.rows
      .map((row, index) => {
        const result: Partial<Plot> = {};

        Object.entries(preview.mapping).forEach(([header, field]) => {
          const rawValue = row[header];
          if (!rawValue || field === "ignore") return;

          switch (field) {
            case "name":
            case "location":
            case "district":
            case "country":
            case "landType":
              result[field] = rawValue;
              break;
            case "areaSqm":
            case "pricePerSqm":
            case "distanceToCenterKm":
            case "infrastructureScore":
            case "demandScore":
              result[field] = Number(rawValue);
              break;
            case "buildingPermit":
              result[field] = parseBoolean(rawValue);
              break;
            default:
              break;
          }
        });

        if (!result.name || !result.location) return null;

        const stableName = String(result.name).toLowerCase().replace(/\s+/g, "-");

        return {
          id: `import-${stableName}-${index}`,
          name: result.name as string,
          location: result.location as string,
          district: (result.district as string) || "Не указан",
          country: (result.country as string) || "Кыргызстан",
          areaSqm: Number(result.areaSqm ?? 0),
          pricePerSqm: Number(result.pricePerSqm ?? 0),
          distanceToCenterKm: Number(result.distanceToCenterKm ?? 0),
          hasWater: true,
          hasElectricity: true,
          hasGas: false,
          landType: (result.landType as string) || "Не указан",
          buildingPermit: Boolean(result.buildingPermit),
          infrastructureScore: Number(result.infrastructureScore ?? 5),
          demandScore: Number(result.demandScore ?? 5),
          extraAttributes: row,
          source: "import" as const,
          updatedAt: new Date().toISOString(),
        };
      })
      .filter(Boolean) as Plot[];
  }, [preview]);

  async function onFileChange(file: File) {
    const extension = file.name.split(".").pop()?.toLowerCase();

    if (extension === "csv") {
      Papa.parse(file, {
        header: true,
        complete: (results: { data: Record<string, string>[] }) => {
          const rows = results.data.filter((row) => Object.values(row).some(Boolean));
          const headers = Object.keys(rows[0] ?? {});
          setPreview({ headers, rows, mapping: autoMap(headers) });
          setStatus(`CSV загружен: ${rows.length} строк в предпросмотре.`);
        },
      });
      return;
    }

    const buffer = await file.arrayBuffer();
    const workbook = XLSX.read(buffer, { type: "array" });
    const firstSheet = workbook.SheetNames[0];
    const rows = XLSX.utils.sheet_to_json<Record<string, string>>(workbook.Sheets[firstSheet], { defval: "" });
    const headers = Object.keys(rows[0] ?? {});
    setPreview({ headers, rows, mapping: autoMap(headers) });
    setStatus(`${file.name} загружен: ${rows.length} строк в предпросмотре.`);
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[1.05fr_1.2fr]">
      <section className="rounded-[32px] border border-[#d8ddd5] bg-white p-6 shadow-sm">
        <p className="text-xs uppercase tracking-[0.24em] text-[#6f776e]">Import pipeline</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight">Загрузка Excel / CSV</h2>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-[#5d6865]">
          MVP поддерживает клиентский импорт, предпросмотр и ручной маппинг колонок. После импорта участки
          сразу попадают в таблицу и пересчитываются по текущим весам.
        </p>
        <label className="mt-6 flex cursor-pointer flex-col items-center justify-center rounded-[28px] border border-dashed border-[#c9cfc5] bg-[#f7f4ed] px-6 py-12 text-center">
          <span className="text-lg font-semibold">Выбрать файл</span>
          <span className="mt-2 text-sm text-[#6f776e]">Поддерживаются `.csv`, `.xlsx`</span>
          <input
            type="file"
            accept=".csv,.xlsx,.xls"
            className="hidden"
            onChange={(event) => {
              const file = event.target.files?.[0];
              if (file) void onFileChange(file);
            }}
          />
        </label>
        <div className="mt-4 rounded-2xl bg-[#eef3e7] px-4 py-3 text-sm text-[#2d433c]">{status}</div>
        {preview && (
          <button
            onClick={() => {
              importPlots(mappedPlots);
              setStatus(`Импортировано ${mappedPlots.length} участков.`);
            }}
            className="mt-5 rounded-2xl bg-[#102221] px-5 py-3 text-sm font-medium text-white"
          >
            Импортировать в Land Expert
          </button>
        )}
      </section>

      <section className="rounded-[32px] border border-[#d8ddd5] bg-white p-6 shadow-sm">
        <p className="text-xs uppercase tracking-[0.24em] text-[#6f776e]">Column mapping</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight">Маппинг колонок</h2>
        {!preview ? (
          <div className="mt-6 rounded-[28px] bg-[#f7f4ed] p-8 text-sm text-[#6f776e]">
            После загрузки файла здесь появится настройка полей и таблица предпросмотра.
          </div>
        ) : (
          <div className="mt-6 space-y-6">
            <div className="grid gap-4 md:grid-cols-2">
              {preview.headers.map((header) => (
                <div key={header} className="rounded-2xl border border-[#ece7db] p-4">
                  <p className="text-sm font-medium">{header}</p>
                  <select
                    value={preview.mapping[header]}
                    onChange={(event) =>
                      setPreview((current) =>
                        current
                          ? { ...current, mapping: { ...current.mapping, [header]: event.target.value } }
                          : current,
                      )
                    }
                    className="mt-3 w-full rounded-xl border border-[#d8ddd5] px-3 py-2"
                  >
                    {fieldOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>
              ))}
            </div>

            <div className="overflow-x-auto rounded-2xl border border-[#ece7db]">
              <table className="min-w-full text-sm">
                <thead className="bg-[#f7f4ed]">
                  <tr>
                    {preview.headers.map((header) => (
                      <th key={header} className="px-4 py-3 text-left font-medium">
                        {header}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {preview.rows.slice(0, 5).map((row, index) => (
                    <tr key={index} className="border-t border-[#ece7db]">
                      {preview.headers.map((header) => (
                        <td key={header} className="px-4 py-3 text-[#5d6865]">
                          {row[header]}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
