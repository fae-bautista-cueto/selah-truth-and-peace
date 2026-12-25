import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport, type UIMessage } from "ai";
import { MessageCircle, Send, X, Sparkles, RotateCcw } from "lucide-react";
import ReactMarkdown from "react-markdown";
import { toast } from "sonner";

const STORAGE_KEY = "selah-assistant-messages-v1";

const SUGGESTIONS = [
  "How does Truth Search work?",
  "How does the Prayer Map work?",
  "What is the Prayer Board?",
  "How do Connections work?",
  "Does it work offline?",
];

function loadMessages(): UIMessage[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function AssistantFab() {
  const [open, setOpen] = useState(false);
  const [inputFocused, setInputFocused] = useState(false);
  const [inCtaSection, setInCtaSection] = useState(false);
  const [inWallSection, setInWallSection] = useState(false);
  const hydratedRef = useRef(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [input, setInput] = useState("");

  const transport = useRef(new DefaultChatTransport({ api: "/api/chat" })).current;
  const { messages, sendMessage, status, setMessages } = useChat({
    id: "selah-assistant",
    transport,
    onError: (err) => toast.error(err?.message ?? "The assistant couldn't respond."),
  });

  useEffect(() => {
    const saved = loadMessages();
    if (saved.length > 0) {
      setMessages(saved);
    }
    hydratedRef.current = true;
  }, [setMessages]);

  useEffect(() => {
    if (!hydratedRef.current || typeof window === "undefined") return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
    } catch {
      /* ignore */
    }
  }, [messages]);

  // Hide the FAB when the user focuses any page input (e.g., Truth Search or early-access email)
  useEffect(() => {
    if (typeof window === "undefined") return;

    const isPageInput = (target: EventTarget | null) => {
      if (!(target instanceof HTMLElement)) return false;
      if (panelRef.current?.contains(target)) return false;
      const tag = target.tagName;
      return tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || target.isContentEditable;
    };

    const handleFocusIn = (e: FocusEvent) => {
      if (isPageInput(e.target)) {
        setInputFocused(true);
      }
    };

    const handleFocusOut = () => {
      window.setTimeout(() => {
        setInputFocused(isPageInput(document.activeElement));
      }, 0);
    };

    document.addEventListener("focusin", handleFocusIn);
    document.addEventListener("focusout", handleFocusOut);
    return () => {
      document.removeEventListener("focusin", handleFocusIn);
      document.removeEventListener("focusout", handleFocusOut);
    };
  }, []);

  // Hide the FAB when scrolling into the final CTA section (#waitlist) and compact it over #wall
  useEffect(() => {
    if (typeof window === "undefined" || typeof IntersectionObserver === "undefined") return;

    const waitlistEl = document.getElementById("waitlist");
    const wallEl = document.getElementById("wall");
    const observers: IntersectionObserver[] = [];

    if (waitlistEl) {
      const ctaObserver = new IntersectionObserver(
        ([entry]) => setInCtaSection(entry.isIntersecting),
        { threshold: 0.15 },
      );
      ctaObserver.observe(waitlistEl);
      observers.push(ctaObserver);
    }

    if (wallEl) {
      const wallObserver = new IntersectionObserver(
        ([entry]) => setInWallSection(entry.isIntersecting),
        { threshold: 0.08 },
      );
      wallObserver.observe(wallEl);
      observers.push(wallObserver);
    }

    return () => {
      observers.forEach((obs) => obs.disconnect());
    };
  }, []);

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 150);
  }, [open, messages.length]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, status]);

  const busy = status === "submitted" || status === "streaming";
  const hideFab = !open && (inputFocused || inCtaSection);
  const compactOnMobile = !open && inWallSection;

  async function send(text: string) {
    const t = text.trim();
    if (!t || busy) return;
    setInput("");
    await sendMessage({ text: t });
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        style={{ backgroundImage: "var(--gradient-cta)" }}
        tabIndex={hideFab ? -1 : 0}
        aria-hidden={hideFab || undefined}
        className={`fixed bottom-[calc(0.875rem+env(safe-area-inset-bottom))] right-3 z-40 inline-flex items-center justify-center gap-2 rounded-full bg-primary text-[13px] font-semibold text-white shadow-[0_10px_30px_-6px_oklch(0.55_0.24_295/0.55)] ring-2 ring-background transition-all duration-300 hover:scale-[1.04] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/40 sm:bottom-6 sm:right-6 sm:h-auto sm:w-auto sm:px-5 sm:py-3.5 sm:text-sm ${
          compactOnMobile
            ? "h-11 w-11 px-0 opacity-85 hover:opacity-100"
            : "h-11 w-11 px-0 sm:w-auto"
        } ${
          open ? "w-auto px-4 py-2.5" : ""
        } ${
          hideFab
            ? "pointer-events-none translate-y-3 scale-90 opacity-0"
            : "pointer-events-auto translate-y-0 scale-100 opacity-100"
        }`}
        aria-label={open ? "Close Selah assistant" : "Open Selah assistant"}
      >
        {open ? (
          <X className="h-[18px] w-[18px] shrink-0 drop-shadow" />
        ) : (
          <Sparkles className="h-[18px] w-[18px] shrink-0 drop-shadow" />
        )}
        <span className={open ? "drop-shadow-sm" : "hidden drop-shadow-sm sm:inline"}>
          {open ? "Close" : "Ask Selah"}
        </span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            ref={panelRef}
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.25 }}
            className="fixed bottom-20 right-3 z-50 flex h-[min(560px,calc(100dvh-7rem))] w-[calc(100%-1.5rem)] max-w-[400px] flex-col overflow-hidden rounded-3xl border border-border bg-background shadow-[var(--shadow-elegant)] sm:bottom-24 sm:right-6"
          >
            <div className="flex items-center justify-between border-b border-border bg-[var(--gradient-cta)] px-4 py-3">
              <div className="flex items-center gap-2 text-primary-foreground">
                <MessageCircle className="h-4 w-4" />
                <div>
                  <div className="text-sm font-semibold">Ask Selah</div>
                  <div className="text-[10px] opacity-90">
                    Truth Search · Bible · Prayer Map · Prayer Board · Connections
                  </div>
                </div>
              </div>
              <button
                onClick={() => setMessages([])}
                className="rounded-full p-1.5 text-primary-foreground/80 hover:bg-white/10 hover:text-primary-foreground"
                aria-label="New conversation"
                title="New conversation"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
            </div>

            <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
              {messages.length === 0 && (
                <div className="space-y-3">
                  <p className="text-sm text-foreground/75">
                    Hi — I'm the Selah Guided Way early-access guide. Ask me anything about Truth Search, the Prayer Map, the Prayer Board, Connections, or offline support. I'll keep it short and honest.
                  </p>
                  <div className="space-y-1.5">
                    {SUGGESTIONS.map((s) => (
                      <button
                        key={s}
                        onClick={() => send(s)}
                        className="block w-full rounded-2xl border border-border bg-muted/40 px-3 py-2 text-left text-xs text-foreground/80 transition-colors hover:bg-muted"
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {messages.map((m) => {
                const text = m.parts
                  .map((p) => (p.type === "text" ? p.text : ""))
                  .join("");
                const isUser = m.role === "user";
                return (
                  <div
                    key={m.id}
                    className={`flex ${isUser ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={
                        isUser
                          ? "max-w-[85%] rounded-2xl rounded-br-sm bg-primary px-3 py-2 text-sm text-primary-foreground"
                          : "max-w-[90%] text-sm leading-relaxed text-foreground"
                      }
                    >
                      {isUser ? (
                        text
                      ) : (
                        <div className="prose prose-sm max-w-none [&_p]:my-1.5 [&_strong]:text-foreground">
                          <ReactMarkdown>{text}</ReactMarkdown>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}

              {status === "submitted" && (
                <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <span className="flex gap-1">
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-muted-foreground/60 [animation-delay:0ms]" />
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-muted-foreground/60 [animation-delay:120ms]" />
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-muted-foreground/60 [animation-delay:240ms]" />
                  </span>
                  Thinking…
                </div>
              )}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                send(input);
              }}
              className="border-t border-border bg-background p-3"
            >
              <div className="flex items-end gap-2">
                <textarea
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      send(input);
                    }
                  }}
                  rows={1}
                  placeholder="Type what's on your heart…"
                  className="max-h-24 min-h-[40px] flex-1 resize-none rounded-2xl border border-border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
                />
                <button
                  type="submit"
                  disabled={busy || !input.trim()}
                  className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground transition-opacity disabled:opacity-40"
                  aria-label="Send"
                >
                  <Send className="h-4 w-4" />
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
