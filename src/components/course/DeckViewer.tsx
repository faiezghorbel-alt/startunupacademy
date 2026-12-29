import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Download, Maximize, Minimize, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import DeckSlide, { SLIDE_H, SLIDE_W } from "./DeckSlide";
import { downloadDeckPdf } from "./deckPdf";
import { loadDeck } from "@/data/decks";
import { DECK_SOURCES } from "@/data/decks/sources";
import { deckPages, type Deck } from "@/lib/deck";
import { cn } from "@/lib/utils";

interface Props {
  slug: string;
  pole: string;
  index: number;
  onChange: (index: number) => void;
  onClose: () => void;
}

const DeckViewer = ({ slug, pole, index, onChange, onClose }: Props) => {
  const [deck, setDeck] = useState<Deck | null>(null);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [width, setWidth] = useState(0);
  const [full, setFull] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const touch = useRef<number | null>(null);
  const source = DECK_SOURCES[slug] ?? "";

  useEffect(() => {
    let live = true;
    setFailed(false);
    loadDeck(slug).then(
      (d) => live && setDeck(d),
      () => live && setFailed(true),
    );
    return () => {
      live = false;
    };
  }, [slug, attempt]);

  const pages = useMemo(() => (deck ? deckPages(deck) : []), [deck]);
  const last = Math.max(pages.length - 1, 0);
  const current = Math.min(Math.max(Number.isFinite(index) ? index : 0, 0), last);
  const page = pages[current];

  useEffect(() => {
    const element = stage.current;
    if (!element) return;
    const measure = () => setWidth(element.clientWidth);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
  }, [deck]);

  useEffect(() => {
    const onFull = () => setFull(document.fullscreenElement === stage.current);
    document.addEventListener("fullscreenchange", onFull);
    return () => document.removeEventListener("fullscreenchange", onFull);
  }, []);

  useEffect(() => {
    if (!pages.length) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLSelectElement || e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      const rtl = document.documentElement.dir === "rtl";
      if (e.key === (rtl ? "ArrowLeft" : "ArrowRight") || e.key === "PageDown") onChange(Math.min(current + 1, last));
      if (e.key === (rtl ? "ArrowRight" : "ArrowLeft") || e.key === "PageUp") onChange(Math.max(current - 1, 0));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [current, last, pages.length, onChange]);

  if (failed)
    return (
      <div className="container py-16 text-center">
        <p role="alert" className="mb-4">Les diapositives n’ont pas pu être chargées.</p>
        <Button onClick={() => setAttempt((a) => a + 1)}>Réessayer</Button>
        <Button variant="ghost" className="ms-2" onClick={onClose}>Retour à la formation</Button>
      </div>
    );
  if (!deck || !page) return <p role="status" className="container py-16 text-center text-muted-foreground">Chargement des diapositives…</p>;

  const fluid = !full && width > 0 && width < 640;
  const height = full ? window.innerHeight - 64 : Infinity;
  const scale = Math.min(width / SLIDE_W, height / SLIDE_H) || 0;
  const chapterOfPage = page.k === "chapter" || page.k === "content" ? page.chapter : -1;

  const nav = (
    <div className="flex items-center justify-between gap-3">
      <Button variant="outline" disabled={current === 0} onClick={() => onChange(current - 1)}>
        <ArrowLeft className="me-2 h-4 w-4 rtl:rotate-180" /> Précédente
      </Button>
      <p className="text-sm text-muted-foreground">{current + 1} / {pages.length}</p>
      <Button disabled={current === last} onClick={() => onChange(current + 1)}>
        Suivante <ArrowRight className="ms-2 h-4 w-4 rtl:rotate-180" />
      </Button>
    </div>
  );

  return (
    <div className="container max-w-5xl space-y-4 pt-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Button variant="ghost" size="sm" onClick={onClose}>
          <X className="me-2 h-4 w-4" /> Quitter les diapositives
        </Button>
        <div className="flex flex-wrap items-center gap-2">
          <label>
            <span className="sr-only">Aller au chapitre</span>
            <select
              value={chapterOfPage}
              onChange={(e) => {
                const chapter = Number(e.target.value);
                onChange(chapter < 0 ? 0 : pages.findIndex((p) => p.k === "chapter" && p.chapter === chapter));
              }}
              className="h-9 max-w-[16rem] rounded-md border bg-card px-2 text-sm"
            >
              <option value={-1}>Couverture et sommaire</option>
              {deck.chapters.map((c, i) => (
                <option key={c.title} value={i}>{i + 1}. {c.title}</option>
              ))}
            </select>
          </label>
          <Button variant="outline" size="sm" onClick={() => void stage.current?.requestFullscreen?.()}>
            <Maximize className="me-2 h-4 w-4" /> Plein écran
          </Button>
          <Button variant="outline" size="sm" onClick={() => void downloadDeckPdf(deck, source, pole)}>
            <Download className="me-2 h-4 w-4" /> Télécharger en PDF
          </Button>
        </div>
      </div>

      <div
        ref={stage}
        role="group"
        aria-label={`Diapositive ${current + 1} sur ${pages.length}`}
        aria-live="polite"
        onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          const from = touch.current;
          touch.current = null;
          if (from === null) return;
          const move = e.changedTouches[0].clientX - from;
          if (Math.abs(move) > 60) onChange(Math.min(Math.max(current + (move < 0 ? 1 : -1), 0), last));
        }}
        className={cn("w-full overflow-hidden", full ? "flex flex-col items-center justify-center gap-3 bg-background" : "rounded-2xl border shadow-lg")}
      >
        {fluid ? (
          <DeckSlide deck={deck} page={page} number={current + 1} total={pages.length} source={source} pole={pole} fluid />
        ) : (
          <div style={{ width: SLIDE_W * scale, height: SLIDE_H * scale }} className="overflow-hidden" dir="ltr">
            <div style={{ transform: `scale(${scale})`, transformOrigin: "top left", width: SLIDE_W, height: SLIDE_H }}>
              <DeckSlide deck={deck} page={page} number={current + 1} total={pages.length} source={source} pole={pole} fluid={false} />
            </div>
          </div>
        )}
        {full && (
          <div className="flex w-full max-w-3xl items-center gap-3 px-4">
            <div className="flex-1">{nav}</div>
            <Button variant="ghost" size="icon" aria-label="Quitter le plein écran" onClick={() => void document.exitFullscreen()}>
              <Minimize className="h-4 w-4" />
            </Button>
          </div>
        )}
      </div>

      <Progress value={((current + 1) / pages.length) * 100} aria-label="Avancement des diapositives" />
      {!full && nav}
    </div>
  );
};

export default DeckViewer;
