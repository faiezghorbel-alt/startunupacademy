import { useEffect, useRef, useState } from "react";
import { Play } from "lucide-react";
import { useTranslation } from "react-i18next";

type Props = { src: string; poster: string; title: string; onPlay: () => void };

/** Only mounts the media source after an explicit play request. Key by stage at the call site. */
export default function JourneyVideo({ src, poster, title, onPlay }: Props) {
  const { t } = useTranslation();
  const [started, setStarted] = useState(false);
  const [failed, setFailed] = useState(false);
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const pause = () => { if (document.hidden) video.current?.pause(); };
    document.addEventListener("visibilitychange", pause);
    return () => document.removeEventListener("visibilitychange", pause);
  }, []);

  return (
    <div className="relative mt-5 aspect-video overflow-hidden rounded-2xl border border-current/20 bg-secondary" data-testid="journey-video">
      {started && !failed ? (
        <video ref={video} src={src} poster={poster} controls autoPlay muted playsInline preload="metadata"
          aria-label={t("home.path.stageVideo", { stage: title })}
          className="h-full w-full object-cover" onError={() => setFailed(true)} />
      ) : (
        <>
          <img src={poster} alt="" className="h-full w-full object-cover" />
          <button type="button" onClick={() => { setFailed(false); setStarted(true); onPlay(); }}
            className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-background/20 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-cta"
            aria-label={t("home.path.stageVideo", { stage: title })}>
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-card text-primary shadow-card transition-transform hover:scale-110"><Play className="h-5 w-5" aria-hidden="true" /></span>
            <span className="rounded-full bg-card px-3 py-1 text-xs font-medium text-card-foreground">{t(failed ? "home.path.videoRetry" : "home.path.videoDuration")}</span>
          </button>
        </>
      )}
    </div>
  );
}