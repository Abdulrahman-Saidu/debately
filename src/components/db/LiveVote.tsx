import { useState } from "react";
import { Check, EyeOff } from "lucide-react";
import { Panel, TeamTag } from "@/components/db/primitives";
import { teamStyles, type SlotId } from "@/lib/teams";
import { cn } from "@/lib/utils";

/**
 * Voting is OPEN while the debate runs, but the tally stays hidden
 * until speaking time ends — no one sees who is winning mid-debate.
 */
export function LiveVotePanel({
  options,
  totalVotes,
  className = "",
}: {
  options: { slot: SlotId; label: string }[];
  totalVotes: number;
  className?: string;
}) {
  const [voted, setVoted] = useState<SlotId | null>(null);

  return (
    <Panel className={className}>
      <div className="flex flex-wrap items-center gap-2 border-b border-border p-4">
        <span className="inline-flex items-center gap-2 rounded-full bg-success/15 px-3 py-1 text-[12px] font-bold uppercase tracking-wide text-success">
          <span className="size-2 rounded-full bg-success animate-[live-pulse_1s_ease-in-out_infinite]" />
          Voting open
        </span>
        <span className="tabular ml-auto text-[12px] font-semibold text-muted-foreground">
          {totalVotes.toLocaleString()} votes cast
        </span>
      </div>

      <div className="flex flex-col gap-3 p-4">
        {options.map((o) => {
          const t = teamStyles(o.slot);
          const chosen = voted === o.slot;
          return (
            <button
              key={o.slot}
              onClick={() => setVoted(o.slot)}
              aria-pressed={chosen}
              className={cn(
                "flex min-h-11 w-full items-center gap-3 rounded-md border px-3 py-3 text-left transition-colors duration-150",
                chosen
                  ? cn("border-transparent", t.softBg, t.border, "border")
                  : "border-border hover:bg-elevated",
                voted && !chosen && "opacity-60",
              )}
            >
              <TeamTag slot={o.slot} size={28} />
              <span className="flex-1 text-[15px] font-semibold text-foreground">{o.label}</span>
              {chosen ? (
                <span className="inline-flex items-center gap-1 text-[12px] font-bold text-success">
                  <Check className="size-4" /> Voted
                </span>
              ) : (
                <span className="text-[12px] font-semibold text-subtle">Vote</span>
              )}
            </button>
          );
        })}
      </div>

      <p className="flex items-center gap-2 border-t border-border px-4 py-3 text-[12px] text-subtle">
        <EyeOff className="size-4 shrink-0" />
        Results stay hidden until speaking time ends. You can change your vote any time before then.
      </p>
    </Panel>
  );
}
