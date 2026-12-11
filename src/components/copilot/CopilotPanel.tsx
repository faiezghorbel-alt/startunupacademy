import { AI_SIGN_IN_MESSAGE } from "@/lib/aiAuth";
import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from "react";
import { Link, useLocation } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { toast } from "sonner";
import { ArrowLeft, Bookmark, BookmarkCheck, FolderPlus, Loader2, Send, Sparkles, Trash2, WifiOff, Wrench } from "lucide-react";
import { Sheet, SheetContent, SheetDescription, SheetTitle } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "@/components/ui/select";
import ProjectContextBadge from "@/components/shared/ProjectContextBadge";
import SavedRecommendations from "@/components/copilot/SavedRecommendations";
import { useProjectContext } from "@/hooks/useProjectContext";
import { useOnlineStatus } from "@/hooks/useOnlineStatus";
import { useProjectRecommendations } from "@/hooks/useProjectRecommendations";
import { clearRequestedMode, closeCopilot, useCopilotState } from "@/lib/copilotStore";
import { runCopilotRequest } from "@/lib/copilotStream";
import {
  buildCopilotRequest,
  clampPanelWidth,
  COPILOT_MODES,
  HISTORY_LIMIT,
  historyKey,
  modeConfig,
  modeForPath,
  PANEL_WIDTH,
  type CopilotMessage,
  type CopilotMode,
  type QuickPrompt,
} from "@/lib/aiCopilot";

const WIDTH_KEY = "copilot:width";

function loadHistory(key: string): CopilotMessage[] {
  try {
    const raw = JSON.parse(localStorage.getItem(key) || "[]");
    return Array.isArray(raw) ? raw.filter((m) => m && typeof m.content === "string" && m.content) : [];
  } catch {
    return [];
  }
}

const newId = () => `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

/** Side panel of the unified copilot. Stays open while the user keeps working in the page. */
export default function CopilotPanel() {
  const { open, requestedMode, tools, formation, patternSpace } = useCopilotState();
  const { pathname, search } = useLocation();
  const { active, loading: projectsLoading } = useProjectContext();
  const online = useOnlineStatus();
  const rec = useProjectRecommendations();

  // Mode: the page decides, a manual choice holds until the page changes category.
  const auto = modeForPath(pathname, search);
  const [manual, setManual] = useState<{ mode: CopilotMode; auto: CopilotMode } | null>(null);
  const mode = manual && manual.auto === auto ? manual.mode : auto;
  const config = modeConfig(mode);
  useEffect(() => {
    if (requestedMode) {
      setManual({ mode: requestedMode, auto });
      clearRequestedMode();
    }
  }, [requestedMode, auto]);

  // History: one conversation per project and mode, kept on this device.
  const key = historyKey(active?.projectId, mode);
  const [chat, setChat] = useState(() => ({ key, messages: loadHistory(key) }));
  if (chat.key !== key) setChat({ key, messages: loadHistory(key) });
  const messages = chat.key === key ? chat.messages : [];
  const update = (forKey: string, fn: (m: CopilotMessage[]) => CopilotMessage[]) =>
    setChat((c) => (c.key === forKey ? { ...c, messages: fn(c.messages) } : c));

  const [busy, setBusy] = useState(false);
  const [input, setInput] = useState("");
  const [view, setView] = useState<"chat" | "saved">("chat");
  const abortRef = useRef<AbortController | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      localStorage.setItem(chat.key, JSON.stringify(chat.messages.slice(-HISTORY_LIMIT)));
    } catch {}
  }, [chat]);
  // A project or mode switch stops the answer in progress.
  useEffect(() => () => abortRef.current?.abort(), [key]);
  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight });
  }, [messages, view]);

  const send = async (text: string, analysisType?: QuickPrompt["analysisType"]) => {
    const content = text.trim();
    if (!content || busy || !online) return;
    const forKey = key;
    const answerId = newId();
    const history: CopilotMessage[] = [...messages, { id: newId(), role: "user", content }];
    update(forKey, () => [...history, { id: answerId, role: "assistant", content: "" }]);
    setInput("");
    setView("chat");
    setBusy(true);
    const ctrl = new AbortController();
    abortRef.current = ctrl;
    try {
      await runCopilotRequest(
        buildCopilotRequest(mode, history, active, { formation, patternSpace }, analysisType),
        (delta) => update(forKey, (ms) => ms.map((m) => (m.id === answerId ? { ...m, content: m.content + delta } : m))),
        ctrl.signal,
      );
    } catch (e) {
      if (!ctrl.signal.aborted) toast.error(e instanceof Error ? e.message : "Impossible de contacter le Copilote IA.");
    } finally {
      update(forKey, (ms) => ms.filter((m) => m.id !== answerId || m.content));
      setBusy(false);
    }
  };

  const saveToProject = (index: number) => {
    const answer = messages[index];
    const question = [...messages.slice(0, index)].reverse().find((m) => m.role === "user");
    rec.save.mutate(
      { mode, prompt: question?.content.slice(0, 500) ?? null, content: answer.content },
      {
        onSuccess: () => {
          update(key, (ms) => ms.map((m) => (m.id === answer.id ? { ...m, saved: true } : m)));
          toast.success(`Recommandation enregistrée dans « ${active?.name} ».`);
        },
        onError: (e) => toast.error(e instanceof Error ? e.message : "L'enregistrement a échoué."),
      },
    );
  };

  // Resizable width (desktop), remembered on this device.
  const rtl = typeof document !== "undefined" && document.documentElement.dir === "rtl";
  const [width, setWidth] = useState(() => clampPanelWidth(Number(localStorage.getItem(WIDTH_KEY)) || PANEL_WIDTH.default, window.innerWidth));
  const dragging = useRef(false);
  const applyWidth = (w: number) => {
    const next = clampPanelWidth(w, window.innerWidth);
    setWidth(next);
    try {
      localStorage.setItem(WIDTH_KEY, String(next));
    } catch {}
  };
  const onDrag = (e: PointerEvent<HTMLDivElement>) => {
    if (dragging.current) applyWidth(rtl ? e.clientX : window.innerWidth - e.clientX);
  };
  const onResizeKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const grow = rtl ? "ArrowRight" : "ArrowLeft";
    const shrink = rtl ? "ArrowLeft" : "ArrowRight";
    if (e.key === grow) applyWidth(width + 24);
    if (e.key === shrink) applyWidth(width - 24);
  };

  const lastIsStreaming = busy && messages[messages.length - 1]?.role === "assistant";

  return (
    <Sheet open={open} onOpenChange={(o) => !o && closeCopilot()} modal={false}>
      <SheetContent
        side={rtl ? "left" : "right"}
        onInteractOutside={(e) => e.preventDefault()}
        aria-label="Copilote IA"
        data-testid="copilot-panel"
        style={{ "--copilot-w": `${width}px` } as CSSProperties}
        className="flex w-full flex-col gap-0 p-0 sm:w-[var(--copilot-w)] sm:max-w-none"
      >
        <div
          role="separator"
          aria-orientation="vertical"
          aria-label="Redimensionner le Copilote IA"
          aria-valuenow={width}
          aria-valuemin={PANEL_WIDTH.min}
          aria-valuemax={PANEL_WIDTH.max}
          tabIndex={0}
          onPointerDown={(e) => {
            dragging.current = true;
            e.currentTarget.setPointerCapture(e.pointerId);
          }}
          onPointerMove={onDrag}
          onPointerUp={() => (dragging.current = false)}
          onKeyDown={onResizeKey}
          className="absolute inset-y-0 start-0 z-10 hidden w-1.5 cursor-col-resize touch-none bg-transparent transition-colors hover:bg-primary/30 focus-visible:bg-primary/40 focus-visible:outline-none sm:block"
        />

        <header className="space-y-3 border-b border-border p-4 pe-12">
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-primary" aria-hidden />
            <SheetTitle className="text-base">Copilote IA</SheetTitle>
          </div>
          <SheetDescription className="sr-only">Assistant IA unique, adapté à la page ouverte et au projet actif.</SheetDescription>

          {active ? (
            <ProjectContextBadge compact />
          ) : (
            !projectsLoading && (
              <p className="rounded-md border border-dashed border-border p-2 text-xs text-muted-foreground" data-testid="copilot-no-project">
                Aucun projet actif : les réponses resteront générales.{" "}
                <Link to={rec.signedIn ? "/pole-strategique/new" : "/auth"} className="font-medium text-primary underline">
                  {rec.signedIn ? "Créer un projet" : "Se connecter"}
                </Link>
              </p>
            )
          )}

          <div>
            <label htmlFor="copilot-mode" className="mb-1 block text-xs font-medium text-muted-foreground">
              Mode expert{mode === auto ? " (suggéré pour cette page)" : ""}
            </label>
            <Select value={mode} onValueChange={(v) => setManual({ mode: v as CopilotMode, auto })}>
              <SelectTrigger id="copilot-mode" className="h-11" data-testid="copilot-mode">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectLabel>Selon la page</SelectLabel>
                  {COPILOT_MODES.filter((m) => m.contextual).map((m) => (
                    <SelectItem key={m.id} value={m.id}>{m.label}</SelectItem>
                  ))}
                </SelectGroup>
                <SelectGroup>
                  <SelectLabel>Autres experts</SelectLabel>
                  {COPILOT_MODES.filter((m) => !m.contextual).map((m) => (
                    <SelectItem key={m.id} value={m.id}>{m.label}</SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
            <p className="mt-1 text-xs text-muted-foreground">{mode === "tutor" && formation ? `Cours : ${formation.name}` : config.persona}</p>
          </div>

          <div className="flex items-center justify-between gap-2">
            <Button variant="outline" size="sm" className="min-h-9" onClick={() => setView(view === "chat" ? "saved" : "chat")} data-testid="copilot-saved-toggle">
              {view === "chat" ? <Bookmark className="me-1.5 h-4 w-4" /> : <ArrowLeft className="me-1.5 h-4 w-4 rtl:rotate-180" />}
              {view === "chat" ? `Enregistrées (${rec.items.length})` : "Retour à la conversation"}
            </Button>
            {view === "chat" && messages.length > 0 && (
              <Button variant="ghost" size="sm" className="min-h-9 text-muted-foreground" disabled={busy} onClick={() => update(key, () => [])}>
                <Trash2 className="me-1.5 h-4 w-4" />
                Effacer
              </Button>
            )}
          </div>
        </header>

        <div ref={scrollRef} className="flex-1 space-y-4 overflow-y-auto p-4" aria-live="polite">
          {view === "saved" ? (
            <SavedRecommendations />
          ) : (
            <>
              {tools.length > 0 && (
                <section aria-label="Outils IA de cette page" className="rounded-lg border border-border bg-muted/40 p-3">
                  <p className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-muted-foreground">
                    <Wrench className="h-3.5 w-3.5" aria-hidden />
                    Outils IA de cette page
                  </p>
                  <div className="flex flex-col gap-2">
                    {tools.map((tool) => (
                      <Button
                        key={tool.id}
                        variant="outline"
                        size="sm"
                        className="h-auto min-h-9 justify-start whitespace-normal text-start"
                        onClick={() => {
                          closeCopilot();
                          tool.open();
                        }}
                      >
                        {tool.label}
                      </Button>
                    ))}
                  </div>
                </section>
              )}

              {messages.length === 0 && (
                <p className="text-sm text-muted-foreground">
                  Posez votre question ou partez d'une suggestion ci-dessous. L'historique est conservé sur cet appareil, par projet et par mode.
                </p>
              )}

              {messages.map((m, i) =>
                m.role === "user" ? (
                  <div key={m.id} className="ms-8 rounded-lg bg-primary px-3 py-2 text-sm text-primary-foreground" data-testid="copilot-user-message">
                    {m.content}
                  </div>
                ) : (
                  <div key={m.id} className="me-4 rounded-lg border border-border bg-card px-3 py-2" data-testid="copilot-answer">
                    {m.content ? (
                      <div className="copilot-markdown">
                        <ReactMarkdown remarkPlugins={[remarkGfm]}>{m.content}</ReactMarkdown>
                      </div>
                    ) : (
                      <p className="flex items-center gap-2 text-sm text-muted-foreground" role="status">
                        <Loader2 className="h-4 w-4 animate-spin" />
                        L'expert rédige sa réponse…
                      </p>
                    )}
                    {m.content && !(lastIsStreaming && i === messages.length - 1) && (
                      <div className="mt-2 border-t border-border pt-2">
                        <Button
                          variant="outline"
                          size="sm"
                          className="min-h-9"
                          disabled={!rec.canSave || m.saved || rec.save.isPending}
                          onClick={() => saveToProject(i)}
                        >
                          {m.saved ? <BookmarkCheck className="me-1.5 h-4 w-4" /> : <FolderPlus className="me-1.5 h-4 w-4" />}
                          {m.saved ? "Enregistrée dans le projet" : "Insérer dans mon projet"}
                        </Button>
                        {!rec.canSave && (
                          <p className="mt-1 text-xs text-muted-foreground">
                            {rec.signedIn ? "Créez ou sélectionnez un projet pour enregistrer." : "Connectez-vous pour enregistrer dans un projet."}
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                ),
              )}
            </>
          )}
        </div>

        <footer className="space-y-3 border-t border-border p-4">
          <div className="flex flex-wrap gap-2" aria-label="Suggestions">
            {config.prompts.map((p) => (
              <Button
                key={p.label}
                variant="secondary"
                size="sm"
                className="h-auto min-h-9 whitespace-normal text-start"
                disabled={busy || !online}
                onClick={() => send(p.text, p.analysisType)}
                data-testid="copilot-quick-prompt"
              >
                {p.label}
              </Button>
            ))}
          </div>
          {!online && (
            <p className="flex items-center gap-1.5 text-xs text-muted-foreground" role="status">
              <WifiOff className="h-3.5 w-3.5" aria-hidden />
              Hors ligne : le Copilote IA reprendra dès le retour de la connexion.
            </p>
          )}
          {!rec.signedIn && (
            <p className="text-sm text-foreground" role="status" data-testid="copilot-sign-in">
              {AI_SIGN_IN_MESSAGE}.{" "}
              <Link to="/auth" className="font-medium text-primary underline">Se connecter</Link>
            </p>
          )}
          <form
            className="flex items-end gap-2"
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
          >
            <Textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  send(input);
                }
              }}
              placeholder="Votre question…"
              aria-label="Votre question au Copilote IA"
              rows={2}
              className="min-h-[44px] resize-none"
            />
            <Button type="submit" size="icon" className="h-11 w-11 shrink-0" disabled={busy || !online || !rec.signedIn || !input.trim()} aria-label="Envoyer">
              {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4 rtl:-scale-x-100" />}
            </Button>
          </form>
        </footer>
      </SheetContent>
    </Sheet>
  );
}
