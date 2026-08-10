import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Check } from "lucide-react";
import { BackButton } from "@/components/db/BackButton";
import { Panel, TeamTag } from "@/components/db/primitives";
import { Button } from "@/components/ui/button";
import { topics } from "@/lib/mock";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/vote")({
  head: () => ({
    meta: [
      { title: "Cast Your Vote — Debately" },
      { name: "description", content: "Speaking time is over. The crowd votes before the AI verdict is revealed." },
      { property: "og:title", content: "Cast Your Vote — Debately" },
      { property: "og:description", content: "The crowd votes before the AI verdict is revealed." },
    ],
  }),
  component: VotePage,
});

const RESULTS = { A: 58, B: 42 };

function VotePage() {
  const [voted, setVoted] = useState<"A" | "B" | null>(null);

  return (
    <div className="relative min-h-screen bg-canvas px-4 pb-16 pt-20">
      <BackButton to="/room" />
      <div className="mx-auto max-w-[720px]">
        <p className="text-[14px] text-muted-foreground">{topics[0]!.title}</p>
        <h1 className="mt-2 text-[24px]/8 font-bold text-foreground">Cast Your Vote</h1>
        <p className="mt-1 inline-flex items-center gap-2 rounded-full bg-elevated px-3 py-1 text-[12px] font-bold uppercase tracking-wide text-warning">Voting closed — final tally</p>

        <div className="mt-6 grid gap-4">
          {(["A", "B"] as const).map((slot) => (
            <Panel key={slot} className="p-4">
              <button
                onClick={() => setVoted(slot)}
                className={cn(
                  "flex min-h-11 w-full items-center gap-3 rounded-md text-left",
                  voted && voted !== slot && "opacity-60",
                )}
              >
                <TeamTag slot={slot} size={32} />
                <span className="flex-1 text-[16px] font-semibold text-foreground">
                  Team {slot} {voted === slot && <Check className="ml-1 inline size-4 text-success" />}
                </span>
                <span className="tabular text-[14px] font-bold">{RESULTS[slot]}%</span>
              </button>
              <div className="mt-3 h-2 overflow-hidden rounded-full bg-elevated">
                <div
                  className={cn("h-full transition-[width] duration-250", slot === "A" ? "bg-team-a" : "bg-team-b")}
                  style={{ width: `${RESULTS[slot]}%` }}
                />
              </div>
            </Panel>
          ))}
        </div>

        {voted && (
          <p className="mt-4 text-[14px] font-semibold text-success">
            <Check className="mr-1 inline size-4" /> You voted for Team {voted}
          </p>
        )}

        <Button size="lg" className="mt-6 w-full" asChild>
          <Link to="/verdict">See the verdict</Link>
        </Button>
      </div>
    </div>
  );
}
