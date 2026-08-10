import { createFileRoute, Link } from "@tanstack/react-router";
import { AppShell } from "@/components/layout/AppShell";
import { Panel, LiveBadge, TeamTag } from "@/components/db/primitives";
import { Button } from "@/components/ui/button";
import { liveDebates, avatarUrl } from "@/lib/mock";

export const Route = createFileRoute("/watch")({
  head: () => ({
    meta: [
      { title: "Watch Live Debates — Debately" },
      { name: "description", content: "Spectate live debates as they happen, with real-time transcripts and AI fact checks." },
      { property: "og:title", content: "Watch Live Debates — Debately" },
      { property: "og:description", content: "Spectate live debates with real-time transcripts and AI fact checks." },
    ],
  }),
  component: WatchPage,
});

function WatchPage() {
  return (
    <AppShell>
      <div className="mx-auto max-w-[1200px]">
        <h1 className="text-[28px]/9 font-bold text-foreground sm:text-[32px]/10">Watch Live</h1>
        <div className="mt-4 flex flex-wrap gap-2">
          {["All categories", "1v1", "2v2", "Most viewers"].map((f) => (
            <Button key={f} variant="secondary" size="sm">
              {f}
            </Button>
          ))}
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {liveDebates.map((d) => (
            <Panel key={d.id} className="flex flex-col">
              <div className="relative flex h-36 items-center justify-center gap-4 bg-elevated">
                <img src={avatarUrl(d.a)} alt="" className="size-16 rounded-full ring-2 ring-team-a" />
                <span className="text-[12px] font-bold text-subtle">VS</span>
                <img src={avatarUrl(d.b)} alt="" className="size-16 rounded-full ring-2 ring-team-b" />
                <div className="absolute left-3 top-3">
                  <LiveBadge viewers={d.viewers} />
                </div>
              </div>
              <div className="flex flex-1 flex-col p-4">
                <p className="flex-1 text-[16px] font-semibold text-foreground">{d.topic}</p>
                <div className="mt-3 flex flex-wrap items-center gap-2 text-[12px] font-medium text-muted-foreground">
                  <span className="rounded-sm bg-elevated px-2 py-0.5 font-bold text-foreground">
                    {d.format}
                  </span>
                  <TeamTag slot="A" size={20} /> {d.a}
                  <TeamTag slot="B" size={20} /> {d.b}
                </div>
                <Button className="mt-4" asChild>
                  <Link to={d.format === "2v2" ? "/room-team" : "/room"}>Spectate</Link>
                </Button>
              </div>
            </Panel>
          ))}
        </div>
      </div>
    </AppShell>
  );
}
