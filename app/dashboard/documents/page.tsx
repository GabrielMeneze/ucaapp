"use client";

import { documents } from "@/mock/mockData";
import { ModuleCard } from "@/components/ui/ModuleCard";
import { OutlineButton } from "@/components/ui/Buttons";
import { FileText } from "lucide-react";
import { generateEnrollmentCertificatePdf } from "@/lib/pdf/enrollmentCertificate";

async function handleDownloadDeclaration() {
  const pdfBytes = await generateEnrollmentCertificatePdf();
  const blob = new Blob([pdfBytes as BlobPart], { type: "application/pdf" });
  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = url;
  link.download = "comprovante-matricula.pdf";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export default function DocumentsPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2">
        <h1 className="text-2xl font-semibold text-slate-900 md:text-3xl">
          Documentos
        </h1>
        <p className="max-w-2xl text-sm text-slate-500 md:text-base">
          Acesse declarações, históricos e outros documentos acadêmicos gerados
          pelo portal.
        </p>
      </div>

      <div className="space-y-4">
        <h2 className="text-lg font-semibold text-slate-800">
          Documentos solicitados
        </h2>
        {documents.map((doc) => (
          <ModuleCard
            key={doc.id}
            title={doc.name}
            description={`Gerado em: ${doc.createdAt} • Tipo: ${doc.type}`}
            icon={<FileText className="h-5 w-5" />}
          >
            <div className="flex flex-wrap gap-2 pt-1">
              <OutlineButton
                onClick={async () => {
                  if (doc.name === "Declaração de Matrícula") {
                    await handleDownloadDeclaration();
                  } else {
                    // eslint-disable-next-line no-console
                    console.log("Baixar documento:", doc.name);
                  }
                }}
              >
                Baixar
              </OutlineButton>
            </div>
          </ModuleCard>
        ))}
      </div>
    </div>
  );
}

