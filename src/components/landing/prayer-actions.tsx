import { useState } from "react";
import {
  Heart,
  MessageCircle,
  CalendarCheck,
  Check,
  Share2,
  MessageSquare,
  Send,
  Link as LinkIcon,
  Users,
  BookOpen,
  Bell,
  BellOff,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

type Comment = { author: string; text: string };

const ENCOURAGEMENTS = [
  "Praying for you today. 🙏",
  "You are not alone in this. 💛",
  "Holding you up in hope. ✨",
  "God hears you. 🕊️",
];

const REACTIONS = ["🙏", "💛", "🕊️", "🤝"];

function ActionTip({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <Tooltip delayDuration={150}>
      <TooltipTrigger asChild>{children}</TooltipTrigger>
      <TooltipContent side="top" className="max-w-[220px] text-center text-xs leading-relaxed">
        {label}
      </TooltipContent>
    </Tooltip>
  );
}

export function PrayerActions({ initialPraying = 0 }: { initialPraying?: number }) {
  const [count, setCount] = useState(initialPraying);
  const [prayed, setPrayed] = useState(false);

  const [encouraged, setEncouraged] = useState<string | null>(null);
  const [encourageOpen, setEncourageOpen] = useState(false);

  const [days, setDays] = useState<number | null>(null);
  const [remind, setRemind] = useState(true);
  const [commitOpen, setCommitOpen] = useState(false);

  const [shared, setShared] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);

  const [commentOpen, setCommentOpen] = useState(false);
  const [draft, setDraft] = useState("");
  const [comments, setComments] = useState<Comment[]>([]);

  const [confirm, setConfirm] = useState<string | null>(null);

  function flash(message: string) {
    setConfirm(message);
    window.setTimeout(() => setConfirm((c) => (c === message ? null : c)), 2600);
  }

  function postComment(e: React.FormEvent) {
    e.preventDefault();
    if (!draft.trim()) return;
    setComments((c) => [...c, { author: "You", text: draft.trim() }]);
    setDraft("");
    flash("Comment posted");
  }

  return (
    <TooltipProvider>
      <div className="mt-4">
        <div className="flex flex-wrap items-center gap-2">
          {/* PRAY — one tap, joins the public count */}
          <ActionTip label="One tap adds you to the public count of people praying for this request.">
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
                animate={prayed ? { scale: [1, 1.35, 1] } : { scale: 1 }}
                transition={{ duration: 0.45 }}
                className="inline-flex"
              >
                <Heart className={`h-3.5 w-3.5 ${prayed ? "fill-current" : ""}`} />
              </motion.span>
              {prayed ? "Praying" : "Pray"} ·{" "}
              <motion.span
                key={count}
                initial={prayed ? { scale: 1.4 } : false}
                animate={{ scale: 1 }}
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
          </ActionTip>

          {/* ENCOURAGE — send a short pre-written note or reaction */}
          <Popover open={encourageOpen} onOpenChange={setEncourageOpen}>
            <ActionTip label="Send a short pre-written note or reaction to the poster. No private chat opens.">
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
            </ActionTip>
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
            </PopoverContent>
          </Popover>

          {/* COMMIT — add to your own prayer list for N days */}
          <Popover open={commitOpen} onOpenChange={setCommitOpen}>
            <ActionTip label="Add this request to your own prayer list for a set number of days, with an optional daily reminder.">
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
            </ActionTip>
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
            </PopoverContent>
          </Popover>

          {/* SHARE */}
          <Popover open={shareOpen} onOpenChange={setShareOpen}>
            <ActionTip label="Share this request so more people can pray for it.">
              <PopoverTrigger asChild>
                <button
                  className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-all duration-200 active:scale-95 ${
                    shared
                      ? "bg-journal text-white shadow-[var(--shadow-soft)]"
                      : "bg-foreground/5 text-foreground hover:bg-foreground/10"
                  }`}
                >
                  {shared ? <Check className="h-3.5 w-3.5" /> : <Share2 className="h-3.5 w-3.5" />}
                  {shared ? "Shared" : "Share"}
                </button>
              </PopoverTrigger>
            </ActionTip>
            <PopoverContent className="w-64 p-2" align="start">
              {[
                { icon: LinkIcon, label: "Copy link" },
                { icon: Users, label: "Share with a friend" },
                { icon: BookOpen, label: "Share verse with note" },
              ].map(({ icon: Icon, label }) => (
                <button
                  key={label}
                  onClick={() => {
                    setShared(true);
                    setShareOpen(false);
                    flash(`${label} — done`);
                  }}
                  className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm hover:bg-muted"
                >
                  <Icon className="h-3.5 w-3.5 text-muted-foreground" />
                  {label}
                </button>
              ))}
            </PopoverContent>
          </Popover>

          {/* COMMENT */}
          <ActionTip label="Leave a public word of hope on this request.">
            <button
              onClick={() => setCommentOpen((o) => !o)}
              className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-all duration-200 active:scale-95 ${
                commentOpen || comments.length
                  ? "bg-primary/10 text-primary"
                  : "bg-foreground/5 text-foreground hover:bg-foreground/10"
              }`}
            >
              <MessageSquare className="h-3.5 w-3.5" />
              Comment{comments.length ? ` · ${comments.length}` : ""}
            </button>
          </ActionTip>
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

        <AnimatePresence>
          {(commentOpen || comments.length > 0) && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden"
            >
              {comments.length > 0 && (
                <ul className="mt-3 space-y-2">
                  {comments.map((c, i) => (
                    <li key={i} className="rounded-2xl bg-muted/60 px-3 py-2 text-xs">
                      <span className="font-medium text-foreground/80">{c.author}</span>
                      <span className="ml-1.5 text-foreground/70">{c.text}</span>
                    </li>
                  ))}
                </ul>
              )}
              {commentOpen && (
                <form onSubmit={postComment} className="mt-3 flex gap-2">
                  <input
                    type="text"
                    value={draft}
                    onChange={(e) => setDraft(e.target.value)}
                    placeholder="Write a kind word…"
                    className="h-9 flex-1 rounded-full border border-border bg-background/70 px-3 text-xs focus:outline-none focus:ring-2 focus:ring-primary/30"
                  />
                  <button
                    type="submit"
                    className="inline-flex h-9 items-center gap-1 rounded-full bg-primary px-3 text-xs font-medium text-primary-foreground"
                  >
                    <Send className="h-3 w-3" />
                    Post
                  </button>
                </form>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </TooltipProvider>
  );
}
