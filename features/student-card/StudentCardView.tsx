"use client";

import { useState } from "react";
import { StudentCardTemplate } from "./StudentCardTemplate";

export function StudentCardView() {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div className="mx-auto flex max-w-4xl flex-col items-center gap-6 px-4 py-6 md:px-6 md:py-10">
      <div className="flex w-full max-w-[380px] flex-col gap-1 text-center md:text-left">
        <h1 className="text-2xl font-semibold text-slate-900 md:text-3xl">
          Carteirinha Estudantil
        </h1>
        <p className="text-sm text-slate-500 md:text-base">
          Sua identificação acadêmica digital. Toque no cartão para ver o verso.
          Em modo paisagem tudo fica visível.
        </p>
      </div>

      <StudentCardTemplate
        isFlipped={isFlipped}
        onFlipChange={setIsFlipped}
      />

      {/* Dots de navegação (frente / verso) */}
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

      <button
        type="button"
        disabled
        className="w-full max-w-[380px] rounded-xl bg-blue-600 py-3.5 font-semibold text-white transition-opacity disabled:cursor-not-allowed disabled:opacity-60"
      >
        Solicitar Carteirinha Física
      </button>
    </div>
  );
}
