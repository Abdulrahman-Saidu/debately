import { createFileRoute, Link } from "@tanstack/react-router";
import { Share2, Flag } from "lucide-react";
import { BackButton } from "@/components/db/BackButton";
import { LiveBadge, TeamTag, Panel } from "@/components/db/primitives";
import { TimerRing } from "@/components/db/TimerRing";
import { CommentSection } from "@/components/db/CommentSection";
import { LiveVotePanel } from "@/components/db/LiveVote";
import { Button } from "@/components/ui/button";
import { teamStyles } from "@/lib/teams";
import { teamDebate } from "@/lib/mock";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/room-team")({
  head: () => ({
    meta: [
      { title: "2v2 Team Debate Room — Debately" },
      {
        name: "description",
        content:
          "A four-speaker team debate with timed mics, a live transcript, open crowd voting and a spectator comment section.",
      },
      { property: "og:title", content: "2v2 Team Debate Room — Debately" },
      {
        property: "og:description",
        content: "Four speakers, live transcript, open voting and spectator comments.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: TeamRoomPage,
});

function TeamRoomPage() {
  const active = "A2";

  return (
    <div className="relative min-h-screen bg-canvas pb-16 pt-20">
      <BackButton to="/watch" />

      <header className="mx-auto flex max-w-[1200px] flex-wrap items-center gap-3 px-4">
        <div className="min-w-0 flex-1">
          <h1 className="text-[20px]/7 font-bold text-foreground sm:text-[24px]/8">
            {teamDebate.topic}
          </h1>
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <span className="rounded-sm bg-elevated px-2 py-1 text-[12px] font-bold text-foreground">
              {teamDebate.format}
            </span>
            <span className="rounded-sm bg-elevated px-2 py-1 text-[12px] font-semibold text-muted-foreground">
              {teamDebate.category}
            </span>
            <LiveBadge viewers={teamDebate.viewers} />
            <span className="tabular text-[12px] font-semibold text-muted-foreground">
              {teamDebate.remaining} remaining
            </span>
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
          <div className="grid gap-4 sm:grid-cols-2">
            {(["A", "B"] as const).map((team) => {
              const t = teamStyles(team);
              const members = teamDebate.participants.filter((p) => p.slot.startsWith(team));
              return (
                <Panel key={team} className="p-4">
                  <div className="flex items-center gap-2">
                    <TeamTag slot={team} size={24} />
                    <span className={cn("text-[14px] font-bold", t.text)}>{t.label}</span>
                  </div>
                  <div className="mt-4 grid grid-cols-2 gap-3">
                    {members.map((p) => (
                      <div
                        key={p.id}
                        className={cn(
                          "flex flex-col items-center gap-2 rounded-md border p-3 text-center transition-opacity duration-250",
                          p.slot === active
                            ? cn("border-transparent opacity-100", t.ring)
                            : "border-border opacity-70",
                        )}
                      >
                        <TimerRing
                          slot={p.slot}
                          seconds={45}
                          active={p.slot === active}
                          size={84}
                        >
                          <img
                            src={p.avatar}
                            alt=""
                            className="size-14 rounded-full bg-elevated"
                          />
                        </TimerRing>
                        <span className="text-[13px] font-semibold text-foreground">{p.name}</span>
                        <span className="tabular text-[12px] text-subtle">
                          {p.rating} · {p.role}
                        </span>
                      </div>
                    ))}
                  </div>
                </Panel>
              );
            })}
          </div>

          <Panel>
            <h2 className="border-b border-border p-4 text-[16px] font-semibold text-foreground">
              Transcript
            </h2>
            <ul className="flex max-h-[360px] flex-col gap-4 overflow-y-auto p-4">
              {teamDebate.transcript.map((l) => (
                <li key={l.id} className="flex gap-3">
                  <TeamTag slot={l.slot} size={24} />
                  <div className="min-w-0">
                    <p className="text-[12px] font-semibold text-subtle">
                      {l.name} · {l.slot} · {l.time}
                    </p>
                    <p className="text-[14px] text-foreground">{l.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </Panel>

          <Button size="lg" asChild>
            <Link to="/vote">End speaking time — close voting</Link>
          </Button>
        </div>

        <aside className="flex flex-col gap-4">
          <LiveVotePanel
            className="h-fit"
            totalVotes={teamDebate.viewers}
            options={[
              { slot: "A", label: "Team A — nadia_k & delta_reads" },
              { slot: "B", label: "Team B — quietstorm & mo_arg" },
            ]}
          />
          <CommentSection comments={teamDebate.comments} className="h-fit" />
        </aside>
      </section>
    </div>
  );
}
