"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { defaultScoringSettings, seedPlots } from "@/lib/mock-data";
import { scorePlots } from "@/lib/scoring";
import type { Plot } from "@/types/plot";
import type { ScoringSettings } from "@/types/scoring";

type AppStateContextValue = {
  plots: Plot[];
  settings: ScoringSettings;
  upsertPlot: (plot: Plot) => void;
  importPlots: (plots: Plot[]) => void;
  updateSettings: (settings: ScoringSettings) => void;
};

const plotsStorageKey = "land-expert-plots";
const settingsStorageKey = "land-expert-settings";

const AppStateContext = createContext<AppStateContextValue | null>(null);

export function AppStateProvider({ children }: { children: React.ReactNode }) {
  const [settings, setSettings] = useState<ScoringSettings>(defaultScoringSettings);
  const [basePlots, setBasePlots] = useState<Plot[]>(seedPlots);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const savedPlots = window.localStorage.getItem(plotsStorageKey);
      const savedSettings = window.localStorage.getItem(settingsStorageKey);

      if (savedPlots) {
        setBasePlots(JSON.parse(savedPlots));
      }

      if (savedSettings) {
        setSettings(JSON.parse(savedSettings));
      }
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    window.localStorage.setItem(plotsStorageKey, JSON.stringify(basePlots));
  }, [basePlots, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    window.localStorage.setItem(settingsStorageKey, JSON.stringify(settings));
  }, [settings, hydrated]);

  const plots = useMemo(() => scorePlots(basePlots, settings), [basePlots, settings]);

  const value = useMemo<AppStateContextValue>(
    () => ({
      plots,
      settings,
      upsertPlot: (plot) => {
        setBasePlots((current) => {
          const exists = current.some((item) => item.id === plot.id);
          if (!exists) return [plot, ...current];
          return current.map((item) => (item.id === plot.id ? plot : item));
        });
      },
      importPlots: (incoming) => {
        setBasePlots((current) => {
          const existingIds = new Set(current.map((item) => item.id));
          const fresh = incoming.filter((item) => !existingIds.has(item.id));
          return [...fresh, ...current];
        });
      },
      updateSettings: setSettings,
    }),
    [plots, settings],
  );

  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>;
}

export function useLandExpertState() {
  const context = useContext(AppStateContext);

  if (!context) {
    throw new Error("useLandExpertState must be used inside AppStateProvider");
  }

  return context;
}
