import type { ReactNode } from "react";

type Column = {
  key: string;
  label: string;
};

type DataTableProps = {
  columns: Column[];
  rows: Record<string, ReactNode>[];
  renderActions?: (row: Record<string, ReactNode>) => ReactNode;
};

export function DataTable({ columns, rows, renderActions }: DataTableProps) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
      <table className="min-w-full border-separate border-spacing-0 text-left text-sm">
        <thead className="bg-slate-50">
          <tr>
            {columns.map((column) => (
              <th
                key={column.key}
                className="border-b border-slate-200 px-4 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-slate-500"
              >
                {column.label}
              </th>
            ))}
            {renderActions && (
              <th className="border-b border-slate-200 px-4 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">
                Ações
              </th>
            )}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr
              key={index}
              className="border-t border-slate-100 last:border-b last:border-slate-200"
            >
              {columns.map((column) => (
                <td key={column.key} className="px-4 py-3 align-middle">
                  {row[column.key]}
                </td>
              ))}
              {renderActions && (
                <td className="px-4 py-3 align-middle">
                  <div className="flex flex-wrap gap-2">
                    {renderActions(row)}
                  </div>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

