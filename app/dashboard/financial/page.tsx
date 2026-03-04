"use client";

import { financial } from "@/mock/mockData";
import { DataTable } from "@/components/ui/DataTable";
import { OutlineButton, PrimaryButton } from "@/components/ui/Buttons";

export default function FinancialPage() {
  const columns = [
    { key: "description", label: "Mensalidade" },
    { key: "status", label: "Status" },
    { key: "value", label: "Valor" },
  ];

  const rows = financial.map((item) => ({
    description: item.description,
    status: (
      <span
        className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${
          item.status === "Pago"
            ? "bg-emerald-50 text-emerald-700"
            : "bg-amber-50 text-amber-700"
        }`}
      >
        {item.status}
      </span>
    ),
    value: item.value,
    id: item.id,
  }));

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2">
        <h1 className="text-xl font-semibold text-slate-900 md:text-3xl">
          Financeiro
        </h1>
        <p className="max-w-2xl text-sm text-slate-500 md:text-base">
          Consulte o histórico de mensalidades, situação de pagamento e gere
          comprovantes sempre que precisar.
        </p>
      </div>

      {/* Mobile: cards */}
      <div className="space-y-3 md:hidden">
        {financial.map((item) => (
          <div
            key={item.id}
            className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
          >
            <div className="flex flex-col gap-2 border-b border-slate-100 pb-3">
              <p className="font-medium text-slate-900">{item.description}</p>
              <div className="flex items-center justify-between text-sm">
                <span
                  className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${
                    item.status === "Pago"
                      ? "bg-emerald-50 text-emerald-700"
                      : "bg-amber-50 text-amber-700"
                  }`}
                >
                  {item.status}
                </span>
                <span className="font-medium text-slate-700">{item.value}</span>
              </div>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              <PrimaryButton
                onClick={() =>
                  // eslint-disable-next-line no-console
                  console.log("Pagar boleto:", item.description)
                }
              >
                Pagar boleto
              </PrimaryButton>
              <OutlineButton
                onClick={() =>
                  // eslint-disable-next-line no-console
                  console.log("Ver recibo:", item.description)
                }
              >
                Ver recibo
              </OutlineButton>
              <OutlineButton
                onClick={() =>
                  // eslint-disable-next-line no-console
                  console.log("Baixar comprovante:", item.description)
                }
              >
                Baixar comprovante
              </OutlineButton>
            </div>
          </div>
        ))}
      </div>

      {/* Desktop: table */}
      <div className="hidden md:block">
        <DataTable
          columns={columns}
          rows={rows}
          renderActions={(row) => {
            const id = row.id as number;
            const item = financial.find((entry) => entry.id === id);

            if (!item) return null;

            return (
              <>
                <PrimaryButton
                  onClick={() =>
                    // eslint-disable-next-line no-console
                    console.log("Pagar boleto:", item.description)
                  }
                >
                  Pagar boleto
                </PrimaryButton>
                <OutlineButton
                  onClick={() =>
                    // eslint-disable-next-line no-console
                    console.log("Ver recibo:", item.description)
                  }
                >
                  Ver recibo
                </OutlineButton>
                <OutlineButton
                  onClick={() =>
                    // eslint-disable-next-line no-console
                    console.log("Baixar comprovante:", item.description)
                  }
                >
                  Baixar comprovante
                </OutlineButton>
              </>
            );
          }}
        />
      </div>
    </div>
  );
}

