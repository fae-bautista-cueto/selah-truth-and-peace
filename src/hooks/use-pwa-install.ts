import { useCallback, useEffect, useState } from "react";

export interface BeforeInstallPromptEvent extends Event {
  readonly platforms: string[];
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed"; platform: string }>;
}

export const PWA_DISMISSED_AT_KEY = "selah_pwa_dismissed_at";
export const PWA_INSTALLED_KEY = "selah_pwa_installed";
export const PWA_DISMISS_COOLDOWN_MS = 14 * 24 * 60 * 60 * 1000; // 14 days
const PWA_SYNC_EVENT = "selah:pwa-install-sync";

// Module-level session guards prevent re-triggering across route transitions,
// remounts, or environments where localStorage writes are blocked.
let sessionDismissed = false;
let sessionInstalled = false;
let capturedPrompt: BeforeInstallPromptEvent | null = null;
let swRegistered = false;

function readStorage(key: string): string | null {
  if (typeof window === "undefined") return null;
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function writeStorage(key: string, value: string): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // Ignore storage quota or private-mode restrictions; session flags still protect the UI.
  }
}

export function isStandaloneMode(): boolean {
  if (typeof window === "undefined") return false;
  const nav = window.navigator as Navigator & { standalone?: boolean };
  return (
    window.matchMedia("(display-mode: standalone)").matches ||
    window.matchMedia("(display-mode: window-controls-overlay)").matches ||
    nav.standalone === true
  );
}

export function isDismissedPersisted(): boolean {
  if (sessionDismissed) return true;
  const raw = readStorage(PWA_DISMISSED_AT_KEY);
  if (!raw) return false;
  const timestamp = Number(raw);
  if (!Number.isFinite(timestamp)) return false;
  return Date.now() - timestamp < PWA_DISMISS_COOLDOWN_MS;
}

export function isInstalledPersisted(): boolean {
  if (sessionInstalled || isStandaloneMode()) return true;
  return readStorage(PWA_INSTALLED_KEY) === "1";
}

function detectIOS(): boolean {
  if (typeof window === "undefined") return false;
  const ua = window.navigator.userAgent.toLowerCase();
  const isIOSUA = /iphone|ipad|ipod/.test(ua);
  const isIPadOS = window.navigator.platform === "MacIntel" && window.navigator.maxTouchPoints > 1;
  return isIOSUA || isIPadOS;
}

function notifySync(): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new Event(PWA_SYNC_EVENT));
}

export function usePWAInstall() {
  // Keep initial SSR state deterministic to avoid hydration mismatches.
  const [isReady, setIsReady] = useState(false);
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isInstalled, setIsInstalled] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);
  const [isIOS, setIsIOS] = useState(false);

  const dismiss = useCallback(() => {
    sessionDismissed = true;
    capturedPrompt = null;
    writeStorage(PWA_DISMISSED_AT_KEY, String(Date.now()));
    setIsDismissed(true);
    setDeferredPrompt(null);
    notifySync();
  }, []);

  const markInstalled = useCallback(() => {
    sessionInstalled = true;
    capturedPrompt = null;
    writeStorage(PWA_INSTALLED_KEY, "1");
    setIsInstalled(true);
    setDeferredPrompt(null);
    notifySync();
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;

    // Keep Vite dev mode free of service-worker module caching so SSR HTML and client JS
    // never drift out of sync; register the service worker in production builds.
    if (!swRegistered && "serviceWorker" in window.navigator) {
      swRegistered = true;
      if (import.meta.env.DEV) {
        window.navigator.serviceWorker
          .getRegistrations()
          .then((regs) => Promise.all(regs.map((r) => r.unregister())))
          .catch(() => undefined);
        if ("caches" in window) {
          window.caches
            .keys()
            .then((keys) =>
              Promise.all(
                keys
                  .filter((k) => k.startsWith("selah-static"))
                  .map((k) => window.caches.delete(k)),
              ),
            )
            .catch(() => undefined);
        }
      } else {
        window.navigator.serviceWorker
          .register("/sw.js")
          .then((reg) => reg.update().catch(() => undefined))
          .catch(() => {
            swRegistered = false;
          });
      }
    }

    const syncFromEnvironment = () => {
      const installed = isInstalledPersisted();
      const dismissed = isDismissedPersisted();
      setIsInstalled(installed);
      setIsDismissed(dismissed);
      setIsIOS(detectIOS());
      setDeferredPrompt(installed || dismissed ? null : capturedPrompt);
      setIsReady(true);
    };

    syncFromEnvironment();

    const handleBeforeInstallPrompt = (event: Event) => {
      event.preventDefault();
      // Never re-show if already installed or dismissed in this session/cooldown window.
      if (isInstalledPersisted() || isDismissedPersisted()) {
        capturedPrompt = null;
        setDeferredPrompt(null);
        return;
      }
      // Prevent duplicate triggers if a prompt is already captured.
      if (!capturedPrompt) {
        capturedPrompt = event as BeforeInstallPromptEvent;
      }
      setDeferredPrompt(capturedPrompt);
    };

    const handleAppInstalled = () => {
      markInstalled();
    };

    const handleStorage = (event: StorageEvent) => {
      if (event.key === PWA_DISMISSED_AT_KEY || event.key === PWA_INSTALLED_KEY) {
        syncFromEnvironment();
      }
    };

    const standaloneQuery = window.matchMedia("(display-mode: standalone)");
    const handleDisplayModeChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        markInstalled();
      }
    };

    window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
    window.addEventListener("appinstalled", handleAppInstalled);
    window.addEventListener("storage", handleStorage);
    window.addEventListener(PWA_SYNC_EVENT, syncFromEnvironment);
    standaloneQuery.addEventListener("change", handleDisplayModeChange);

    return () => {
      window.removeEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
      window.removeEventListener("appinstalled", handleAppInstalled);
      window.removeEventListener("storage", handleStorage);
      window.removeEventListener(PWA_SYNC_EVENT, syncFromEnvironment);
      standaloneQuery.removeEventListener("change", handleDisplayModeChange);
    };
  }, [markInstalled]);

  const install = useCallback(async (): Promise<"accepted" | "dismissed" | "unavailable"> => {
    const promptEvent = deferredPrompt ?? capturedPrompt;
    if (!promptEvent) return "unavailable";

    // A BeforeInstallPromptEvent can only be invoked once.
    capturedPrompt = null;
    setDeferredPrompt(null);

    try {
      await promptEvent.prompt();
      const { outcome } = await promptEvent.userChoice;
      if (outcome === "accepted") {
        markInstalled();
        return "accepted";
      }
      // Treat cancelling the native browser prompt as a dismissal so we don't nag again.
      dismiss();
      return "dismissed";
    } catch {
      dismiss();
      return "dismissed";
    }
  }, [deferredPrompt, dismiss, markInstalled]);

  const isInstallable = Boolean(deferredPrompt) && !isInstalled && !isDismissed;
  const canShowBanner = isReady && !isInstalled && !isDismissed && (isInstallable || isIOS);

  return {
    canShowBanner,
    isInstallable,
    isInstalled,
    isDismissed,
    isIOS,
    install,
    dismiss,
  };
}
