import { ScoringSettingsPanel } from "@/components/settings/scoring-settings-panel";

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <section>
        <p className="text-xs uppercase tracking-[0.24em] text-[#6f776e]">Admin scoring</p>
        <h2 className="mt-2 text-3xl font-semibold tracking-tight">Настройки</h2>
        <p className="mt-3 max-w-3xl text-sm leading-6 text-[#5d6865]">
          Меняйте веса формулы, включайте или отключайте факторы и корректируйте правила категоризации.
        </p>
      </section>
      <ScoringSettingsPanel />
    </div>
  );
}
