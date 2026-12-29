import { useLayoutEffect, useRef } from "react";
import Logo from "@/components/Logo";
import type { Deck, Page, Slide } from "@/lib/deck";
import { cn } from "@/lib/utils";

/** Logical size of a slide; the viewer scales it to the screen. */
export const SLIDE_W = 960;
export const SLIDE_H = 540;

const LINE: Record<string, string> = {
  academy: "bg-pole-academy",
  green: "bg-pole-green",
  legal: "bg-pole-legal",
  ai: "bg-pole-ai",
};
const TINT: Record<string, string> = {
  academy: "bg-pole-academy/10 text-pole-academy",
  green: "bg-pole-green/10 text-pole-green",
  legal: "bg-pole-legal/10 text-pole-legal",
  ai: "bg-pole-ai/10 text-pole-ai",
};

interface Props {
  deck: Deck;
  page: Page;
  number: number;
  total: number;
  source: string;
  pole: string;
  /** Small screens: natural height and one column instead of a scaled 16:9 page. */
  fluid: boolean;
}

const Note = ({ text }: { text?: string }) =>
  text ? <p className="mt-4 rounded-lg bg-muted px-4 py-2.5 text-sm font-medium">{text}</p> : null;

const Body = ({ slide, pole, fluid }: { slide: Slide; pole: string; fluid: boolean }) => {
  const cellPad = fluid ? "px-1.5 py-2" : "px-3 py-2";
  const dot = cn("flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold", TINT[pole]);
  const two = fluid ? "grid-cols-1" : "grid-cols-2";
  switch (slide.k) {
    case "points":
      return (
        <>
          <ul className={cn("grid gap-x-8 gap-y-3", slide.items.length > 6 && !fluid ? "grid-cols-2" : "grid-cols-1")}>
            {slide.items.map((item, i) => (
              <li key={i} className={cn("flex items-start gap-3", slide.items.length > 6 ? "text-[15px]" : "text-lg")}>
                <span className={cn(dot, "mt-0.5")}>{i + 1}</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <Note text={slide.note} />
        </>
      );
    case "cards":
      return (
        <>
          <div className={cn("grid gap-3", fluid ? "grid-cols-1" : slide.cards.length === 4 || slide.cards.length === 2 ? "grid-cols-2" : "grid-cols-3")}>
            {slide.cards.map(([head, text]) => (
              <div key={head} className="overflow-hidden rounded-xl border bg-background">
                <div className={cn("h-1", LINE[pole])} />
                <div className="p-3.5">
                  <p className="font-bold leading-snug">{head}</p>
                  <p className="mt-1.5 text-sm text-muted-foreground">{text}</p>
                </div>
              </div>
            ))}
          </div>
          <Note text={slide.note} />
        </>
      );
    case "table":
      return (
        <>
          <div className="overflow-x-auto rounded-xl border">
            <table className={cn("w-full text-start", fluid ? "text-xs [overflow-wrap:anywhere]" : "text-sm")}>
              <thead className="bg-muted">
                <tr>
                  {slide.head.map((h) => (
                    <th key={h} scope="col" className={cn(cellPad, "text-start font-bold")}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {slide.rows.map((row, i) => (
                  <tr key={i} className="border-t align-top">
                    {row.map((cell, j) => (
                      <td key={j} className={cn(cellPad, j === 0 && "font-semibold")}>{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Note text={slide.note} />
        </>
      );
    case "flow":
      return (
        <>
          {slide.steps.length > 4 || fluid ? (
            <ol className={cn("grid gap-x-6 gap-y-3", !fluid && "grid-cols-2")}>
              {slide.steps.map(([head, text], i) => (
                <li key={head} className="flex gap-3 rounded-xl border bg-background p-3">
                  <span className={dot}>{i + 1}</span>
                  <span>
                    <span className="block font-bold leading-snug">{head}</span>
                    <span className="block text-sm text-muted-foreground">{text}</span>
                  </span>
                </li>
              ))}
            </ol>
          ) : (
            <ol className="flex items-stretch gap-3">
              {slide.steps.map(([head, text], i) => (
                <li key={head} className="flex-1 rounded-xl border bg-background p-3.5">
                  <span className={dot}>{i + 1}</span>
                  <p className="mt-3 font-bold leading-snug">{head}</p>
                  <p className="mt-1.5 text-sm text-muted-foreground">{text}</p>
                  <div className={cn("mt-3 h-1 rounded-full", LINE[pole])} style={{ width: `${((i + 1) / slide.steps.length) * 100}%` }} />
                </li>
              ))}
            </ol>
          )}
          <Note text={slide.note} />
        </>
      );
    case "compare":
      return (
        <>
          <div className={cn("grid gap-4", two)}>
            {[slide.left, slide.right].map(([head, items], side) => (
              <div key={head} className={cn("rounded-xl border p-4", side ? "bg-background" : "bg-muted")}>
                <p className="mb-3 text-lg font-bold">{head}</p>
                <ul className="space-y-2">
                  {items.map((item) => (
                    <li key={item} className="flex gap-2 text-[15px]">
                      <span className={cn("mt-2 h-1.5 w-1.5 shrink-0 rounded-full", side ? LINE[pole] : "bg-muted-foreground")} />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <Note text={slide.note} />
        </>
      );
    case "matrix":
      return (
        <>
          <p className="mb-2 text-xs font-semibold uppercase text-muted-foreground">↑ {slide.y} · {slide.x} →</p>
          <div className={cn("grid gap-2", two)}>
            {slide.cells.map(([head, text], i) => (
              <div key={head} className={cn("rounded-xl border p-4", i === 1 ? TINT[pole] : "bg-background")}>
                <p className="font-bold">{head}</p>
                <p className="mt-1 text-sm text-foreground">{text}</p>
              </div>
            ))}
          </div>
          <Note text={slide.note} />
        </>
      );
    case "case":
      return (
        <div className={cn("grid gap-4", !fluid && "grid-cols-[2fr_3fr]")}>
          <div className={cn("rounded-xl p-4", TINT[pole])}>
            <p className="text-xs font-bold uppercase">Le contexte</p>
            <p className="mt-2 text-[15px] text-foreground">{slide.context}</p>
          </div>
          <div>
            <ol className="space-y-2">
              {slide.moves.map((m, i) => (
                <li key={i} className="flex gap-3 text-[15px]">
                  <span className={dot}>{i + 1}</span>
                  {m}
                </li>
              ))}
            </ol>
            <p className="mt-4 rounded-lg border-s-4 border-primary bg-muted px-4 py-2.5 text-[15px] font-semibold">{slide.result}</p>
          </div>
        </div>
      );
    case "numbers":
      return (
        <>
          <div className={cn("grid gap-4", fluid ? "grid-cols-1" : slide.numbers.length === 4 ? "grid-cols-4" : slide.numbers.length === 2 ? "grid-cols-2" : "grid-cols-3")}>
            {slide.numbers.map(([value, label]) => (
              <div key={label} className="rounded-xl border bg-background p-4 text-center">
                <p className="text-3xl font-extrabold text-primary">{value}</p>
                <p className="mt-2 text-sm text-muted-foreground">{label}</p>
              </div>
            ))}
          </div>
          <Note text={slide.note} />
        </>
      );
    case "message":
      return (
        <div className={cn("mx-auto max-w-3xl rounded-2xl p-8 text-center", TINT[pole])}>
          <p className={cn("font-bold leading-snug text-foreground", fluid ? "text-xl" : "text-3xl")}>{slide.text}</p>
        </div>
      );
  }
};

/** Shrinks the body of a scaled slide when its text is longer than the page. */
const useFit = (fluid: boolean, key: number) => {
  const box = useRef<HTMLDivElement>(null);
  const content = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const outer = box.current;
    const inner = content.current;
    if (!outer || !inner) return;
    inner.style.transform = "";
    inner.style.width = "";
    if (fluid) return;
    let scale = 1;
    while (inner.offsetHeight * scale > outer.clientHeight && scale > 0.6) {
      scale -= 0.04;
      inner.style.width = `${100 / scale}%`;
      inner.style.transform = `scale(${scale})`;
    }
  }, [fluid, key]);
  return { box, content };
};

const DeckSlide = ({ deck, page, number, total, source, pole, fluid }: Props) => {
  const { box, content } = useFit(fluid, number);
  const frame = cn("relative flex flex-col overflow-hidden", fluid && "min-h-[26rem]");
  const size = fluid ? undefined : { width: SLIDE_W, height: SLIDE_H };

  if (page.k === "title" || page.k === "chapter") {
    const chapter = page.k === "chapter" ? deck.chapters[page.chapter] : null;
    return (
      <div dir="ltr" lang="fr" className={cn(frame, "gradient-hero justify-between text-white", fluid ? "p-5" : "p-12")} style={size}>
        <div className="flex items-center justify-between gap-3">
          <Logo variant="dark" className="h-9" />
          <span className="rounded-full border border-white/30 px-3 py-1 text-xs font-semibold">
            {chapter ? `Chapitre ${page.k === "chapter" ? page.chapter + 1 : ""} / ${deck.chapters.length}` : "Support de formation"}
          </span>
        </div>
        <div className="py-6">
          <div className={cn("mb-4 h-1.5 w-20 rounded-full", LINE[pole])} />
          <h2 className={cn("font-extrabold leading-tight", fluid ? "text-2xl" : "text-5xl")}>{chapter ? chapter.title : deck.title}</h2>
          {!chapter && <p className="mt-3 text-sm text-white/80">Source : {source}</p>}
          {!chapter && <p className={cn("mt-5 max-w-2xl", fluid ? "text-base" : "text-xl")}>{deck.subtitle}</p>}
          {chapter && (
            <ul className={cn("mt-6 grid gap-x-8 gap-y-1.5 text-[15px] text-white/85", !fluid && "grid-cols-2")}>
              {chapter.slides.map((s) => (
                <li key={s.title}>· {s.title}</li>
              ))}
            </ul>
          )}
        </div>
        <p className="text-xs text-white/70">{chapter ? `D’après : ${chapter.ref}` : "StarTunUp Academy"}</p>
      </div>
    );
  }

  const chapter = page.k === "content" ? deck.chapters[page.chapter] : null;
  const title = page.k === "content" ? page.slide.title : page.k === "agenda" ? "Au programme" : "Sources et références";

  return (
    <div dir="ltr" lang="fr" className={cn(frame, "bg-card text-card-foreground")} style={size}>
      <div className={cn("h-1.5 shrink-0", LINE[pole])} />
      <div className={cn("shrink-0", fluid ? "px-4 pt-4" : "px-10 pt-6")}>
        <p className="text-xs font-bold uppercase tracking-wide text-muted-foreground">
          {chapter && page.k === "content" ? `${page.chapter + 1} · ${chapter.title}` : deck.title}
        </p>
        <h2 className={cn("mt-1 font-extrabold leading-tight", fluid ? "text-xl" : "text-[28px]")}>{title}</h2>
      </div>
      <div ref={box} className={cn("min-h-0 flex-1", fluid ? "px-4 py-4" : "mx-10 my-4 overflow-hidden")}>
        <div ref={content} className="origin-top-left">
          {page.k === "content" && <Body slide={page.slide} pole={pole} fluid={fluid} />}
          {page.k === "agenda" && (
            <ol className={cn("grid gap-3", !fluid && "grid-cols-2")}>
              {deck.chapters.map((c, i) => (
                <li key={c.title} className="flex items-center gap-4 rounded-xl border bg-background p-3.5">
                  <span className="text-2xl font-extrabold text-primary">{String(i + 1).padStart(2, "0")}</span>
                  <span>
                    <span className="block font-bold leading-snug">{c.title}</span>
                    <span className="block text-xs text-muted-foreground">{c.slides.length} diapositives</span>
                  </span>
                </li>
              ))}
            </ol>
          )}
          {page.k === "references" && (
            <>
              <ul className="space-y-2 text-sm">
                {deck.references.map((r) => (
                  <li key={r} className="flex gap-2">
                    <span className={cn("mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full", LINE[pole])} />
                    {r}
                  </li>
                ))}
              </ul>
              <Note text="Synthèse rédigée pour StarTunUp Academy : elle ne remplace pas les ouvrages." />
            </>
          )}
        </div>
      </div>
      <div className={cn("flex shrink-0 items-center justify-between gap-3 border-t text-[11px] text-muted-foreground", fluid ? "px-4 py-2" : "px-10 py-2.5")}>
        <Logo className="h-5" />
        <span className="truncate">{chapter?.ref ?? source}</span>
        <span className="shrink-0 font-semibold">{number} / {total}</span>
      </div>
    </div>
  );
};

export default DeckSlide;
