import logoLight from "@/assets/logo/startunup-light.webp";
import logoDark from "@/assets/logo/startunup-dark.webp";
import { deckPages, type Deck, type Page, type Slide } from "@/lib/deck";

type Doc = import("jspdf").jsPDF;
type RGB = [number, number, number];

const W = 960;
const H = 540;
const M = 40;
const NAVY: RGB = [20, 30, 61];
const INK: RGB = [15, 23, 42];
const MUTED: RGB = [71, 85, 105];
const SOFT: RGB = [241, 245, 249];
const LINE: RGB = [203, 213, 225];
const WHITE: RGB = [255, 255, 255];
const POLES: Record<string, RGB> = {
  academy: [79, 70, 229],
  green: [4, 120, 87],
  legal: [164, 86, 9],
  ai: [21, 128, 160],
};

// The built-in PDF font only covers Latin characters.
export const clean = (text: string) =>
  text
    .replace(/[\u202f\u00a0\u2009]/g, " ")
    .replace(/→/g, "->")
    .replace(/↑/g, "")
    .replace(/≥/g, ">=")
    .replace(/≤/g, "<=")
    .replace(/≈/g, "~")
    .replace(/−/g, "-")
    .replace(/Σ/g, "somme ")
    .replace(/Δ/g, "variation ")
    .replace(/ᵉ/g, "e")
    .replace(/ł/g, "l");

/** Writes wrapped text from its top edge and returns the height used; `dry` only measures. */
function write(doc: Doc, dry: boolean, text: string, x: number, y: number, w: number, size: number, color: RGB = INK, bold = false) {
  doc.setFont("helvetica", bold ? "bold" : "normal");
  doc.setFontSize(size);
  const lines = doc.splitTextToSize(clean(text), w) as string[];
  if (!dry) {
    doc.setTextColor(...color);
    lines.forEach((line, i) => doc.text(line, x, y + size * 0.85 + i * size * 1.25));
  }
  return lines.length * size * 1.25;
}

function box(doc: Doc, dry: boolean, x: number, y: number, w: number, h: number, fill: RGB, border?: RGB) {
  if (dry) return;
  doc.setFillColor(...fill);
  if (border) doc.setDrawColor(...border);
  doc.roundedRect(x, y, w, h, 8, 8, border ? "FD" : "F");
}

/** Lays `count` blocks on `columns` columns; each block reports its own height. */
function grid(
  count: number,
  columns: number,
  y: number,
  block: (i: number, x: number, y: number, w: number, dry: boolean, h: number) => number,
  dry: boolean,
  gap = 10,
) {
  const w = (W - 2 * M - gap * (columns - 1)) / columns;
  let top = y;
  for (let start = 0; start < count; start += columns) {
    const row = Array.from({ length: Math.min(columns, count - start) }, (_, c) => start + c);
    const h = Math.max(...row.map((i) => block(i, 0, 0, w, true, 0)));
    if (!dry) row.forEach((i, c) => block(i, M + c * (w + gap), top, w, false, h));
    top += h + gap;
  }
  return top - y - gap;
}

/** Draws a slide body from `y` with text scaled by `s`; returns its height. */
function body(doc: Doc, dry: boolean, slide: Slide, pole: RGB, y: number, s: number): number {
  const full = W - 2 * M;
  const note = (text: string | undefined, top: number) => {
    if (!text) return 0;
    const h = write(doc, true, text, 0, 0, full - 28, 13 * s, INK, true) + 14;
    box(doc, dry, M, top + 10, full, h, SOFT);
    write(doc, dry, text, M + 14, top + 17, full - 28, 13 * s, INK, true);
    return h + 10;
  };
  const badge = (n: number, x: number, top: number) => {
    if (dry) return;
    doc.setFillColor(...pole);
    doc.circle(x + 9, top + 9, 9, "F");
    write(doc, false, String(n), x + (n > 9 ? 3.5 : 6.3), top + 3.5, 20, 10, WHITE, true);
  };
  const titled = (head: string, text: string, i: number, x: number, top: number, w: number, d: boolean, h: number, numbered: boolean) => {
    const left = numbered ? 34 : 12;
    if (!d) {
      box(doc, false, x, top, w, h, WHITE, LINE);
      if (numbered) badge(i + 1, x + 8, top + 10);
      else {
        doc.setFillColor(...pole);
        doc.rect(x + 8, top, w - 16, 3, "F");
      }
    }
    const a = write(doc, d, head, x + left, top + 10, w - left - 10, 14 * s, INK, true);
    const b = write(doc, d, text, x + left, top + 14 + a, w - left - 10, 12 * s, MUTED);
    return a + b + 24;
  };

  switch (slide.k) {
    case "points": {
      const columns = slide.items.length > 6 ? 2 : 1;
      const size = (slide.items.length > 6 ? 13 : 16) * s;
      const h = grid(
        slide.items.length,
        columns,
        y,
        (i, x, top, w, d) => {
          if (!d) badge(i + 1, x, top);
          return Math.max(18, write(doc, d, slide.items[i], x + 28, top + 1, w - 28, size)) + 2;
        },
        dry,
        10 * s,
      );
      return h + note(slide.note, y + h);
    }
    case "cards": {
      const columns = slide.cards.length === 4 || slide.cards.length === 2 ? 2 : 3;
      const h = grid(slide.cards.length, columns, y, (i, x, top, w, d, bh) => titled(slide.cards[i][0], slide.cards[i][1], i, x, top, w, d, bh, false), dry);
      return h + note(slide.note, y + h);
    }
    case "flow": {
      const columns = slide.steps.length > 4 ? 2 : slide.steps.length;
      const h = grid(slide.steps.length, columns, y, (i, x, top, w, d, bh) => titled(slide.steps[i][0], slide.steps[i][1], i, x, top, w, d, bh, true), dry);
      return h + note(slide.note, y + h);
    }
    case "numbers": {
      const columns = Math.min(slide.numbers.length, 4);
      const h = grid(
        slide.numbers.length,
        columns,
        y,
        (i, x, top, w, d, bh) => {
          const [value, label] = slide.numbers[i];
          box(doc, d, x, top, w, bh, WHITE, LINE);
          const a = write(doc, d, value, x + 10, top + 12, w - 20, 26 * s, NAVY, true);
          return a + write(doc, d, label, x + 10, top + 18 + a, w - 20, 12 * s, MUTED) + 32;
        },
        dry,
      );
      return h + note(slide.note, y + h);
    }
    case "table": {
      const n = slide.head.length;
      const first = n > 2 ? full * (n > 3 ? 0.2 : 0.24) : full * 0.32;
      const widths = [first, ...Array(n - 1).fill((full - first) / (n - 1))];
      let top = y;
      [slide.head, ...slide.rows].forEach((row, r) => {
        const h = Math.max(...row.map((cell, c) => write(doc, true, cell, 0, 0, widths[c] - 14, 12 * s, INK, r === 0 || c === 0))) + 10;
        if (!dry) {
          if (r === 0) {
            doc.setFillColor(...SOFT);
            doc.rect(M, top, full, h, "F");
          }
          doc.setDrawColor(...LINE);
          doc.line(M, top + h, M + full, top + h);
        }
        let x = M;
        row.forEach((cell, c) => {
          write(doc, dry, cell, x + 7, top + 5, widths[c] - 14, 12 * s, INK, r === 0 || c === 0);
          x += widths[c];
        });
        top += h;
      });
      return top - y + note(slide.note, top);
    }
    case "compare": {
      const sides = [slide.left, slide.right];
      const h = grid(
        2,
        2,
        y,
        (side, x, top, w, d, bh) => {
          const [head, items] = sides[side];
          box(doc, d, x, top, w, bh, side ? WHITE : SOFT, LINE);
          let used = 14 + write(doc, d, head, x + 14, top + 12, w - 28, 15 * s, INK, true) + 8;
          for (const item of items) {
            if (!d) {
              doc.setFillColor(...(side ? pole : MUTED));
              doc.circle(x + 17, top + used + 7 * s, 2.2, "F");
            }
            used += write(doc, d, item, x + 27, top + used, w - 40, 13 * s) + 5;
          }
          return used + 10;
        },
        dry,
        16,
      );
      return h + note(slide.note, y + h);
    }
    case "matrix": {
      const a = write(doc, dry, `${slide.y} (vertical) · ${slide.x} (horizontal)`, M, y, full, 10 * s, MUTED, true) + 6;
      const h = grid(4, 2, y + a, (i, x, top, w, d, bh) => titled(slide.cells[i][0], slide.cells[i][1], i, x, top, w, d, bh, false), dry, 8);
      return a + h + note(slide.note, y + a + h);
    }
    case "case": {
      const leftW = full * 0.38;
      const x = M + leftW + 16;
      const w = full - leftW - 16;
      const context = write(doc, true, slide.context, 0, 0, leftW - 28, 13 * s) + 46;
      let used = 0;
      slide.moves.forEach((move, i) => {
        if (!dry) badge(i + 1, x, y + used);
        used += Math.max(18, write(doc, dry, move, x + 28, y + used + 1, w - 28, 13 * s)) + 8;
      });
      const r = write(doc, true, slide.result, 0, 0, w - 28, 13 * s, INK, true) + 16;
      box(doc, dry, x, y + used + 4, w, r, SOFT);
      write(doc, dry, slide.result, x + 14, y + used + 12, w - 28, 13 * s, INK, true);
      const total = Math.max(context, used + 4 + r);
      box(doc, dry, M, y, leftW, total, SOFT);
      write(doc, dry, "LE CONTEXTE", M + 14, y + 12, leftW - 28, 10, pole, true);
      write(doc, dry, slide.context, M + 14, y + 32, leftW - 28, 13 * s);
      return total;
    }
    case "message": {
      const h = write(doc, true, slide.text, 0, 0, full - 120, 26 * s, INK, true) + 56;
      box(doc, dry, M, y + 20, full, h, SOFT);
      write(doc, dry, slide.text, M + 60, y + 48, full - 120, 26 * s, INK, true);
      return h + 20;
    }
  }
}

const image = (src: string) =>
  new Promise<string | null>((resolve) => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = 375;
      canvas.height = 110;
      canvas.getContext("2d")?.drawImage(img, 0, 0, 375, 110);
      resolve(canvas.toDataURL("image/png"));
    };
    img.onerror = () => resolve(null);
    img.src = src;
  });

export function drawDeck(doc: Doc, deck: Deck, source: string, poleName: string, logos: { light: string | null; dark: string | null }) {
  const pole = POLES[poleName] ?? POLES.academy;
  const pages = deckPages(deck);
  const logo = (data: string | null, x: number, y: number, h: number, color: RGB) => {
    if (data) doc.addImage(data, "PNG", x, y, h * (375 / 110), h, data === logos.dark ? "dark" : "light");
    else write(doc, false, "StarTunUp Academy", x, y, 200, h * 0.6, color, true);
  };

  pages.forEach((page: Page, index) => {
    if (index) doc.addPage([W, H], "landscape");
    if (page.k === "title" || page.k === "chapter") {
      doc.setFillColor(...NAVY);
      doc.rect(0, 0, W, H, "F");
      logo(logos.dark, 48, 40, 34, WHITE);
      doc.setFillColor(...pole);
      doc.roundedRect(48, 150, 80, 6, 3, 3, "F");
      if (page.k === "title") {
        let y = 176 + write(doc, false, deck.title, 48, 176, 860, 44, WHITE, true);
        y += 8 + write(doc, false, `Source : ${source}`, 48, y + 8, 860, 12, [203, 213, 225]);
        write(doc, false, deck.subtitle, 48, y + 20, 720, 18, WHITE);
        write(doc, false, "StarTunUp Academy · Support de formation", 48, 490, 500, 11, [203, 213, 225]);
      } else {
        const chapter = deck.chapters[page.chapter];
        write(doc, false, `Chapitre ${page.chapter + 1} / ${deck.chapters.length}`, 48, 124, 300, 12, [203, 213, 225], true);
        let y = 176 + write(doc, false, chapter.title, 48, 176, 860, 36, WHITE, true) + 24;
        const half = Math.ceil(chapter.slides.length / 2);
        const top = y;
        chapter.slides.forEach((s, i) => {
          if (i === half) y = top;
          y += write(doc, false, `· ${s.title}`, i < half ? 48 : 500, y, 420, 14, [226, 232, 240]) + 4;
        });
        write(doc, false, `D’après : ${chapter.ref}`, 48, 490, 860, 11, [203, 213, 225]);
      }
      return;
    }

    const chapter = page.k === "content" ? deck.chapters[page.chapter] : null;
    doc.setFillColor(...pole);
    doc.rect(0, 0, W, 6, "F");
    const eyebrow = chapter && page.k === "content" ? `${page.chapter + 1} · ${chapter.title}` : deck.title;
    write(doc, false, eyebrow.toUpperCase(), M, 22, W - 2 * M, 10, MUTED, true);
    const title = page.k === "content" ? page.slide.title : page.k === "agenda" ? "Au programme" : "Sources et références";
    const y = 40 + write(doc, false, title, M, 40, W - 2 * M, 24, INK, true) + 16;
    const room = H - 46 - y;
    const slide: Slide =
      page.k === "content"
        ? page.slide
        : page.k === "agenda"
          ? { k: "cards", title, cards: deck.chapters.map((c, i) => [`${i + 1}. ${c.title}`, `${c.slides.length} diapositives`]) }
          : { k: "points", title, items: deck.references, note: "Synthèse rédigée pour StarTunUp Academy : elle ne remplace pas les ouvrages." };
    let s = 1;
    while (s > 0.6 && body(doc, true, slide, pole, y, s) > room) s -= 0.05;
    body(doc, false, slide, pole, y, s);

    doc.setDrawColor(...LINE);
    doc.line(0, H - 38, W, H - 38);
    logo(logos.light, M, H - 30, 20, NAVY);
    doc.setFontSize(9);
    const ref = (doc.splitTextToSize(clean(chapter?.ref ?? source), 600) as string[])[0];
    write(doc, false, ref, 180, H - 26, 640, 9, MUTED);
    doc.text(`${index + 1} / ${pages.length}`, W - M, H - 18, { align: "right" });
  });
}

/** One 16:9 page per slide. */
export async function downloadDeckPdf(deck: Deck, source: string, pole: string) {
  const [{ default: jsPDF }, light, dark] = await Promise.all([import("jspdf"), image(logoLight), image(logoDark)]);
  const doc = new jsPDF({ unit: "pt", format: [W, H], orientation: "landscape", compress: true });
  drawDeck(doc, deck, source, pole, { light, dark });
  doc.save(`presentation-${deck.slug}.pdf`);
}
