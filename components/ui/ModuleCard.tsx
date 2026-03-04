import type { ReactNode } from "react";

type ModuleCardProps = {
  title: string;
  description?: string;
  icon?: ReactNode;
  children?: ReactNode;
};

export function ModuleCard({
  title,
  description,
  icon,
  children,
}: ModuleCardProps) {
  return (
    <div className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="flex items-start gap-3">
        {icon && (
          <div className="mt-0.5 flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
            {icon}
          </div>
        )}
        <div className="flex flex-col">
          <h2 className="text-sm font-semibold text-slate-900 md:text-base">
            {title}
          </h2>
          {description && (
            <p className="mt-1 text-xs text-slate-500 md:text-sm">
              {description}
            </p>
          )}
        </div>
      </div>
      {children}
    </div>
  );
}

