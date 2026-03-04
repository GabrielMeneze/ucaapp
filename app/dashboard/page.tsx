import { CardModule } from "@/components/CardModule";
import { InfoCard } from "@/components/ui/InfoCard";
import { documents, financial, student, subjects } from "@/mock/mockData";
import {
  CalendarDays,
  CreditCard,
  FileText,
  GraduationCap,
  LayoutDashboard,
} from "lucide-react";

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2">
        <h1 className="text-2xl font-semibold text-slate-900 md:text-3xl">
          Bem-vindo, {student.name.split(" ")[0]}
        </h1>
        <p className="max-w-2xl text-sm text-slate-500 md:text-base">
          Acompanhe suas principais informações acadêmicas em um painel moderno,
          organizado e seguro.
        </p>
      </div>

      <section className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <InfoCard
          title="Disciplinas ativas"
          value={subjects.length}
          subtitle="Neste semestre"
          icon={<LayoutDashboard className="h-5 w-5" />}
        />
        <InfoCard
          title="Próxima aula"
          value="Hoje 19:00"
          subtitle={subjects[0]?.name ?? "Ver cronograma completo"}
          icon={<CalendarDays className="h-5 w-5" />}
        />
        <InfoCard
          title="Pendências financeiras"
          value={financial.filter((item) => item.status === "Pendente").length}
          subtitle="Mensalidades em aberto"
          icon={<CreditCard className="h-5 w-5" />}
        />
        <InfoCard
          title="Documentos disponíveis"
          value={documents.length}
          subtitle="Emitidos pelo portal"
          icon={<FileText className="h-5 w-5" />}
        />
      </section>

      <section className="grid gap-4 md:grid-cols-2">
        <CardModule
          href="/dashboard/student-card"
          title="Carteirinha Estudantil"
          description="Visualize sua identificação acadêmica digital e seus dados institucionais."
          icon={<GraduationCap className="h-5 w-5" />}
        />
        <CardModule
          href="/dashboard/subjects"
          title="Disciplinas"
          description="Acesse a lista de disciplinas, horários e materiais disponibilizados."
          icon={<LayoutDashboard className="h-5 w-5" />}
        />
        <CardModule
          href="/dashboard/financial"
          title="Financeiro"
          description="Consulte boletos, histórico de pagamentos e situação financeira."
          icon={<CreditCard className="h-5 w-5" />}
        />
        <CardModule
          href="/dashboard/documents"
          title="Documentos"
          description="Baixe declarações, comprovantes de matrícula e outros documentos."
          icon={<FileText className="h-5 w-5" />}
        />
      </section>
    </div>
  );
}

