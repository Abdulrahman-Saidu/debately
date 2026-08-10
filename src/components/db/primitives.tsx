import type { ReactNode } from "react";
import { Check, X, TriangleAlert, TrendingUp, TrendingDown, Minus } from "lucide-react";
import { cn } from "@/lib/utils";
import { teamStyles, type SlotId } from "@/lib/teams";

/* ---------------- TeamTag ---------------- */
export function TeamTag({ slot, size = 24 }: { slot: SlotId; size?: number }) {
  const t = teamStyles(slot);
  return (
    <span
      className={cn(
        "inline-grid shrink-0 place-items-center rounded-full text-[12px] font-bold text-canvas",
        t.bg,
      )}
      style={{ width: size, height: size }}
      aria-label={`${t.label} — slot ${slot}`}
    >
      {slot}
    </span>
  );
}

/* ---------------- RatingChip ---------------- */
export function RatingChip({
  rating,
  delta,
  className,
}: {
  rating?: number;
  delta?: number;
  className?: string;
}) {
  const hasDelta = typeof delta === "number";
  const up = (delta ?? 0) > 0;
  const flat = (delta ?? 0) === 0;
  const Icon = flat ? Minus : up ? TrendingUp : TrendingDown;
  return (
    <span
      className={cn(
        "tabular inline-flex items-center gap-1 rounded-full bg-elevated px-3 py-1 text-[12px] font-semibold",
        hasDelta && !flat && (up ? "text-success" : "text-danger"),
        hasDelta && flat && "text-muted-foreground",
        className,
      )}
    >
      {typeof rating === "number" && <span className="text-foreground">{rating}</span>}
      {hasDelta && (
        <span className="inline-flex items-center gap-0.5">
          <Icon className="size-3.5" aria-hidden />
          {flat ? "±0" : `${up ? "▲ +" : "▼ −"}${Math.abs(delta!)}`}
        </span>
      )}
    </span>
  );
}

/* ---------------- VerdictBadge ---------------- */
const VERDICTS = {
  fact: { label: "Fact", Icon: Check, cls: "text-success bg-success/12 border-success/40" },
  false: { label: "False", Icon: X, cls: "text-danger bg-danger/12 border-danger/40" },
  fallacy: { label: "Fallacy", Icon: TriangleAlert, cls: "text-warning bg-warning/12 border-warning/40" },
} as const;

export function VerdictBadge({ kind }: { kind: keyof typeof VERDICTS }) {
  const v = VERDICTS[kind];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-sm border px-2 py-1 text-[12px] font-semibold",
        v.cls,
      )}
    >
      <v.Icon className="size-3.5" aria-hidden />
      {v.label}
    </span>
  );
}

/* ---------------- LiveBadge ---------------- */
export function LiveBadge({ viewers }: { viewers?: number }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-sm bg-canvas/80 px-2 py-1 text-[12px] font-semibold text-foreground">
      <span className="size-2 rounded-full bg-live animate-[live-pulse_1s_ease-in-out_infinite]" aria-hidden />
      LIVE
      {typeof viewers === "number" && (
        <span className="tabular text-subtle">{viewers.toLocaleString()}</span>
      )}
    </span>
  );
}

/* ---------------- ComingSoonRibbon ---------------- */
export function ComingSoonRibbon() {
  return (
    <span className="pointer-events-none absolute -right-10 top-4 z-10 rotate-45 bg-elevated px-10 py-1 text-[12px] font-semibold text-subtle shadow-sm">
      Coming Soon
    </span>
  );
}

/* ---------------- EmptyState ---------------- */
export function EmptyState({
  icon,
  title,
  body,
  action,
}: {
  icon: ReactNode;
  title: string;
  body: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-col items-center gap-4 rounded-lg border border-border bg-surface px-6 py-12 text-center">
      <div className="grid size-16 place-items-center rounded-full bg-elevated text-brand-text">
        {icon}
      </div>
      <h3 className="text-[20px]/7 font-semibold">{title}</h3>
      <p className="max-w-sm text-[14px] text-muted-foreground">{body}</p>
      {action}
    </div>
  );
}

/* ---------------- Panel ---------------- */
export function Panel({
  children,
  className,
  locked,
}: {
  children: ReactNode;
  className?: string;
  locked?: boolean;
}) {
  return (
    <section
      className={cn(
        "relative overflow-hidden rounded-lg border border-border bg-surface",
        locked && "opacity-60",
        className,
      )}
    >
      {locked && <ComingSoonRibbon />}
      {children}
    </section>
  );
}

/* ---------------- Sparkline ---------------- */
export function Sparkline({ points, color = "var(--primary-300)" }: { points: number[]; color?: string }) {
  const max = Math.max(...points);
  const min = Math.min(...points);
  const span = max - min || 1;
  const d = points
    .map((p, i) => `${(i / (points.length - 1)) * 100},${28 - ((p - min) / span) * 24}`)
    .join(" ");
  return (
    <svg viewBox="0 0 100 28" preserveAspectRatio="none" className="h-7 w-full" aria-hidden>
      <polyline points={d} fill="none" stroke={color} strokeWidth="2" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}
