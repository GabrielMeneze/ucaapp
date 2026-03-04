"use client";

import { QRCodeSVG } from "qrcode.react";
import Image from "next/image";

type StudentCardFrontProps = {
  name: string;
  course: string;
  enrollment: string;
  validity: string;
  photoUrl?: string;
  showDemoNotice?: boolean;
};

export function StudentCardFront({
  name,
  course,
  enrollment,
  validity,
  photoUrl,
  showDemoNotice = false,
}: StudentCardFrontProps) {
  const qrValue = enrollment || "STU";
  const photoSrc = photoUrl || "https://picsum.photos/200/200";

  return (
    <div
      className="relative flex h-full w-full flex-col overflow-hidden rounded-xl bg-gradient-to-br from-white to-slate-50 p-3 shadow-[0_10px_25px_rgba(0,0,0,0.15)]"
    >
      {/* Conteúdo principal (espaço para barra ALUNO à direita) */}
      <div className="flex min-h-0 flex-1 flex-col pr-14">
        {/* Header institucional */}
        <div className="flex items-center gap-3 border-b border-slate-100 pb-2">
          <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-lg border border-slate-200 bg-slate-100 shadow-sm">
            <Image
              src={photoSrc}
              alt="Foto do aluno"
              fill
              className="object-cover"
              sizes="80px"
              unoptimized={photoSrc.startsWith("https://picsum")}
            />
          </div>
          <div className="flex flex-1 flex-col items-center justify-center mr-4">
            <span className="text-xl font-bold tracking-wide text-blue-700">
              UCA
            </span>
            <span className="text-xs tracking-[0.2em] text-gray-500 uppercase">
              UNIVERSIDADE
            </span>
          </div>
        </div>

        {/* Dados do aluno – centro visual do card */}
        <div className="flex flex-1 flex-col items-center justify-center text-center py-2">
          <h2 className="text-lg font-semibold text-slate-800 max-w-[260px] leading-tight">
            {name}
          </h2>
          <p className="mt-0.5 text-sm text-slate-600">
            {course}
          </p>
          <p className="mt-1.5 text-xs text-slate-500">
            RGM {enrollment}
          </p>
          <p className="text-xs text-slate-500">
            Válido até {validity}
          </p>
        </div>

        {/* QR Code – parte inferior */}
        <div className="border-t border-slate-100 pt-2 flex justify-center">
          <div className="flex flex-col items-center gap-1.5 rounded-md bg-white px-2.5 py-1.5 shadow-sm">
            <QRCodeSVG
              value={qrValue}
              size={72}
              level="M"
              includeMargin={false}
            />
            <span className="text-[9px] text-slate-400">
              Verificação digital
            </span>
          </div>
        </div>
      </div>

      {/* Barra lateral ALUNO */}
      <div
        className="absolute right-0 top-0 flex h-full w-14 items-center justify-center rounded-r-xl bg-gradient-to-b from-blue-600 via-indigo-600 to-indigo-700"
        aria-hidden
      >
        <span
          className="text-white font-semibold tracking-[0.25em] text-sm"
          style={{ transform: "rotate(-90deg)" }}
        >
          ALUNO
        </span>
      </div>

      {showDemoNotice && (
        <p className="absolute bottom-2 left-2 text-[8px] text-slate-400">
          Template demonstrativo.
        </p>
      )}
    </div>
  );
}
