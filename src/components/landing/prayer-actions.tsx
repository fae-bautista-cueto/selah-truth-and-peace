import { useState } from "react";
import { Heart, MessageCircle, CalendarCheck, Check } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

export function PrayerActions({ initialPraying = 0 }: { initialPraying?: number }) {
  const [count, setCount] = useState(initialPraying);
  const [prayed, setPrayed] = useState(false);
  const [encouraged, setEncouraged] = useState(false);
  const [days, setDays] = useState<number | null>(null);
  const [open, setOpen] = useState(false);

  return (
    <div className="mt-4 flex flex-wrap items-center gap-2">
      <button
        onClick={() => {
          if (!prayed) {
            setCount((c) => c + 1);
            setPrayed(true);
          }
        }}
        className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
          prayed
            ? "bg-prayer text-primary-foreground"
            : "bg-foreground/5 text-foreground hover:bg-foreground/10"
        }`}
      >
        <Heart className={`h-3.5 w-3.5 ${prayed ? "fill-current" : ""}`} />
        Pray · {count}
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

      <Popover open={open} onOpenChange={setOpen}>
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
                onClick={() => { setDays(d); setOpen(false); }}
                className="rounded-lg border border-border bg-background px-3 py-2 text-sm font-medium hover:border-success hover:bg-success/10 hover:text-success"
              >
                {d}d
              </button>
            ))}
          </div>
        </PopoverContent>
      </Popover>
    </div>
  );
}
