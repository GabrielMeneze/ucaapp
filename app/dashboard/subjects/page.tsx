"use client";

import { useState } from "react";
import { subjects } from "@/mock/mockData";
import { OutlineButton, PrimaryButton } from "@/components/ui/Buttons";
import { FakeScreenModal } from "@/components/ui/FakeScreenModal";
import { ModuleCard } from "@/components/ui/ModuleCard";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { GraduationCap } from "lucide-react";

type ModalState = {
  type: "conteudo" | "notas" | "sala";
  subject: (typeof subjects)[number];
} | null;

export default function SubjectsPage() {
  const [modal, setModal] = useState<ModalState>(null);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2">
        <h1 className="text-2xl font-semibold text-slate-900 md:text-3xl">
          Disciplinas
        </h1>
        <p className="max-w-2xl text-sm text-slate-500 md:text-base">
          Acompanhe suas disciplinas em andamento, horários e progresso em cada
          conteúdo.
        </p>
      </div>

      <div className="space-y-4">
        {subjects.map((subject) => (
          <ModuleCard
            key={subject.id}
            title={subject.name}
            description={`Professor: ${subject.professor} • Horário: ${subject.schedule}`}
            icon={<GraduationCap className="h-5 w-5" />}
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span>Progresso da disciplina</span>
                <span className="font-medium text-slate-700">
                  {subject.progress}%
                </span>
              </div>
              <ProgressBar value={subject.progress} />

              <div className="flex flex-wrap gap-2 pt-1">
                <PrimaryButton onClick={() => setModal({ type: "conteudo", subject })}>
                  Ver Conteúdo
                </PrimaryButton>
                <OutlineButton onClick={() => setModal({ type: "notas", subject })}>
                  Ver Notas
                </OutlineButton>
                <OutlineButton onClick={() => setModal({ type: "sala", subject })}>
                  Abrir Sala Virtual
                </OutlineButton>
              </div>
            </div>
          </ModuleCard>
        ))}
      </div>

      {modal && (
        <FakeScreenModal
          isOpen={!!modal}
          onClose={() => setModal(null)}
          type={modal.type}
          subject={modal.subject}
        />
      )}
    </div>
  );
}

