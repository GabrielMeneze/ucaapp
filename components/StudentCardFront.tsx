"use client";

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
  const photoSrc = photoUrl || "https://picsum.photos/200/200";

  return (
    <div
      className="relative flex h-full w-full flex-col overflow-hidden rounded-xl bg-gradient-to-br from-white to-slate-50 p-4 shadow-[0_10px_25px_rgba(0,0,0,0.15)]"
    >
      {/* Textura de fundo – pontinhos em CSS (funciona em todo navegador) */}
      <div
        className="pointer-events-none absolute inset-0 rounded-xl opacity-30"
        style={{
          backgroundImage: `radial-gradient(circle at 50% 50%, rgba(80, 80, 80, 0.25) 0.5px, transparent 0.5px)`,
          backgroundSize: "5px 5px",
        }}
        aria-hidden
      />
      {/* Conteúdo principal (espaço para barra ALUNO à direita) */}
      <div className="relative z-10 flex min-h-0 flex-1 flex-col pr-16">
        {/* Header institucional */}
        <div className="flex items-center gap-3 border-b border-slate-100 pb-2">
          <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-lg border-2 border-slate-500 bg-slate-100 shadow-sm">
            <Image
              src={photoSrc}
              alt="Foto do aluno"
              fill
              className="object-cover"
              sizes="96px"
              unoptimized={photoSrc.startsWith("https://picsum")}
            />
          </div>
          <div className="flex flex-1 flex-col items-center justify-center mr-4">
            <span className="text-2xl font-bold tracking-wide text-blue-700">
              UCA
            </span>
            <span className="text-sm tracking-[0.2em] text-blue-700 uppercase">
              UNIVERSIDADE
            </span>
          </div>
        </div>

        {/* Dados do aluno – centro visual do card */}
        <div className="flex flex-1 flex-col items-center justify-center text-center py-2">
          <h2 className="text-xl font-semibold text-slate-800 max-w-[260px] leading-tight">
            {name}
          </h2>
          <p className="mt-0.5 text-base text-slate-600">
            {course}
          </p>
          <p className="mt-1.5 text-sm text-slate-500">
            RGM {enrollment.padStart(11, "0")}
          </p>
          <p className="text-sm text-slate-500">
            Válido até {validity}
          </p>
        </div>
      </div>

      {/* Barra lateral ALUNO */}
      <div
        className="absolute right-0 top-0 flex h-full w-16 items-center justify-center rounded-r-xl bg-gradient-to-b from-blue-600 via-indigo-600 to-indigo-700"
        aria-hidden
      >
        <span
          className="text-white font-semibold tracking-[0.25em] text-base"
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
