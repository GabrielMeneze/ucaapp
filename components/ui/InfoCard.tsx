import type { ReactNode } from "react";

type InfoCardProps = {
  title: string;
  value: string | number;
  subtitle?: string;
  icon?: ReactNode;
};

export function InfoCard({ title, value, subtitle, icon }: InfoCardProps) {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      {icon && (
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
          {icon}
        </div>
      )}
      <div className="flex flex-col">
        <span className="text-xs font-medium text-slate-500">{title}</span>
        <span className="text-lg font-semibold text-slate-900">{value}</span>
        {subtitle && (
          <span className="text-xs text-slate-500">{subtitle}</span>
        )}
      </div>
    </div>
  );
}

