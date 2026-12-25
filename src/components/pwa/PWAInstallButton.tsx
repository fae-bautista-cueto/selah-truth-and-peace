import { useState } from "react";
import { useRouterState } from "@tanstack/react-router";
import { Download, Share, Sparkles, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { usePWAInstall } from "@/hooks/use-pwa-install";

interface PWAInstallButtonProps {
  /** Optional list of route prefixes where the install banner should stay hidden. */
  excludedRoutes?: string[];
}

export function PWAInstallButton({ excludedRoutes = [] }: PWAInstallButtonProps) {
  const { canShowBanner, isInstallable, isIOS, install, dismiss } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);
  const [installing, setInstalling] = useState(false);

  const pathname = useRouterState({
    select: (state) => state.location.pathname,
  });

  const isExcludedRoute = excludedRoutes.some((prefix) => pathname.startsWith(prefix));

  if (!canShowBanner || isExcludedRoute) {
    return null;
  }

  async function handleInstallClick() {
    if (isInstallable) {
      setInstalling(true);
      try {
        await install();
      } finally {
        setInstalling(false);
      }
      return;
    }

    if (isIOS) {
      setShowIOSGuide((open) => !open);
    }
  }

  return (
    <div
      role="region"
      aria-label="Install Selah app"
      className="pointer-events-none fixed inset-x-3 bottom-20 z-30 pb-[env(safe-area-inset-bottom)] sm:inset-x-auto sm:bottom-6 sm:left-6 sm:w-full sm:max-w-sm"
    >
      <div className="pointer-events-auto relative overflow-hidden rounded-2xl border border-border/80 bg-background/95 p-4 text-foreground shadow-[var(--shadow-elegant)] backdrop-blur-md">
        <div className="flex items-start gap-3">
          <span
            aria-hidden="true"
            className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-primary to-prayer text-primary-foreground shadow-sm"
          >
            <Sparkles className="h-4 w-4" />
          </span>

          <div className="min-w-0 flex-1 pr-2">
            <p className="text-sm font-semibold leading-snug text-foreground">Install Selah</p>
            <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
              {isInstallable
                ? "Add Selah to your home screen for quick, distraction-free access."
                : "Add Selah to your iPhone or iPad home screen from Safari."}
            </p>
          </div>

          <button
            type="button"
            onClick={dismiss}
            aria-label="Dismiss install banner"
            className="-mr-2 -mt-2 inline-flex h-11 w-11 min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {showIOSGuide && isIOS && !isInstallable && (
          <div className="mt-3 rounded-xl border border-border bg-muted/50 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
            <p className="flex items-center gap-1.5 font-medium text-foreground">
              <Share className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
              How to install on iOS Safari
            </p>
            <ol className="mt-1.5 list-decimal space-y-1 pl-4">
              <li>
                Tap the <span className="font-medium text-foreground">Share</span> button in
                Safari&rsquo;s toolbar.
              </li>
              <li>
                Scroll down and tap{" "}
                <span className="font-medium text-foreground">Add to Home Screen</span>.
              </li>
            </ol>
          </div>
        )}

        <div className="mt-3 flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={dismiss}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full px-4 text-xs font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            Not now
          </button>
          <Button
            type="button"
            onClick={handleInstallClick}
            disabled={installing}
            className="min-h-[44px] rounded-full px-4 text-xs font-medium shadow-[var(--shadow-soft)]"
          >
            <Download className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
            {isInstallable
              ? installing
                ? "Opening…"
                : "Install"
              : showIOSGuide
                ? "Hide steps"
                : "How to install"}
          </Button>
        </div>
      </div>
    </div>
  );
}
