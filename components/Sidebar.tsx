"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookOpen,
  CalendarDays,
  CreditCard,
  Files,
  GraduationCap,
  Home,
  Settings,
} from "lucide-react";

type NavItem = {
  href: string;
  label: string;
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
};

const navItems: NavItem[] = [
  { href: "/dashboard", label: "Dashboard", icon: Home },
  { href: "/dashboard/student-card", label: "Carteirinha Estudantil", icon: GraduationCap },
  { href: "/dashboard/subjects", label: "Disciplinas", icon: BookOpen },
  { href: "/dashboard/calendar", label: "Calendário Acadêmico", icon: CalendarDays },
  { href: "/dashboard/financial", label: "Financeiro", icon: CreditCard },
  { href: "/dashboard/documents", label: "Documentos", icon: Files },
  { href: "/dashboard/profile", label: "Configurações", icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();

  const content = (
    <nav className="flex flex-1 flex-col gap-1 py-4">
      {navItems.map((item) => {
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
            className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition ${
              isActive
                ? "bg-blue-50 text-blue-700"
                : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
            }`}
          >
            <Icon className="h-4 w-4" />
            <span>{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );

  return (
    <aside className="relative hidden h-[calc(100vh-4rem)] w-64 flex-col border-r border-slate-200 bg-white/80 px-3 pt-4 shadow-sm backdrop-blur-sm md:flex">
      {content}
    </aside>
  );
}

