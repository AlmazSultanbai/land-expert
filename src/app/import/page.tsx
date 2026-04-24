import { ImportWorkbench } from "@/components/import/import-workbench";

export default function ImportPage() {
  return (
    <div className="space-y-6">
      <section>
        <p className="text-xs uppercase tracking-[0.24em] text-[#6f776e]">Import center</p>
        <h2 className="mt-2 text-3xl font-semibold tracking-tight">Импорт участков</h2>
        <p className="mt-3 max-w-3xl text-sm leading-6 text-[#5d6865]">
          Загружайте Excel или CSV, настраивайте маппинг колонок и пополняйте реестр без ручного ввода.
        </p>
      </section>
      <ImportWorkbench />
    </div>
  );
}
