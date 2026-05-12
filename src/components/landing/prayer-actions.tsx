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
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

type Comment = { author: string; text: string };

export function PrayerActions({ initialPraying = 0 }: { initialPraying?: number }) {
  const [count, setCount] = useState(initialPraying);
  const [prayed, setPrayed] = useState(false);
  const [encouraged, setEncouraged] = useState(false);
  const [days, setDays] = useState<number | null>(null);
  const [commitOpen, setCommitOpen] = useState(false);

  const [shared, setShared] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);

  const [commentOpen, setCommentOpen] = useState(false);
  const [draft, setDraft] = useState("");
  const [comments, setComments] = useState<Comment[]>([]);

  function postComment(e: React.FormEvent) {
    e.preventDefault();
    if (!draft.trim()) return;
    setComments((c) => [...c, { author: "You", text: draft.trim() }]);
    setDraft("");
  }

  return (
    <div className="mt-4">
      <div className="flex flex-wrap items-center gap-2">
        <button
          onClick={() => {
            if (!prayed) {
              setCount((c) => c + 1);
              setPrayed(true);
            }
          }}
          className={`relative flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
            prayed
              ? "bg-prayer text-white"
              : "bg-foreground/5 text-foreground hover:bg-foreground/10"
          }`}
        >
          <Heart className={`h-3.5 w-3.5 ${prayed ? "fill-current" : ""}`} />
          Pray ·{" "}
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

        <button
          onClick={() => setEncouraged((e) => !e)}
          className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
            encouraged
              ? "bg-truth/15 text-truth"
              : "bg-foreground/5 text-foreground hover:bg-foreground/10"
          }`}
        >
          <MessageCircle className="h-3.5 w-3.5" />
          Encourage
        </button>

        <Popover open={commitOpen} onOpenChange={setCommitOpen}>
          <PopoverTrigger asChild>
            <button
              className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                days
                  ? "bg-success/15 text-success"
                  : "bg-foreground/5 text-foreground hover:bg-foreground/10"
              }`}
            >
              {days ? <Check className="h-3.5 w-3.5" /> : <CalendarCheck className="h-3.5 w-3.5" />}
              {days ? `Committed · ${days}d` : "Commit"}
            </button>
          </PopoverTrigger>
          <PopoverContent className="w-60 p-3" align="start">
            <div className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              Commit to pray
            </div>
            <p className="mt-1.5 text-sm text-foreground/80">For how many days?</p>
            <div className="mt-3 grid grid-cols-3 gap-2">
              {[1, 3, 7].map((d) => (
                <button
                  key={d}
                  onClick={() => {
                    setDays(d);
                    setCommitOpen(false);
                  }}
                  className="rounded-lg border border-border bg-background px-3 py-2 text-sm font-medium hover:border-success hover:bg-success/10 hover:text-success"
                >
                  {d}d
                </button>
              ))}
            </div>
          </PopoverContent>
        </Popover>

        <Popover open={shareOpen} onOpenChange={setShareOpen}>
          <PopoverTrigger asChild>
            <button
              className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                shared
                  ? "bg-journal/15 text-journal"
                  : "bg-foreground/5 text-foreground hover:bg-foreground/10"
              }`}
            >
              {shared ? <Check className="h-3.5 w-3.5" /> : <Share2 className="h-3.5 w-3.5" />}
              {shared ? "Shared" : "Share"}
            </button>
          </PopoverTrigger>
          <PopoverContent className="w-64 p-2" align="start">
            {[
              { icon: LinkIcon, label: "Copy link" },
              { icon: Users, label: "Share to a circle" },
              { icon: BookOpen, label: "Share verse with note" },
            ].map(({ icon: Icon, label }) => (
              <button
                key={label}
                onClick={() => {
                  setShared(true);
                  setShareOpen(false);
                }}
                className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm hover:bg-muted"
              >
                <Icon className="h-3.5 w-3.5 text-muted-foreground" />
                {label}
              </button>
            ))}
          </PopoverContent>
        </Popover>

        <button
          onClick={() => setCommentOpen((o) => !o)}
          className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
            commentOpen || comments.length
              ? "bg-primary/10 text-primary"
              : "bg-foreground/5 text-foreground hover:bg-foreground/10"
          }`}
        >
          <MessageSquare className="h-3.5 w-3.5" />
          Comment{comments.length ? ` · ${comments.length}` : ""}
        </button>
      </div>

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
  );
}
