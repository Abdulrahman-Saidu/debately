import { useEffect, useRef, useState } from "react";
import { Mic, MicOff } from "lucide-react";
import { cn } from "@/lib/utils";
import { teamStyles, type SlotId } from "@/lib/teams";

/**
 * Shared mic-timer behaviour. Used identically by 1v1 and team layouts.
 * Urgency at <=10s: stroke -> danger, pulse, numeric scales 16px -> 40px linearly,
 * and the mic icon changes shape (never colour alone).
 */
export function useMicTimer(seconds: number, active: boolean) {
  const [left, setLeft] = useState(seconds);
  const startRef = useRef(seconds);

  useEffect(() => {
    if (!active) {
      setLeft(startRef.current);
      return;
    }
    const id = setInterval(() => setLeft((l) => (l > 0 ? l - 1 : 0)), 1000);
    return () => clearInterval(id);
  }, [active]);

  const urgent = left <= 10;
  const expired = left === 0;
  const fontSize = urgent ? 16 + ((10 - left) / 10) * 24 : 16;
  return { left, urgent, expired, fontSize, progress: left / startRef.current };
}

export function TimerRing({
  slot,
  seconds,
  active,
  size = 128,
  children,
}: {
  slot: SlotId;
  seconds: number;
  active: boolean;
  size?: number;
  children?: React.ReactNode;
}) {
  const { left, urgent, expired, fontSize, progress } = useMicTimer(seconds, active);
  const t = teamStyles(slot);
  const r = size / 2 - 6;
  const c = 2 * Math.PI * r;
  const stroke = expired || urgent ? "var(--danger)" : active ? t.stroke : "var(--primary-300)";
  const MicIcon = expired ? MicOff : Mic;

  return (
    <div className="relative grid place-items-center" style={{ width: size, height: size }}>
      <svg
        width={size}
        height={size}
        className={cn("absolute inset-0 -rotate-90", urgent && active && "animate-[live-pulse_1s_ease-in-out_infinite]")}
        aria-hidden
      >
        <circle cx={size / 2} cy={size / 2} r={r} stroke="var(--border-strong)" strokeWidth="4" fill="none" />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          stroke={stroke}
          strokeWidth="4"
          fill="none"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - (active ? progress : 1))}
          style={{ transition: "stroke-dashoffset 1s linear, stroke 250ms ease-in-out" }}
        />
      </svg>
      {children}
      <span
        className={cn(
          "tabular absolute -bottom-2 rounded-full bg-canvas px-2 font-semibold",
          expired || urgent ? "text-danger" : "text-foreground",
        )}
        style={{ fontSize: active ? fontSize : 16 }}
        aria-live={urgent ? "polite" : "off"}
      >
        <MicIcon className="mr-1 inline size-4" aria-hidden />
        {expired ? "Muted" : `0:${String(left).padStart(2, "0")}`}
      </span>
    </div>
  );
}
