"use client";

import { useState } from "react";
import { StudentCardTemplate } from "./StudentCardTemplate";

export function StudentCardView() {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div className="mx-auto flex min-h-0 flex-1 max-w-4xl flex-col px-1 py-3 md:px-3 md:py-6">
      {/* Título e subtítulo no início */}
      <div className="shrink-0 flex w-full max-w-[380px] flex-col gap-1 text-center md:text-left">
        <h1 className="text-2xl font-semibold text-slate-900 md:text-3xl">
          Carteirinha Estudantil
        </h1>
        <p className="text-sm text-slate-500 md:text-base">
          Sua identificação acadêmica digital. Toque no cartão para ver o verso.
          Em modo paisagem tudo fica visível.
        </p>
      </div>

      {/* Carteirinha e dots centralizados no meio da tela */}
      <div className="flex flex-1 flex-col items-center justify-center gap-4">
        <StudentCardTemplate
          isFlipped={isFlipped}
          onFlipChange={setIsFlipped}
        />
        <div className="flex items-center justify-center gap-2">
          <button
            type="button"
            onClick={() => setIsFlipped(false)}
            aria-label="Ver frente da carteirinha"
            className={`h-2 w-2 rounded-full transition-colors ${
              !isFlipped ? "bg-blue-600" : "bg-slate-300"
            }`}
          />
          <button
            type="button"
            onClick={() => setIsFlipped(true)}
            aria-label="Ver verso da carteirinha"
            className={`h-2 w-2 rounded-full transition-colors ${
              isFlipped ? "bg-blue-600" : "bg-slate-300"
            }`}
          />
        </div>
      </div>

      {/* Botão no final da tela */}
      <div className="shrink-0 w-full max-w-[380px]">
        <button
          type="button"
          disabled
          className="w-full rounded-xl bg-blue-600 py-3.5 font-semibold text-white transition-opacity disabled:cursor-not-allowed disabled:opacity-60"
        >
          Solicitar Carteirinha Física
        </button>
      </div>
    </div>
  );
}
