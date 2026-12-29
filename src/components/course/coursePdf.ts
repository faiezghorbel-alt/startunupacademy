import type { Answers, Course } from "@/lib/course";
import { METRICS, computeFromAnswers, formatValue } from "@/lib/growthMetrics";

export async function downloadWorkbookPdf(course: Course, answers: Answers) {
  const { default: jsPDF } = await import("jspdf");
  const doc = new jsPDF({ unit: "mm", format: "a4" });
  let y = 20;
  const write = (text: string, size: number, bold = false, gap = 2) => {
    doc.setFontSize(size);
    doc.setFont("helvetica", bold ? "bold" : "normal");
    for (const line of doc.splitTextToSize(text, 170) as string[]) {
      if (y > 280) {
        doc.addPage();
        y = 20;
      }
      doc.text(line, 20, y);
      y += size * 0.45;
    }
    y += gap;
  };

  write("StarTunUp Academy", 10);
  write(`Mon carnet - ${course.title}`, 18, true, 6);
  course.steps.forEach((step, i) => {
    write(`${i + 1}. ${step.principle}`, 13, true, 3);
    step.workshop.fields.forEach((field) => {
      write(field.label, 10, true, 0);
      write(answers[field.id]?.trim() || "-", 10, false, 3);
    });
    step.metrics?.forEach((id) => {
      const { value } = computeFromAnswers(id, answers);
      // The built-in PDF font has no narrow space, used by French number formatting.
      if (value !== null) write(`${METRICS[id].name} : ${formatValue(value, METRICS[id].unit)}`.replace(/[\u202f\u00a0]/g, " "), 10);
    });
  });
  doc.save(`carnet-${course.slug}.pdf`);
}

export async function downloadCertificatePdf(course: Course, name: string, score: number, date: string) {
  const { default: jsPDF } = await import("jspdf");
  const doc = new jsPDF({ orientation: "landscape", unit: "mm", format: "a5" });
  const center = (text: string, y: number, size: number, bold = false) => {
    doc.setFontSize(size);
    doc.setFont("helvetica", bold ? "bold" : "normal");
    doc.text(text, 105, y, { align: "center" });
  };

  doc.setFillColor(27, 42, 74);
  doc.rect(0, 0, 210, 148, "F");
  doc.setDrawColor(238, 104, 61);
  doc.setLineWidth(1.2);
  doc.roundedRect(8, 8, 194, 132, 3, 3);
  doc.setTextColor(255, 255, 255);
  center("StarTunUp Academy", 28, 13, true);
  center("Attestation de réussite", 50, 24, true);
  center(name, 72, 18);
  center(`a réussi l'évaluation finale de la formation « ${course.title} »`, 88, 12);
  center(`Score : ${score} %`, 104, 16, true);
  center(new Date(date).toLocaleDateString("fr-FR"), 126, 10);
  doc.save(`attestation-${course.slug}.pdf`);
}
