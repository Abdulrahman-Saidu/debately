import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/layout/AppShell";
import { Panel, RatingChip } from "@/components/db/primitives";
import { leaderboard, avatarUrl, me } from "@/lib/mock";

export const Route = createFileRoute("/rankings")({
  head: () => ({
    meta: [
      { title: "Rankings — Debately" },
      { name: "description", content: "The Debately leaderboard: Elo-style ratings updated after every officiated debate." },
      { property: "og:title", content: "Rankings — Debately" },
      { property: "og:description", content: "Elo-style ratings updated after every officiated debate." },
    ],
  }),
  component: RankingsPage,
});

function RankingsPage() {
  return (
    <AppShell>
      <div className="mx-auto max-w-[800px]">
        <h1 className="text-[32px]/10 font-bold">Rankings</h1>
        <Panel className="mt-6">
          <ul className="divide-y divide-border">
            {leaderboard.map((r) => (
              <li
                key={r.name}
                className={`flex items-center gap-4 p-4 ${r.name === me.name ? "bg-elevated" : ""}`}
              >
                <span className="tabular w-6 text-[14px] font-bold text-subtle">{r.rank}</span>
                <img src={avatarUrl(r.name)} alt="" className="size-10 rounded-full bg-elevated" />
                <span className="min-w-0 flex-1 truncate text-[14px] font-semibold">{r.name}</span>
                <RatingChip rating={r.rating} />
                <RatingChip delta={r.delta} />
              </li>
            ))}
          </ul>
        </Panel>
      </div>
    </AppShell>
  );
}
