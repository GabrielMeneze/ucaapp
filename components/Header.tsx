"use client";

import { ChevronDown, School } from "lucide-react";
import { AvatarProfile } from "@/components/ui/AvatarProfile";
import { student } from "@/mock/mockData";

export function Header() {
  const firstName = student.name.split(" ")[0];
  const secondName = student.name.split(" ")[1] ?? "";

  return (
    <header className="flex h-16 items-center justify-between border-b border-slate-200 bg-white/80 px-4 backdrop-blur-sm md:h-20 md:px-8">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-blue-400 text-white shadow-sm">
          <School className="h-6 w-6" />
        </div>
        <div className="flex flex-col">
          <span className="text-sm font-semibold text-slate-900 md:text-base">
            Portal do Estudante
          </span>
          <span className="text-xs text-slate-500 md:text-sm">
            Universidade Digital
          </span>
        </div>
      </div>

      <div className="flex items-center gap-3 md:gap-4">
        <div className="hidden flex-col items-end text-right md:flex">
          <span className="text-sm font-medium text-slate-900">
            {firstName} {secondName}
          </span>
          <span className="text-xs text-slate-500">Aluno</span>
        </div>

        <button
          type="button"
          className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-2 py-1 text-sm shadow-sm transition hover:border-blue-400 hover:shadow md:px-3"
        >
          <AvatarProfile
            src="https://picsum.photos/200/200"
            alt={student.name}
            name={student.name}
            size={32}
          />
          <span className="hidden text-xs font-medium text-slate-900 md:inline">
            {firstName} {secondName}
          </span>
          <ChevronDown className="h-4 w-4 text-slate-500" />
        </button>
      </div>
    </header>
  );
}

