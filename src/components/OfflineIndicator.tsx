import { WifiOff } from "lucide-react";
import { useOnlineStatus } from "@/hooks/useOnlineStatus";

/** Discreet banner shown while the connection is down. */
export default function OfflineIndicator() {
  const online = useOnlineStatus();
  if (online) return null;
  return (
    <div
      role="status"
      data-testid="offline-indicator"
      className="fixed bottom-20 start-4 z-40 flex max-w-[calc(100vw-6rem)] items-center gap-2 rounded-full border border-border bg-card px-3 py-2 text-xs font-medium text-foreground shadow-md md:bottom-6 md:start-6"
    >
      <WifiOff className="h-4 w-4 shrink-0 text-status-warning" aria-hidden />
      <span>Hors ligne — les cours déjà consultés et votre saisie restent disponibles.</span>
    </div>
  );
}
