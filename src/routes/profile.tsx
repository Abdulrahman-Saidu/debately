import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Share2, UserPlus, Award } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { Panel, RatingChip, TeamTag, Sparkline } from "@/components/db/primitives";
import { Button } from "@/components/ui/button";
import { me, avatarUrl, recentDebates } from "@/lib/mock";

export const Route = createFileRoute("/profile")({
  head: () => ({
    meta: [
      { title: `${me.name} — Debately Profile` },
      { name: "description", content: "Debate record, rating history, badges and recent verdicts." },
      { property: "og:title", content: `${me.name} — Debately Profile` },
      { property: "og:description", content: "Debate record, rating history, badges and recent verdicts." },
    ],
  }),
  component: ProfilePage,
});

const TABS = ["Overview", "Debates", "Stats", "Friends", "Badges", "Clubs"] as const;

function ProfilePage() {
  const [tab, setTab] = useState<(typeof TABS)[number]>("Overview");
  return (
    <AppShell>
      <div className="mx-auto max-w-[1000px]">
        <div className="h-24 rounded-lg bg-gradient-to-r from-primary-900 to-primary-500" />
        <div className="-mt-8 flex flex-wrap items-end gap-4 px-4">
          <img
            src={avatarUrl(me.name)}
            alt=""
            className="size-24 rounded-lg border border-border-strong bg-elevated"
          />
          <div className="min-w-0 flex-1">
            <h1 className="text-[32px]/10 font-bold">{me.name} 🇳🇬</h1>
            <p className="text-[14px] text-muted-foreground">{me.handle}</p>
            <p className="text-[12px] text-subtle">{me.joined}</p>
          </div>
          <div className="flex gap-2">
            <Button>
              <UserPlus /> Add Friend
            </Button>
            <Button variant="secondary" size="icon" aria-label="Share profile">
              <Share2 />
            </Button>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-2 border-b border-border pb-3">
          {TABS.map((t) => (
            <Button key={t} size="sm" variant={tab === t ? "primary" : "ghost"} onClick={() => setTab(t)}>
              {t}
            </Button>
          ))}
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { l: "Overall Rating", v: me.rating, p: [1200, 1230, 1215, 1260, 1284] },
            { l: "Win Rate", v: `${me.winRate}%`, p: [50, 55, 52, 60, 62] },
            { l: "Best Category", v: me.bestCategory, p: [3, 5, 4, 7, 8] },
            { l: "Current Streak", v: `${me.streak}d`, p: [1, 2, 3, 3, 4] },
          ].map((s) => (
            <Panel key={s.l} className="p-4">
              <p className="tabular text-[24px]/8 font-bold">{s.v}</p>
              <p className="text-[12px] text-subtle">{s.l}</p>
              <Sparkline points={s.p} />
            </Panel>
          ))}
        </div>

        <Panel className="mt-6">
          <h2 className="border-b border-border p-4 text-[24px]/8 font-bold">Debate History</h2>
          <ul className="divide-y divide-border">
            {recentDebates.map((d) => (
              <li key={d.id} className="flex flex-wrap items-center gap-3 p-4">
                <TeamTag slot="A" size={20} />
                <img src={avatarUrl(d.opponent)} alt="" className="size-8 rounded-full bg-elevated" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[14px] font-semibold">{d.topic}</p>
                  <p className="text-[12px] text-subtle">
                    vs {d.opponent} ({d.opponentRating}) · {d.date}
                  </p>
                </div>
                <RatingChip delta={d.delta} />
                <Button size="sm" variant="secondary" asChild>
                  <Link to="/verdict">Review</Link>
                </Button>
              </li>
            ))}
          </ul>
        </Panel>

        <Panel className="mt-6 p-4">
          <h2 className="text-[24px]/8 font-bold">Badges</h2>
          <div className="mt-4 flex flex-wrap gap-3">
            {["Fact Checker", "Crowd Favourite", "4-Day Streak", "First Blood"].map((b) => (
              <span
                key={b}
                className="inline-flex items-center gap-2 rounded-full bg-elevated px-4 py-2 text-[12px] font-semibold"
              >
                <Award className="size-4 text-warning" /> {b}
              </span>
            ))}
          </div>
        </Panel>
      </div>
    </AppShell>
  );
}
