import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Share2, RotateCcw, UserPlus, Home } from "lucide-react";
import { BackButton } from "@/components/db/BackButton";
import { Panel, RatingChip, TeamTag, VerdictBadge } from "@/components/db/primitives";
import { Button } from "@/components/ui/button";
import { participants, verdictFlags, keyMoments, topics } from "@/lib/mock";
import type { SlotId } from "@/lib/teams";

export const Route = createFileRoute("/verdict")({
  head: () => ({
    meta: [
      { title: "The Verdict — Debately" },
      { name: "description", content: "Winner, rating changes, fallacy report and the strongest moments of the debate." },
      { property: "og:title", content: "The Verdict — Debately" },
      { property: "og:description", content: "Winner, rating changes, fallacy report and key moments." },
    ],
  }),
  component: VerdictPage,
});

const DELTAS: Record<string, number> = { as_umar: 14, sigganexx: -11 };

function useCountUp(target: number) {
  const [v, setV] = useState(0);
  useEffect(() => {
    let frame = 0;
    const id = setInterval(() => {
      frame += 1;
      setV(Math.round((target * frame) / 20));
      if (frame >= 20) clearInterval(id);
    }, 30);
    return () => clearInterval(id);
  }, [target]);
  return v;
}

function VerdictPage() {
  return (
    <div className="relative min-h-screen bg-canvas px-4 pb-16 pt-20">
      <BackButton to="/" />
      <div className="mx-auto flex max-w-[880px] flex-col gap-6">
        <Panel className="relative overflow-hidden p-10 text-center shadow-lg">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(102,49,219,0.45),transparent_70%)]" />
          <div className="relative">
            <p className="text-[12px] font-semibold uppercase tracking-widest text-subtle">
              {topics[0]!.title}
            </p>
            <p className="mt-6 text-[14px] font-semibold text-muted-foreground">Winner</p>
            <h1 className="animate-[tick_600ms_cubic-bezier(0.4,0,0.2,1)] text-[40px]/12 font-extrabold">
              Team A — as_umar
            </h1>
            <p className="mt-2 text-[16px] text-muted-foreground">58% of the crowd. Two fewer fallacies.</p>
          </div>
        </Panel>

        <Panel className="p-4">
          <h2 className="text-[20px]/7 font-semibold">Rating changes</h2>
          <ul className="mt-4 grid gap-4 sm:grid-cols-2">
            {participants.map((p) => (
              <RatingRow key={p.id} name={p.name} avatar={p.avatar} slot={p.slot} rating={p.rating} />
            ))}
          </ul>
        </Panel>

        <Panel className="p-4">
          <h2 className="text-[20px]/7 font-semibold">Fallacy & Fact Report</h2>
          <ul className="mt-4 flex flex-col gap-4">
            {verdictFlags.map((f) => (
              <li key={f.id} className="flex flex-col gap-2 border-b border-border pb-4 last:border-0">
                <div className="flex items-center gap-2">
                  <TeamTag slot={f.slot} size={20} />
                  <VerdictBadge kind={f.kind} />
                </div>
                <p className="text-[14px]">{f.statement}</p>
                <p className="text-[12px] text-subtle">{f.reason}</p>
              </li>
            ))}
          </ul>
        </Panel>

        <Panel className="p-4">
          <h2 className="text-[20px]/7 font-semibold">Key Moments</h2>
          <ul className="mt-4 flex flex-col gap-4">
            {keyMoments.map((m) => (
              <li key={m.name} className="flex gap-3">
                <TeamTag slot={m.slot} size={24} />
                <blockquote className="text-[16px]/6 italic text-muted-foreground">
                  “{m.quote}”
                  <footer className="mt-1 text-[12px] not-italic text-subtle">— {m.name}</footer>
                </blockquote>
              </li>
            ))}
          </ul>
        </Panel>

        <div className="flex flex-wrap gap-3">
          <Button>
            <Share2 /> Share Result
          </Button>
          <Button variant="secondary" asChild>
            <Link to="/countdown">
              <RotateCcw /> Rematch
            </Link>
          </Button>
          <Button variant="secondary">
            <UserPlus /> Invite Rematch Opponent
          </Button>
          <Button variant="ghost" asChild>
            <Link to="/">
              <Home /> Back to Home
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}

function RatingRow({
  name,
  avatar,
  slot,
  rating,
}: {
  name: string;
  avatar: string;
  slot: SlotId;
  rating: number;
}) {
  const delta = DELTAS[name] ?? 0;
  const shown = useCountUp(rating + delta);
  return (
    <li className="flex items-center gap-3 rounded-md bg-elevated p-3">
      <img src={avatar} alt="" className="size-12 rounded-full bg-surface" />
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <TeamTag slot={slot} size={20} />
          <span className="truncate text-[14px] font-semibold">{name}</span>
        </div>
        <span className="tabular text-[12px] text-subtle">{shown}</span>
      </div>
      <RatingChip delta={delta} />
    </li>
  );
}
