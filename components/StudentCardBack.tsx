"use client";

import { QRCodeSVG } from "qrcode.react";

type StudentCardBackProps = {
  enrollment: string;
};

export function StudentCardBack({ enrollment }: StudentCardBackProps) {
  const qrValue = enrollment || "STU";

  return (
    <div className="flex h-full w-full flex-col justify-between overflow-hidden rounded-xl bg-gradient-to-br from-slate-900 via-slate-800 to-blue-700 p-3 text-slate-50 shadow-lg">
      <div className="min-w-0 flex-1">
        <h3
          className="font-semibold leading-tight"
          style={{ fontSize: "11px" }}
        >
          Informações de Uso
        </h3>
        <p
          className="mt-1.5 leading-snug text-blue-100/90"
          style={{ fontSize: "10px" }}
        >
          Este cartão identifica o estudante dentro das dependências da
          instituição. Mantenha-o sempre atualizado e apresente quando
          solicitado.
        </p>
      </div>


      <div className="mt-2 space-y-1.5" style={{ fontSize: "10px" }}>
        <p className="leading-snug text-blue-100/90">
          • Documento pessoal e intransferível.
          <br />
          • Sujeito às normas internas da Universidade Digital.
        </p>
        <div className="leading-snug text-blue-100/90">
          <span className="font-semibold">Contato</span>
          <span className="ml-1">secretaria@universidade.edu</span>
        </div>
      </div>

      <div className="mt-2 flex items-center justify-between gap-2">
        <div className="flex shrink-0 items-center justify-center rounded bg-white p-1">
          <QRCodeSVG
            value={qrValue}
            size={40}
            level="M"
            includeMargin={false}
            className="h-10 w-10"
          />
        </div>
        <p
          className="min-w-0 flex-1 text-blue-100/80"
          style={{ fontSize: "9px" }}
        >
          Em caso de perda, devolva à Universidade Digital.
        </p>
      </div>
    </div>
  );
}
