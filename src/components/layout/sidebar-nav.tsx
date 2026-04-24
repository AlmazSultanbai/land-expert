"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BarChart3, FileUp, LayoutDashboard, Map, Settings2 } from "lucide-react";
import { cn } from "@/lib/utils";

const navigation = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/plots", label: "Plots", icon: Map },
  { href: "/import", label: "Import", icon: FileUp },
  { href: "/settings", label: "Settings", icon: Settings2 },
];

export function SidebarNav() {
  const pathname = usePathname();

  return (
    <aside className="flex w-full max-w-72 flex-col justify-between border-r border-white/70 bg-[#0f1c1d] px-5 py-6 text-white lg:min-h-screen">
      <div className="space-y-8">
        <div className="space-y-3">
          <div className="inline-flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
            <div className="rounded-xl bg-[#d5f36b] p-2 text-[#102221]">
              <BarChart3 className="size-5" />
            </div>
            <div>
              <p className="text-sm text-white/60">Land Expert</p>
              <p className="font-semibold tracking-tight">Priority Intelligence</p>
            </div>
          </div>
          <p className="text-sm leading-6 text-white/60">
            Аналитическая CRM для девелоперов: скоринг участков, импорт данных и настройка факторов.
          </p>
        </div>

        <nav className="space-y-2">
          {navigation.map(({ href, label, icon: Icon }) => {
            const active = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                className={cn(
                  "flex items-center gap-3 rounded-2xl px-4 py-3 text-sm transition",
                  active ? "bg-[#d5f36b] text-[#102221]" : "text-white/72 hover:bg-white/6 hover:text-white",
                )}
              >
                <Icon className="size-4" />
                {label}
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
        <p className="text-xs uppercase tracking-[0.24em] text-white/40">Deploy target</p>
        <p className="mt-2 text-sm font-medium">land.confi.club</p>
        <p className="mt-2 text-sm leading-6 text-white/55">
          Прод-конфиг подготовим под Vercel или другой Node-compatible хостинг.
        </p>
      </div>
    </aside>
  );
}
