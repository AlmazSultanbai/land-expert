"use client";

import { SidebarNav } from "@/components/layout/sidebar-nav";
import { TopHeader } from "@/components/layout/top-header";

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#f5f1e8] text-[#132123] lg:grid lg:grid-cols-[280px_1fr]">
      <SidebarNav />
      <div className="min-w-0">
        <TopHeader />
        <main className="px-6 py-6">{children}</main>
      </div>
    </div>
  );
}
