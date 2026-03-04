"use client";

import { student } from "@/mock/mockData";
import { AvatarProfile } from "@/components/ui/AvatarProfile";
import { InfoCard } from "@/components/ui/InfoCard";
import Image from "next/image";

export default function ProfilePage() {
  return (
    <div className="space-y-6">
      <div className="relative h-32 w-full overflow-hidden rounded-3xl bg-gradient-to-r from-blue-700 to-blue-500 md:h-40">
        <Image
          src="https://picsum.photos/1200/300"
          alt="Banner da universidade"
          fill
          className="object-cover opacity-80"
        />
      </div>

      <div className="-mt-16 flex flex-col gap-4 md:-mt-20 md:flex-row md:items-end md:justify-between">
        <div className="flex items-center gap-4">
          <AvatarProfile
            src="https://picsum.photos/200/200"
            alt={student.name}
            name={student.name}
            size={72}
          />
          <div className="flex flex-col">
            <h1 className="text-xl font-semibold text-slate-900 md:text-2xl">
              {student.name}
            </h1>
            <p className="text-sm text-slate-500">
              {student.course} • {student.semester}
            </p>
          </div>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <InfoCard title="Matrícula" value={student.enrollment} />
        <InfoCard title="E-mail institucional" value={student.email} />
        <InfoCard title="Curso" value={student.course} />
        <InfoCard title="Semestre atual" value={student.semester} />
        <InfoCard title="Validade da carteirinha" value={student.validity} />
        <InfoCard title="ID do estudante" value={student.id} />
      </div>
    </div>
  );
}

