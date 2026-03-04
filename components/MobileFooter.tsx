"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookOpen,
  Files,
  GraduationCap,
  Home,
} from "lucide-react";

const footerItems = [
  { href: "/dashboard", label: "Dashboard", icon: Home },
  { href: "/dashboard/student-card", label: "Carterinha", icon: GraduationCap },
  { href: "/dashboard/subjects", label: "Disciplinas", icon: BookOpen },
  { href: "/dashboard/documents", label: "Documento", icon: Files },
];

export function MobileFooter() {
  const pathname = usePathname();

  return (
    <footer
      className="fixed inset-x-0 bottom-0 z-50 flex items-center justify-around border-t border-slate-200 bg-white shadow-[0_-1px_6px_rgba(0,0,0,0.06)] md:hidden"
      style={{
        minHeight: "72px",
        paddingBottom: "max(0.5rem, env(safe-area-inset-bottom))",
        paddingTop: "0.75rem",
      }}
    >
      {footerItems.map((item) => {
        const Icon = item.icon;
        const isActive =
          pathname === item.href ||
          (item.href !== "/dashboard" &&
            pathname?.startsWith(item.href) &&
            item.href !== "#");

        return (
          <Link
            key={item.href}
            href={item.href}
            className={`flex flex-col items-center gap-1 px-2 py-1.5 text-xs font-medium transition ${
              isActive ? "text-blue-600" : "text-slate-500"
            }`}
          >
            <Icon className="h-6 w-6" />
            <span>{item.label}</span>
          </Link>
        );
      })}
    </footer>
  );
}
