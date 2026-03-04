import Link from "next/link";
import type { ReactNode } from "react";

type CardModuleProps = {
  title: string;
  description: string;
  href: string;
  icon: ReactNode;
};

export function CardModule({ title, description, href, icon }: CardModuleProps) {
  return (
    <Link
      href={href}
      className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-blue-400 hover:shadow-md"
    >
      <div className="mb-4 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition group-hover:bg-blue-600 group-hover:text-white">
          {icon}
        </div>
        <h3 className="text-base font-semibold text-slate-900">{title}</h3>
      </div>
      <p className="mb-4 text-sm text-slate-500">{description}</p>
      <div className="mt-auto flex items-center justify-between text-sm font-medium text-blue-600">
        <span>Visualizar</span>
        <span className="transition group-hover:translate-x-0.5">→</span>
      </div>
    </Link>
  );
}

