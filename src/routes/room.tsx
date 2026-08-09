import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Share2, Flag, ChevronDown, MessageSquare } from "lucide-react";
import { BackButton } from "@/components/db/BackButton";
import { LiveBadge, TeamTag, VerdictBadge, Panel } from "@/components/db/primitives";
import { TimerRing } from "@/components/db/TimerRing";
import { Button } from "@/components/ui/button";
import { teamStyles, type SlotId } from "@/lib/teams";
import { participants, transcript, verdictFlags, topics } from "@/lib/mock";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/room")({
  head: () => ({
    meta: [
      { title: "Debate Room — Debately" },
      { name: "description", content: "Live debate room with timed mics, a rolling transcript and inline AI fact checks." },
      { property: "og:title", content: "Debate Room — Debately" },
      { property: "og:description", content: "Timed mics, rolling transcript and inline AI fact checks." },
    ],
  }),
  component: RoomPage,
});

function RoomPage() {
  const [activeSlot, setActiveSlot] = useState<SlotId>("A");
  const [toast, setToast] = useState<string | null>(null);
  const [openVerdict, setOpenVerdict] = useState(false);

  useEffect(() => {
    const id = setTimeout(() => {
      setActiveSlot((s) => (s === "A" ? "B" : "A"));
      setToast(`Your turn, ${activeSlot === "A" ? "B" : "A"}`);
    }, 45000);
    return () => clearTimeout(id);
  }, [activeSlot]);

  useEffect(() => {
    if (!toast) return;
    const id = setTimeout(() => setToast(null), 3000);
    return () => clearTimeout(id);
  }, [toast]);

  return (
    <div className="relative min-h-screen bg-canvas pb-16 pt-20">
      <BackButton to="/" />

      <header className="mx-auto flex max-w-[1200px] flex-wrap items-center gap-3 px-4">
        <div className="min-w-0 flex-1">
          <h1 className="truncate text-[20px]/7 font-semibold">{topics[0]!.title}</h1>
          <div className="mt-2 flex items-center gap-2">
            <span className="rounded-sm bg-elevated px-2 py-1 text-[12px] font-semibold">1v1</span>
            <LiveBadge viewers={312} />
            <span className="tabular text-[12px] text-subtle">08:42 remaining</span>
          </div>
        </div>
        <Button variant="secondary" size="icon" aria-label="Share debate">
          <Share2 />
        </Button>
        <Button variant="secondary" size="icon" aria-label="Report debate">
          <Flag />
        </Button>
      </header>

      <section className="mx-auto mt-6 grid max-w-[1200px] gap-4 px-4 lg:grid-cols-[1fr_340px]">
        <div className="flex flex-col gap-4">
          <div className="grid grid-cols-1 items-center gap-4 sm:grid-cols-[1fr_auto_1fr]">
            {participants.map((p, i) => (
              <div key={p.id} className={cn(i === 1 && "sm:order-3")}>
                <Stage participant={p} active={activeSlot === p.slot} />
              </div>
            ))}
            <div className="flex flex-col items-center gap-1 sm:order-2">
              <span className="text-[12px] font-bold text-subtle">VS</span>
              <span className="tabular text-[20px] font-bold">2 — 1</span>
            </div>
          </div>

          <Panel>
            <h2 className="border-b border-border p-4 text-[20px]/7 font-semibold">Transcript</h2>
            <ul className="flex max-h-[360px] flex-col gap-4 overflow-y-auto p-4">
              {transcript.map((l) => (
                <li key={l.id} className="flex gap-3">
                  <TeamTag slot={l.slot} size={24} />
                  <div className="min-w-0">
                    <p className="text-[12px] text-subtle">
                      {l.name} · {l.time}
                    </p>
                    <p className="text-[14px]">{l.text}</p>
                  </div>
                </li>
              ))}
              <li>
                <div className="rounded-md border border-border bg-elevated">
                  <button
                    className="flex min-h-11 w-full items-center justify-between px-4 text-left"
                    onClick={() => setOpenVerdict((v) => !v)}
                    aria-expanded={openVerdict}
                  >
                    <span className="text-[14px] font-semibold">AI Analysis — Round 1</span>
                    <ChevronDown
                      className={cn("size-5 transition-transform duration-250", openVerdict && "rotate-180")}
                    />
                  </button>
                  {openVerdict && (
                    <ul className="flex flex-col gap-3 border-t border-border p-4">
                      {verdictFlags.map((f) => (
                        <li key={f.id} className="flex flex-col gap-1">
                          <div className="flex items-center gap-2">
                            <TeamTag slot={f.slot} size={20} />
                            <VerdictBadge kind={f.kind} />
                          </div>
                          <p className="text-[14px]">{f.statement}</p>
                          <p className="text-[12px] text-subtle">{f.reason}</p>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </li>
            </ul>
          </Panel>

          <Button size="lg" asChild>
            <Link to="/vote">End speaking time — open voting</Link>
          </Button>
        </div>

        <Panel className="hidden h-fit lg:block">
          <h2 className="flex items-center gap-2 border-b border-border p-4 text-[14px] font-semibold">
            <MessageSquare className="size-5" /> Spectator comments
          </h2>
          <ul className="flex flex-col gap-3 p-4 text-[12px] text-secondary">
            {[
              ["nadia_k", "That age-verification point actually landed."],
              ["mo_arg", "B is dodging the causation question."],
              ["delta_reads", "Strongest round of the night so far."],
            ].map(([u, m]) => (
              <li key={u}>
                <span className="font-semibold text-foreground">{u}</span> {m}
              </li>
            ))}
          </ul>
        </Panel>
      </section>

      {toast && (
        <div
          role="status"
          className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 animate-[rise_250ms_ease-in-out] rounded-md bg-elevated px-4 py-3 text-[14px] font-semibold shadow-md"
        >
          {toast}
        </div>
      )}
    </div>
  );
}

function Stage({
  participant,
  active,
}: {
  participant: (typeof participants)[number];
  active: boolean;
}) {
  const t = teamStyles(participant.slot);
  return (
    <div
      className={cn(
        "flex flex-col items-center gap-4 rounded-lg border bg-surface p-6 transition-opacity duration-250",
        active ? cn("border-transparent opacity-100", t.ring) : "border-border opacity-60",
      )}
    >
      <TimerRing slot={participant.slot} seconds={45} active={active}>
        <img src={participant.avatar} alt="" className="size-24 rounded-full bg-elevated" />
      </TimerRing>
      <div className="mt-2 flex items-center gap-2">
        <TeamTag slot={participant.slot} />
        <span className="text-[16px] font-semibold">{participant.name}</span>
      </div>
      <span className="tabular text-[12px] text-subtle">{participant.rating}</span>
    </div>
  );
}
