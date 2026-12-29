import type { Diagram } from "@/lib/course";
import { MOMENT_LABEL, type Slide } from "@/lib/courseSlides";

// The built-in PDF font only covers Latin characters.
const clean = (text: string) =>
  text
    .replace(/[\u202f\u00a0]/g, " ")
    .replace(/→/g, "->")
    .replace(/≥/g, ">=")
    .replace(/≤/g, "<=")
    .replace(/≈/g, "~")
    .replace(/−/g, "-")
    .replace(/ᵉ/g, "e");

const diagramLines = (diagram: Diagram) =>
  diagram.type === "flow"
    ? [diagram.nodes.join(" -> "), ...(diagram.loop ? [diagram.loop] : [])]
    : [diagram.left, diagram.right].map((side) => `${side.title} : ${side.items.join(" · ")}`);

/** One landscape page per slide. */
export async function downloadSlidesPdf(courseTitle: string, fileName: string, slides: Slide[]) {
  const { default: jsPDF } = await import("jspdf");
  const doc = new jsPDF({ unit: "mm", format: "a4", orientation: "landscape" });
  slides.forEach((slide, index) => {
    if (index) doc.addPage();
    let y = 24;
    const write = (text: string, size: number, bold = false, gap = 3, x = 20) => {
      doc.setFontSize(size);
      doc.setFont("helvetica", bold ? "bold" : "normal");
      for (const line of doc.splitTextToSize(clean(text), 277 - x) as string[]) {
        doc.text(line, x, y);
        y += size * 0.45;
      }
      y += gap;
    };

    doc.setFillColor(20, 30, 61);
    doc.rect(0, 0, 297, 12, "F");
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(9);
    doc.text(clean(`StarTunUp Academy · ${courseTitle}${slide.moment ? ` · ${MOMENT_LABEL[slide.moment]}` : ""}`), 20, 8);
    doc.text(`${index + 1} / ${slides.length}`, 277, 8, { align: "right" });
    doc.setTextColor(20, 30, 61);

    const big = slide.kind === "title" || slide.kind === "section" || slide.kind === "end";
    if (big) y = 80;
    write(slide.title, big ? 30 : 20, true, 8);
    if (slide.lead) write(slide.lead, big ? 15 : 14, false, 6);
    slide.items?.forEach((item, i) => write(`${slide.kind === "points" ? "•" : `${i + 1}.`}  ${item}`, 14, false, 4));
    if (slide.diagram) diagramLines(slide.diagram).forEach((line) => write(line, 13, false, 5));
    slide.callouts?.forEach((c) => {
      y += 4;
      write(c.label, 12, true, 1);
      write(c.text, 13);
    });
  });
  doc.save(`diapositives-${fileName}.pdf`);
}
