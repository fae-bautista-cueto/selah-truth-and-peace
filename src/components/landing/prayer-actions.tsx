import { useEffect, useRef, useState } from "react";
import {
  Heart,
  MessageCircle,
  CalendarCheck,
  Check,
  Handshake,
  Clock,
  ShieldCheck,
  Lock,
  Bell,
  BellOff,
  ArrowRight,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

function EarlyAccessNudge({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <p className="mt-2.5 border-t border-border/70 pt-2 text-[11px] leading-snug text-muted-foreground">
      Want to save this or pray with real people?{" "}
      <a
        href="#waitlist"
        onClick={(e) => {
          onNavigate?.();
          const target = document.getElementById("waitlist");
          if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: "smooth", block: "start" });
          }
        }}
        className="inline-flex items-center gap-0.5 font-medium text-primary hover:underline underline-offset-4"
      >
        Join early access <ArrowRight className="h-3 w-3" aria-hidden />
      </a>
    </p>
  );
}

const ENCOURAGEMENTS = [
  "Praying for you today. 🙏",
  "You are not alone in this. 💛",
  "Holding you up in hope. ✨",
  "God hears you. 🕊️",
];

const REACTIONS = ["🙏", "💛", "🕊️", "🤝"];

type ConnectState = "idle" | "requested" | "matched";

export function PrayerActions({
  initialPraying = 0,
  openToConnect = false,
}: {
  initialPraying?: number;
  /** Set by the original poster only. When off, no connection path exists at all. */
  openToConnect?: boolean;
}) {
  const [count, setCount] = useState(initialPraying);
  const [prayed, setPrayed] = useState(false);

  const [encouraged, setEncouraged] = useState<string | null>(null);
  const [encourageOpen, setEncourageOpen] = useState(false);

  const [days, setDays] = useState<number | null>(null);
  const [remind, setRemind] = useState(true);
  const [commitOpen, setCommitOpen] = useState(false);

  const [connect, setConnect] = useState<ConnectState>("idle");
  const [connectOpen, setConnectOpen] = useState(false);

  const [confirm, setConfirm] = useState<string | null>(null);
  const timers = useRef<number[]>([]);

  useEffect(() => () => timers.current.forEach((t) => window.clearTimeout(t)), []);

  function flash(message: string) {
    setConfirm(message);
    timers.current.push(
      window.setTimeout(() => setConfirm((c) => (c === message ? null : c)), 2600),
    );
  }

  function requestConnect() {
    if (connect !== "idle") return;
    setConnect("requested");
    setConnectOpen(false);
    flash("Request sent — they decide if it goes further");
    // Demo only: shows what a mutual opt-in looks like once the poster accepts.
    timers.current.push(
      window.setTimeout(() => {
        setConnect("matched");
        flash("Both opted in — moved to your Connections");
      }, 3200),
    );
  }

  return (
    <div className="mt-4">
      <div className="flex flex-wrap items-center gap-2">
        {/* PRAY — one tap, joins the public count */}
        <button
          aria-pressed={prayed}
          onClick={() => {
            if (prayed) return;
            setCount((c) => c + 1);
            setPrayed(true);
            flash("You joined the people praying for this");
          }}
          className={`relative flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-all duration-200 active:scale-95 ${
            prayed
              ? "bg-prayer text-white shadow-[var(--shadow-soft)]"
              : "bg-foreground/5 text-foreground hover:bg-foreground/10"
          }`}
        >
          <motion.span
            animate={prayed ? { scale: [1, 1.35, 1] } : undefined}
            transition={{ duration: 0.45 }}
            className="inline-flex"
          >
            <Heart className={`h-3.5 w-3.5 ${prayed ? "fill-current" : ""}`} />
          </motion.span>
          {prayed ? "Praying" : "Pray"} ·{" "}
          <motion.span
            key={count}
            initial={prayed ? { scale: 1.4 } : false}
            animate={prayed ? { scale: 1 } : undefined}
            transition={{ type: "spring", stiffness: 320, damping: 14 }}
            className="inline-block tabular-nums"
          >
            {count}
          </motion.span>
          <AnimatePresence>
            {prayed && (
              <motion.span
                key="plus-one"
                initial={{ opacity: 1, y: 0, scale: 0.9 }}
                animate={{ opacity: 0, y: -28, scale: 1.1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.9, ease: "easeOut" }}
                className="pointer-events-none absolute -top-1 right-2 text-[11px] font-semibold text-prayer"
              >
                +1
              </motion.span>
            )}
          </AnimatePresence>
        </button>

        {/* ENCOURAGE — send a short pre-written note or reaction */}
        <Popover open={encourageOpen} onOpenChange={setEncourageOpen}>
          <PopoverTrigger asChild>
            <button
              className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-all duration-200 active:scale-95 ${
                encouraged
                  ? "bg-truth text-white shadow-[var(--shadow-soft)]"
                  : "bg-foreground/5 text-foreground hover:bg-foreground/10"
              }`}
            >
              {encouraged ? (
                <Check className="h-3.5 w-3.5" />
              ) : (
                <MessageCircle className="h-3.5 w-3.5" />
              )}
              {encouraged ? "Encouraged" : "Encourage"}
            </button>
          </PopoverTrigger>
          <PopoverContent className="w-72 p-3" align="start">
            <div className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              Send encouragement
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-foreground/70">
              A short note goes to the poster. It stays one-way — no private conversation opens.
            </p>
            <div className="mt-3 space-y-1.5">
              {ENCOURAGEMENTS.map((note) => (
                <button
                  key={note}
                  onClick={() => {
                    setEncouraged(note);
                    setEncourageOpen(false);
                    flash("Encouragement sent");
                  }}
                  className="w-full rounded-lg border border-border bg-background px-3 py-2 text-left text-sm transition-colors hover:border-truth hover:bg-truth/10"
                >
                  {note}
                </button>
              ))}
            </div>
            <div className="mt-3 flex items-center gap-2">
              <span className="text-xs text-muted-foreground">Or react:</span>
              {REACTIONS.map((r) => (
                <button
                  key={r}
                  aria-label={`React with ${r}`}
                  onClick={() => {
                    setEncouraged(r);
                    setEncourageOpen(false);
                    flash(`Reaction ${r} sent`);
                  }}
                  className="rounded-full px-1.5 py-1 text-base transition-transform hover:scale-125"
                >
                  {r}
                </button>
              ))}
            </div>
            <EarlyAccessNudge onNavigate={() => setEncourageOpen(false)} />
          </PopoverContent>
        </Popover>

        {/* COMMIT — add to your own prayer list for N days */}
        <Popover open={commitOpen} onOpenChange={setCommitOpen}>
          <PopoverTrigger asChild>
            <button
              className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-all duration-200 active:scale-95 ${
                days
                  ? "bg-success text-white shadow-[var(--shadow-soft)]"
                  : "bg-foreground/5 text-foreground hover:bg-foreground/10"
              }`}
            >
              {days ? <Check className="h-3.5 w-3.5" /> : <CalendarCheck className="h-3.5 w-3.5" />}
              {days ? `On your list · ${days}d` : "Commit"}
            </button>
          </PopoverTrigger>
          <PopoverContent className="w-64 p-3" align="start">
            <div className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              Commit to pray
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-foreground/70">
              Saves this request to your own prayer list for the days you choose.
            </p>
            <div className="mt-3 grid grid-cols-3 gap-2">
              {[1, 3, 7].map((d) => (
                <button
                  key={d}
                  onClick={() => {
                    setDays(d);
                    setCommitOpen(false);
                    flash(
                      remind
                        ? `Added to your list for ${d} day${d > 1 ? "s" : ""} · reminders on`
                        : `Added to your list for ${d} day${d > 1 ? "s" : ""}`,
                    );
                  }}
                  className="rounded-lg border border-border bg-background px-3 py-2 text-sm font-medium transition-colors hover:border-success hover:bg-success/10 hover:text-success"
                >
                  {d}d
                </button>
              ))}
            </div>
            <button
              onClick={() => setRemind((r) => !r)}
              aria-pressed={remind}
              className="mt-3 flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-xs text-foreground/80 transition-colors hover:bg-muted"
            >
              {remind ? (
                <Bell className="h-3.5 w-3.5 text-success" />
              ) : (
                <BellOff className="h-3.5 w-3.5 text-muted-foreground" />
              )}
              Daily reminder {remind ? "on" : "off"}
            </button>
            <EarlyAccessNudge onNavigate={() => setCommitOpen(false)} />
          </PopoverContent>
        </Popover>

        {/* CONNECT — only exists when the poster opted in. Mutual, one-tap, no messaging. */}
        {openToConnect && (
          <Popover open={connectOpen} onOpenChange={setConnectOpen}>
            <PopoverTrigger asChild>
              <button
                disabled={connect !== "idle"}
                className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-all duration-200 active:scale-95 disabled:cursor-default disabled:active:scale-100 ${
                  connect === "matched"
                    ? "bg-journal text-white shadow-[var(--shadow-soft)]"
                    : connect === "requested"
                      ? "bg-journal/15 text-journal"
                      : "border border-journal/35 bg-journal/10 text-journal hover:bg-journal/20"
                }`}
              >
                {connect === "matched" ? (
                  <Handshake className="h-3.5 w-3.5" />
                ) : connect === "requested" ? (
                  <Clock className="h-3.5 w-3.5" />
                ) : (
                  <Handshake className="h-3.5 w-3.5" />
                )}
                {connect === "matched"
                  ? "Connected"
                  : connect === "requested"
                    ? "Request pending"
                    : "Open to connecting"}
              </button>
            </PopoverTrigger>
            <PopoverContent className="w-72 p-3" align="start">
              <div className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Request to connect
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-foreground/70">
                This person marked their request <span className="font-medium text-foreground/85">open to connecting</span>.
                One tap sends a request — not a message. Nothing opens unless they opt in too.
              </p>
              <ul className="mt-3 space-y-1.5 text-[11px] text-foreground/70">
                <li className="flex items-start gap-1.5">
                  <ShieldCheck className="mt-0.5 h-3 w-3 shrink-0 text-journal" />
                  Both sides must opt in — no one can be messaged directly.
                </li>
                <li className="flex items-start gap-1.5">
                  <Lock className="mt-0.5 h-3 w-3 shrink-0 text-journal" />
                  If matched, it moves to Connections, away from the Prayer Board.
                </li>
              </ul>
              <button
                onClick={requestConnect}
                className="mt-3 w-full rounded-full bg-journal px-3 py-2 text-xs font-medium text-white transition-transform hover:scale-[1.01] active:scale-95"
              >
                Send connection request
              </button>
              <p className="mt-2 text-center text-[10px] text-muted-foreground">
                You stay anonymous on the Prayer Board either way.
              </p>
              <EarlyAccessNudge onNavigate={() => setConnectOpen(false)} />
            </PopoverContent>
          </Popover>
        )}
      </div>

      {/* Inline confirmation */}
      <AnimatePresence>
        {confirm && (
          <motion.p
            key={confirm}
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            role="status"
            className="mt-2.5 inline-flex items-center gap-1.5 rounded-full bg-success/10 px-2.5 py-1 text-[11px] font-medium text-success"
          >
            <Check className="h-3 w-3" />
            {confirm}
          </motion.p>
        )}
      </AnimatePresence>

      {encouraged && !confirm && (
        <p className="mt-2.5 text-[11px] text-muted-foreground">
          You sent: <span className="text-foreground/80">{encouraged}</span>
        </p>
      )}

      {connect === "matched" && !confirm && (
        <p className="mt-2.5 inline-flex items-center gap-1.5 rounded-full bg-journal/10 px-2.5 py-1 text-[11px] font-medium text-journal">
          <Lock className="h-3 w-3" />
          Continues in Connections — nothing shows on the Prayer Board
        </p>
      )}

      {(prayed || Boolean(encouraged) || Boolean(days) || connect !== "idle") && (
        <EarlyAccessNudge />
      )}
    </div>
  );
}
