import { useEffect, useState } from "react";
import { WifiOff, X } from "lucide-react";

function useOnlineStatus(): boolean {
  // Default to true during SSR to keep initial hydration consistent.
  const [isOnline, setIsOnline] = useState(true);

  useEffect(() => {
    if (typeof window === "undefined") return;

    setIsOnline(window.navigator.onLine);

    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  return isOnline;
}

export function OfflineIndicator() {
  const isOnline = useOnlineStatus();
  const [dismissed, setDismissed] = useState(false);

  // Reset dismissal whenever the connection comes back online so future drops still notify.
  useEffect(() => {
    if (isOnline) {
      setDismissed(false);
    }
  }, [isOnline]);

  if (isOnline || dismissed) {
    return null;
  }

  return (
    <div
      role="status"
      aria-live="polite"
      className="pointer-events-none fixed inset-x-3 top-20 z-30 flex justify-center"
    >
      <div className="pointer-events-auto inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-950/90 pl-3.5 pr-1 text-xs font-medium text-amber-100 shadow-lg backdrop-blur">
        <WifiOff className="h-3.5 w-3.5 shrink-0 text-amber-300" aria-hidden="true" />
        <span>You&rsquo;re offline — showing cached content.</span>
        <button
          type="button"
          onClick={() => setDismissed(true)}
          aria-label="Dismiss offline notice"
          className="inline-flex h-11 w-11 min-h-[44px] min-w-[44px] items-center justify-center rounded-full text-amber-200 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
        >
          <X className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
