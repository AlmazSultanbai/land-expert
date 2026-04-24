import { clamp } from "@/lib/utils";
import type { Plot, PlotFactorKey, PriorityCategory } from "@/types/plot";
import type { ScoringSettings } from "@/types/scoring";

const numericFactorMap: Record<
  Extract<PlotFactorKey, "area" | "price" | "distance" | "infrastructure" | "demand">,
  keyof Plot
> = {
  area: "areaSqm",
  price: "pricePerSqm",
  distance: "distanceToCenterKm",
  infrastructure: "infrastructureScore",
  demand: "demandScore",
};

function normalize(value: number, min: number, max: number) {
  if (Number.isNaN(value)) return 0;
  if (max === min) return 1;
  return (value - min) / (max - min);
}

function getCommunicationsScore(plot: Plot) {
  const available = [plot.hasWater, plot.hasElectricity, plot.hasGas].filter(Boolean).length;
  return available / 3;
}

function getPenalty(plot: Plot, settings: ScoringSettings) {
  let penalty = 0;

  if (!plot.buildingPermit && settings.toggles.permit) {
    penalty += settings.penalties.noPermit;
  }

  if (settings.toggles.communications) {
    const missing = [plot.hasWater, plot.hasElectricity, plot.hasGas].filter((item) => !item).length;
    penalty += missing * settings.penalties.perMissingCommunication;
  }

  return penalty;
}

function getCategory(score: number, settings: ScoringSettings): PriorityCategory {
  if (score >= settings.thresholds.top) return "TOP";
  if (score >= settings.thresholds.medium) return "MEDIUM";
  return "LOW";
}

export function scorePlots(plots: Plot[], settings: ScoringSettings) {
  const numericRanges = Object.entries(numericFactorMap).reduce(
    (acc, [key, field]) => {
      const values = plots.map((plot) => Number(plot[field] ?? 0));
      acc[key as keyof typeof numericFactorMap] = {
        min: Math.min(...values),
        max: Math.max(...values),
      };
      return acc;
    },
    {} as Record<keyof typeof numericFactorMap, { min: number; max: number }>,
  );

  const activeWeightSum = Object.entries(settings.weights).reduce((sum, [key, weight]) => {
    return settings.toggles[key as PlotFactorKey] ? sum + weight : sum;
  }, 0);

  return plots.map((plot) => {
    const normalized = {
      area: normalize(plot.areaSqm, numericRanges.area.min, numericRanges.area.max),
      price: 1 - normalize(plot.pricePerSqm, numericRanges.price.min, numericRanges.price.max),
      distance:
        1 - normalize(plot.distanceToCenterKm, numericRanges.distance.min, numericRanges.distance.max),
      infrastructure: normalize(
        plot.infrastructureScore,
        numericRanges.infrastructure.min,
        numericRanges.infrastructure.max,
      ),
      demand: normalize(plot.demandScore, numericRanges.demand.min, numericRanges.demand.max),
      communications: getCommunicationsScore(plot),
      permit: plot.buildingPermit ? 1 : 0,
    } satisfies Record<PlotFactorKey, number>;

    const weightedScore = (Object.entries(normalized) as Array<[PlotFactorKey, number]>).reduce(
      (sum, [key, value]) => {
        if (!settings.toggles[key]) return sum;
        return sum + value * (settings.weights[key] / Math.max(activeWeightSum, 1));
      },
      0,
    );

    const penalty = getPenalty(plot, settings);
    const finalScore = clamp(weightedScore * 100 - penalty, 0, 100);
    const contributionBreakdown = (Object.entries(normalized) as Array<[PlotFactorKey, number]>).reduce(
      (acc, [key, value]) => {
        acc[key] = Number((value * settings.weights[key]).toFixed(2));
        return acc;
      },
      {} as Record<PlotFactorKey, number>,
    );

    const positiveDrivers = Object.entries(contributionBreakdown)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3)
      .map(([key]) => key);

    const explanation = [
      positiveDrivers.includes("area") ? "Большая площадь усиливает потенциал застройки." : null,
      positiveDrivers.includes("price") ? "Цена за м² ниже относительно выборки, участок выгоднее аналогов." : null,
      positiveDrivers.includes("distance")
        ? "Близость к центру поддерживает ликвидность и скорость запуска."
        : null,
      positiveDrivers.includes("infrastructure")
        ? "Сильная инфраструктура повышает готовность проекта к старту."
        : null,
      positiveDrivers.includes("demand") ? "Спрос в районе повышает коммерческую привлекательность." : null,
      positiveDrivers.includes("communications")
        ? "Наличие коммуникаций снижает стартовые риски и CAPEX."
        : null,
      !plot.buildingPermit ? "Нет разрешения на строительство, поэтому применён сильный штраф." : null,
      getCommunicationsScore(plot) < 1
        ? "Часть коммуникаций отсутствует, поэтому итоговый приоритет снижен."
        : null,
    ].filter(Boolean) as string[];

    return {
      ...plot,
      priorityScore: Number(finalScore.toFixed(1)),
      priorityCategory: getCategory(finalScore, settings),
      scoreExplanation: explanation,
      scoreBreakdown: contributionBreakdown,
    };
  });
}
