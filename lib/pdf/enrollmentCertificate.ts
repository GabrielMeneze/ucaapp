import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import { student } from "@/mock/mockData";

// Margens: 80px lateral, 60px topo (≈ 60pt e 45pt)
const MARGIN_TOP = 45;
const MARGIN_LR = 60;
const PAGE_WIDTH = 595;
const PAGE_HEIGHT = 842;
const CONTENT_WIDTH = PAGE_WIDTH - MARGIN_LR * 2;

// max-width 720px ≈ 540pt; limitar à área útil
const BODY_MAX_WIDTH = Math.min(540, CONTENT_WIDTH);

// Cores: azul institucional (substitui laranja), cinza, preto
const BLUE = rgb(0.18, 0.3, 0.49); // #2f4c7c
const GRAY = rgb(0.4, 0.4, 0.42);
const BLACK = rgb(0.1, 0.1, 0.12);
const GRAY_444 = rgb(0.27, 0.27, 0.27); // #444
const LIGHT_GRAY = rgb(0.92, 0.92, 0.94);

/** Imagem da assinatura no comprovante (public/eb512dee-...png) */
const SIGNATURE_IMAGE_PATH = "/eb512dee-148f-4e83-be3f-a3ba9fc28323_b64ba059-bcef-47fd-9823-99b6716ba7eb.png";

const MOCK_ISSUE = {
  issueDate: "02/03/2026",
  issueTime: "14:32",
  city: "São Paulo",
  entryTerm: "E2026/1",
  termLabel: "1º Semestre de 2026",
  courseDuration: "8 (OITO)",
  modality: "EAD - Educação a Distância",
  authResolution: "Resolução CONSUN da UCA, de 01/10/2022",
  authCode: "6bba40ea-c728-470b-9763-41e19420844c",
  verifyUrl: "https://portal.universidade.edu/validar",
};

function formatLongDate(ddMmYyyy: string): string {
  const [d, m, y] = ddMmYyyy.split("/");
  const months = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];
  return `${d} de ${months[Number(m) - 1] ?? ""} de ${y}`;
}

/** Quebra texto em linhas e desenha com alinhamento justificado (última linha do parágrafo alinhada à esquerda). */
function drawJustifiedParagraph(
  page: ReturnType<PDFDocument["getPages"]>[0],
  text: string,
  opts: { x: number; y: number; maxWidth: number; fontSize: number; lineHeight: number; font: Awaited<ReturnType<PDFDocument["embedFont"]>>; bold: Awaited<ReturnType<PDFDocument["embedFont"]>>; useBold?: boolean }
) {
  const { x, y, maxWidth, fontSize, lineHeight, font, bold, useBold = false } = opts;
  const f = useBold ? bold : font;
  const words = text.split(" ").filter(Boolean);
  if (words.length === 0) return opts.y;

  const lines: string[][] = [];
  let current: string[] = [];

  for (const word of words) {
    const test = current.length ? [...current, word] : [word];
    const testLine = test.join(" ");
    if (f.widthOfTextAtSize(testLine, fontSize) > maxWidth && current.length > 0) {
      lines.push(current);
      current = [word];
    } else {
      current = test;
    }
  }
  if (current.length) lines.push(current);

  let currentY = opts.y;
  for (let i = 0; i < lines.length; i++) {
    const lineWords = lines[i];
    const isLastLine = i === lines.length - 1;
    const lineText = lineWords.join(" ");
    const lineWidth = f.widthOfTextAtSize(lineText, fontSize);

    if (isLastLine || lineWidth >= maxWidth - 2) {
      page.drawText(lineText, { x, y: currentY, size: fontSize, font: f, color: BLACK });
    } else {
      const numGaps = lineWords.length - 1;
      const extraSpace = numGaps > 0 ? (maxWidth - lineWidth) / numGaps : 0;
      let posX = x;
      for (let j = 0; j < lineWords.length; j++) {
        page.drawText(lineWords[j]!, { x: posX, y: currentY, size: fontSize, font: f, color: BLACK });
        const wordW = f.widthOfTextAtSize(lineWords[j]!, fontSize);
        posX += wordW + (j < lineWords.length - 1 ? f.widthOfTextAtSize(" ", fontSize) + extraSpace : 0);
      }
    }
    currentY -= lineHeight;
  }
  return currentY;
}

export async function generateEnrollmentCertificatePdf(): Promise<Uint8Array> {
  const pdfDoc = await PDFDocument.create();
  pdfDoc.addPage([PAGE_WIDTH, PAGE_HEIGHT]);
  const page = pdfDoc.getPages()[0]!;

  const bold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
  const regular = await pdfDoc.embedFont(StandardFonts.Helvetica);

  let signatureImage: Awaited<ReturnType<PDFDocument["embedPng"]>> | null = null;
  try {
    const base = typeof window !== "undefined" ? window.location.origin : "";
    const sigResponse = await fetch(`${base}${SIGNATURE_IMAGE_PATH}`);
    if (!sigResponse.ok) throw new Error("Assinatura não encontrada");
    const sigBytes = new Uint8Array(await sigResponse.arrayBuffer());
    signatureImage = await pdfDoc.embedPng(sigBytes);
  } catch {
    // Se falhar (arquivo não existe em public/ ou rede), o PDF é gerado sem a imagem
  }

  let y = PAGE_HEIGHT - MARGIN_TOP;

  // —— 1. Cabeçalho: UCA (azul) + CENTRO UNIVERSITÁRIO ——
  const logoUCA = "UCA";
  const logoSize = 32;
  const logoWidth = bold.widthOfTextAtSize(logoUCA, logoSize);
  page.drawText(logoUCA, {
    x: (PAGE_WIDTH - logoWidth) / 2,
    y,
    size: logoSize,
    font: bold,
    color: BLUE,
  });

  y -= 22;

  const subTitle = "CENTRO UNIVERSITÁRIO";
  const subWidth = regular.widthOfTextAtSize(subTitle, 12);
  page.drawText(subTitle, {
    x: (PAGE_WIDTH - subWidth) / 2,
    y,
    size: 12,
    font: regular,
    color: GRAY,
  });

  // Espaço entre CENTRO UNIVERSITÁRIO e título (margin-bottom 22px ≈ 16pt + margin-top 18px ≈ 14pt)
  y -= 30;

  // —— 2. Título: DECLARAÇÃO DE MATRÍCULA (20px, bold, menos pesado visualmente) ——
  const titleSize = 15; // 20px ≈ 15pt
  const docTitle = "DECLARAÇÃO DE MATRÍCULA";
  const titleWidth = bold.widthOfTextAtSize(docTitle, titleSize);
  page.drawText(docTitle, {
    x: (PAGE_WIDTH - titleWidth) / 2,
    y,
    size: titleSize,
    font: bold,
    color: BLACK,
  });

  // margin-bottom 30px ≈ 22pt
  y -= 22;

  // —— 3. Corpo: 14px, line-height 1.5, justificado; espaçamento entre parágrafos 8px ——
  const bodyFontSize = 10.5; // 14px
  const bodyLineHeight = 15.75; // 1.5 * 14
  const bodyOpts = {
    x: MARGIN_LR,
    maxWidth: BODY_MAX_WIDTH,
    fontSize: bodyFontSize,
    lineHeight: bodyLineHeight,
    font: regular,
    bold,
  };

  y = drawJustifiedParagraph(page, "Declaro, para os devidos fins, que", { ...bodyOpts, y }) - 6;
  y = drawJustifiedParagraph(page, student.name.toUpperCase(), { ...bodyOpts, y, useBold: true }) - 6;
  y = drawJustifiedParagraph(page, `CPF nº ${student.cpf}`, { ...bodyOpts, y, useBold: true }) - 6;

  const p1 = `é aluno(a) regularmente matriculado(a) no ${MOCK_ISSUE.entryTerm} - ${MOCK_ISSUE.termLabel}, conforme Registro Acadêmico nº ${student.enrollment}, no ${student.semester} do Curso de ${student.course.toUpperCase()} turno ${MOCK_ISSUE.modality}, tendo o curso a duração de ${MOCK_ISSUE.courseDuration} períodos/semestres.`;
  y = drawJustifiedParagraph(page, p1, { ...bodyOpts, y }) - 6;

  y = drawJustifiedParagraph(page, "Declaro, ainda, que o curso possui o seguinte Ato Autorizativo:", { ...bodyOpts, y }) - 6;
  y = drawJustifiedParagraph(page, `Autorizado pela ${MOCK_ISSUE.authResolution}.`, { ...bodyOpts, y });

  // —— Área da assinatura: margin-top 60px (45pt); linha 200px (150pt) ——
  y -= 45;

  // —— 4 e 5. Carimbo maior (120px ≈ 60pt raio), borda 2px #2f4c7c; texto mais afastado da borda ——
  const stampRadius = 45; // 60pt ≈ 80px diameter, visual ~120px
  const stampCenterX = MARGIN_LR + stampRadius + 20;
  const stampY = y - stampRadius - 15;

  page.drawCircle({
    x: stampCenterX,
    y: stampY,
    size: stampRadius,
    borderColor: BLUE,
    borderWidth: 1.5,
  });

  const stampTop = "CENTRO UNIVERSITÁRIO";
  const stampMid = "UCA";
  const stampBot = "UCA - SP";
  const stampFontSize = 9;
  const stampMidSize = 18;
  page.drawText(stampTop, {
    x: stampCenterX - regular.widthOfTextAtSize(stampTop, stampFontSize) / 2,
    y: stampY + stampRadius * 0.35,
    size: stampFontSize,
    font: regular,
    color: BLUE,
  });
  page.drawText(stampMid, {
    x: stampCenterX - bold.widthOfTextAtSize(stampMid, stampMidSize) / 2,
    y: stampY - stampMidSize / 2 - 1,
    size: stampMidSize,
    font: bold,
    color: BLUE,
  });
  page.drawText(stampBot, {
    x: stampCenterX - regular.widthOfTextAtSize(stampBot, stampFontSize) / 2,
    y: stampY - stampRadius * 0.6,
    size: stampFontSize,
    font: regular,
    color: BLUE,
  });

  // Data e assinatura (mais ao centro); linha 150pt
  const sigBlockOffset = 70; // desloca bloco (data + assinatura) para o centro
  const rightX = PAGE_WIDTH - MARGIN_LR - sigBlockOffset;
  const sigLineW = 150;
  const dateY = y + 12; // sobe o texto da data
  const dateStr = `${MOCK_ISSUE.city}, ${formatLongDate(MOCK_ISSUE.issueDate)}`;
  page.drawText(dateStr, {
    x: rightX - regular.widthOfTextAtSize(dateStr, 10),
    y: dateY,
    size: 10,
    font: regular,
    color: BLACK,
  });

  const sigLineY = y - 28;

  if (signatureImage) {
    const sigDrawW = 95;
    const sigDrawH = (signatureImage.height / signatureImage.width) * sigDrawW;
    const sigDrawHCapped = Math.min(sigDrawH, 38);
    page.drawImage(signatureImage, {
      x: rightX - sigDrawW,
      y: sigLineY + 2,
      width: sigDrawW,
      height: sigDrawHCapped,
    });
  }

  page.drawLine({
    start: { x: rightX - sigLineW, y: sigLineY },
    end: { x: rightX, y: sigLineY },
    thickness: 1,
    color: BLACK,
  });

  const secretaria = "Secretaria Geral";
  page.drawText(secretaria, {
    x: rightX - regular.widthOfTextAtSize(secretaria, 10),
    y: sigLineY - 14,
    size: 10,
    font: regular,
    color: BLACK,
  });

  y = stampY - stampRadius - 25;

  // —— 6. Código de autenticação: 12px, #444 ——
  const authSize = 9; // 12px ≈ 9pt
  page.drawText("Código de Autenticidade:", {
    x: MARGIN_LR,
    y,
    size: authSize,
    font: bold,
    color: GRAY_444,
  });
  y -= 12;
  page.drawText(MOCK_ISSUE.authCode, {
    x: MARGIN_LR,
    y,
    size: authSize,
    font: regular,
    color: GRAY_444,
  });
  y -= 12;
  page.drawText(`Para verificar a autenticidade deste documento acesse: ${MOCK_ISSUE.verifyUrl}`, {
    x: MARGIN_LR,
    y,
    size: authSize,
    font: regular,
    color: GRAY_444,
  });
  y -= 12;
  page.drawText(`Emitido em: ${formatLongDate(MOCK_ISSUE.issueDate)} às ${MOCK_ISSUE.issueTime} Horário de Brasília`, {
    x: MARGIN_LR,
    y,
    size: authSize,
    font: regular,
    color: GRAY_444,
  });

  // —— 7. Rodapé: faixa cinza ——
  const footerBarH = 24;
  const footerY = 0;
  page.drawRectangle({
    x: 0,
    y: footerY,
    width: PAGE_WIDTH,
    height: footerBarH,
    color: LIGHT_GRAY,
  });

  const footerLeft = "Declaração de Matrícula EAD – Portal";
  const footerRight = `Emitido por: ${student.enrollment}`;
  page.drawText(footerLeft, {
    x: MARGIN_LR,
    y: footerY + 8,
    size: 8,
    font: regular,
    color: rgb(0.3, 0.3, 0.35),
  });
  page.drawText(footerRight, {
    x: PAGE_WIDTH - MARGIN_LR - regular.widthOfTextAtSize(footerRight, 8),
    y: footerY + 8,
    size: 8,
    font: regular,
    color: rgb(0.3, 0.3, 0.35),
  });

  const pdfBytes = await pdfDoc.save();
  return pdfBytes;
}
