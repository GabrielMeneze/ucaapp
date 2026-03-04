import type { ReactNode } from "react";
import { Header } from "@/components/Header";
import { MobileFooter } from "@/components/MobileFooter";
import { Sidebar } from "@/components/Sidebar";

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <Header />
      <div className="flex flex-1">
        <Sidebar />
        <main className="flex min-h-0 flex-1 flex-col px-1 py-3 pb-24 md:px-4 md:py-5 md:pb-8">
          <div className="mx-auto flex min-h-0 max-w-6xl flex-1 flex-col">
            {children}
          </div>
        </main>
      </div>
      <MobileFooter />
    </div>
  );
}

