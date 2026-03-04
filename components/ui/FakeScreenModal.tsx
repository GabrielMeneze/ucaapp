"use client";

import { useEffect } from "react";
import { X, BookOpen, FileText, Video } from "lucide-react";

type Subject = {
  id: number;
  name: string;
  professor: string;
  schedule: string;
  progress: number;
};

type ModalType = "conteudo" | "notas" | "sala";

type FakeScreenModalProps = {
  isOpen: boolean;
  onClose: () => void;
  type: ModalType;
  subject: Subject;
};

const mockConteudo = [
  { id: 1, title: "Introdução a Algoritmos", done: true },
  { id: 2, title: "Estruturas Lineares (Listas, Pilhas, Filas)", done: true },
  { id: 3, title: "Árvores e Grafos", done: true },
  { id: 4, title: "Ordenação e Busca", done: false },
  { id: 5, title: "Complexidade de Algoritmos", done: false },
];

const mockNotas = [
  { id: 1, avaliacao: "Prova 1", nota: "8,5", data: "15/03/2026" },
  { id: 2, avaliacao: "Trabalho Prático", nota: "9,0", data: "22/03/2026" },
  { id: 3, avaliacao: "Prova 2", nota: "—", data: "12/04/2026" },
];

export function FakeScreenModal({
  isOpen,
  onClose,
  type,
  subject,
}: FakeScreenModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const titles: Record<ModalType, string> = {
    conteudo: "Conteúdo da disciplina",
    notas: "Notas e avaliações",
    sala: "Sala Virtual",
  };

  const icons: Record<ModalType, React.ReactNode> = {
    conteudo: <BookOpen className="h-5 w-5" />,
    notas: <FileText className="h-5 w-5" />,
    sala: <Video className="h-5 w-5" />,
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="fake-screen-title"
    >
      <div
        className="relative max-h-[90vh] w-full max-w-2xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-5 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
              {icons[type]}
            </div>
            <div>
              <h2
                id="fake-screen-title"
                className="text-lg font-semibold text-slate-900"
              >
                {titles[type]} — {subject.name}
              </h2>
              <p className="text-xs text-slate-500">
                {subject.professor} • {subject.schedule}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-200 hover:text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
            aria-label="Fechar"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-5">
          {type === "conteudo" && (
            <ul className="space-y-2">
              {mockConteudo.map((item) => (
                <li
                  key={item.id}
                  className="flex items-center gap-3 rounded-lg border border-slate-100 bg-slate-50/50 px-4 py-3"
                >
                  <span
                    className={`h-2 w-2 shrink-0 rounded-full ${
                      item.done ? "bg-emerald-500" : "bg-slate-300"
                    }`}
                  />
                  <span
                    className={
                      item.done ? "text-slate-700" : "text-slate-500"
                    }
                  >
                    {item.title}
                  </span>
                  {item.done && (
                    <span className="ml-auto text-xs text-emerald-600">
                      Concluído
                    </span>
                  )}
                </li>
              ))}
            </ul>
          )}

          {type === "notas" && (
            <div className="overflow-hidden rounded-xl border border-slate-200">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50">
                    <th className="px-4 py-3 text-left font-medium text-slate-700">
                      Avaliação
                    </th>
                    <th className="px-4 py-3 text-left font-medium text-slate-700">
                      Nota
                    </th>
                    <th className="px-4 py-3 text-left font-medium text-slate-700">
                      Data
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {mockNotas.map((row) => (
                    <tr
                      key={row.id}
                      className="border-b border-slate-100 last:border-0"
                    >
                      <td className="px-4 py-3 text-slate-800">{row.avaliacao}</td>
                      <td className="px-4 py-3 font-medium text-slate-800">
                        {row.nota}
                      </td>
                      <td className="px-4 py-3 text-slate-600">{row.data}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {type === "sala" && (
            <div className="space-y-4">
              <div className="rounded-xl border-2 border-dashed border-slate-200 bg-slate-50 p-8 text-center">
                <Video className="mx-auto h-12 w-12 text-slate-400" />
                <p className="mt-2 font-medium text-slate-700">
                  Sala Virtual (mock)
                </p>
                <p className="mt-1 text-sm text-slate-500">
                  Link da videoconferência seria exibido aqui. Ambiente de
                  demonstração.
                </p>
                <p className="mt-3 text-xs text-slate-400">
                  Próxima aula: {subject.schedule}
                </p>
              </div>
            </div>
          )}
        </div>

        <div className="border-t border-slate-200 bg-slate-50 px-5 py-3 text-center text-xs text-slate-500">
          Tela de demonstração com dados mock
        </div>
      </div>
    </div>
  );
}
