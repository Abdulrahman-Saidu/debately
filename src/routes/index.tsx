import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Zap,
  Plus,
  Radio,
  Bot,
  UserPlus,
  Trophy,
  Flame,
  ArrowRight,
} from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { Panel, RatingChip, TeamTag, Sparkline } from "@/components/db/primitives";
import { Button } from "@/components/ui/button";
import { me, avatarUrl, recentDebates, topics } from "@/lib/mock";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Debately — AI-Officiated Competitive Debate" },
      {
        name: "description",
        content:
          "Debate live, get judged by AI, climb the rankings. Debately is competitive debate with an Elo rating and an impartial referee.",
      },
      { property: "og:title", content: "Debately — AI-Officiated Competitive Debate" },
      {
        property: "og:description",
        content: "Debate live, get judged by AI, climb the rankings.",
      },
    ],
  }),
  component: HomePage,
});

const ACTIONS = [
  { label: "Quick Debate", icon: Zap, to: "/debate" as const, locked: false },
  { label: "Create Debate", icon: Plus, to: "/debate" as const, locked: false },
  { label: "Watch Live", icon: Radio, to: "/watch" as const, locked: false },
  { label: "Debate a Bot", icon: Bot, to: "/debate" as const, locked: false },
  { label: "Invite a Friend", icon: UserPlus, to: "/community" as const, locked: false },
  { label: "Tournaments", icon: Trophy, to: "/more" as const, locked: true },
];

const RESULT_STYLES = {
  win: "bg-success/15 text-success",
  loss: "bg-danger/15 text-danger",
  draw: "bg-warning/15 text-warning",
} as const;

function HomePage() {
  return (
    <AppShell>
      <div className="mx-auto grid max-w-[1200px] gap-6 lg:grid-cols-[1fr_320px]">
        <div className="flex flex-col gap-6">
          <Panel className="flex items-center gap-4 p-4">
            <div className="grid size-12 place-items-center rounded-full bg-warning/15 text-warning">
              <Flame className="size-6" />
            </div>
            <div>
              <p className="tabular text-[20px]/7 font-bold">{me.streak} Day Streak</p>
              <p className="text-[14px] text-muted-foreground">Debate today to keep it alive.</p>
            </div>
          </Panel>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
            {ACTIONS.map((a) => (
              <Panel key={a.label} locked={a.locked} className="p-0">
                <Link
                  to={a.to}
                  className="flex min-h-11 flex-col items-start gap-3 p-4 hover:bg-elevated"
                >
                  <a.icon className="size-6 text-brand-text" />
                  <span className="text-[14px] font-semibold">{a.label}</span>
                </Link>
              </Panel>
            ))}
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            {[
              { t: "Continue Debate", s: topics[0]!.title },
              { t: "Topic of the Day", s: topics[1]!.title },
              { t: "Review: vs jaiko11", s: "Won by 12 votes · ▲ +14" },
            ].map((c) => (
              <Panel key={c.t} className="p-4">
                <p className="text-[12px] font-semibold text-subtle">{c.t}</p>
                <p className="mt-2 text-[14px] font-medium">{c.s}</p>
              </Panel>
            ))}
          </div>

          <Panel className="flex flex-wrap items-center gap-4 p-4">
            <img src={avatarUrl("sigganexx")} alt="" className="size-12 rounded-full bg-elevated" />
            <div className="min-w-0 flex-1">
              <p className="text-[16px] font-semibold">sigganexx</p>
              <div className="mt-1 flex items-center gap-2">
                <RatingChip rating={1271} />
                <span className="rounded-sm bg-team-a/15 px-2 py-0.5 text-[12px] font-semibold text-brand-text">
                  SIMILAR SKILL
                </span>
              </div>
            </div>
            <Button asChild>
              <Link to="/countdown">Challenge</Link>
            </Button>
          </Panel>

          <Panel>
            <div className="flex items-center justify-between border-b border-border p-4">
              <h2 className="text-[24px]/8 font-bold">Recent Debates</h2>
              <Link to="/profile" className="text-[14px] text-brand-text">
                View all
              </Link>
            </div>
            <ul className="divide-y divide-border">
              {recentDebates.map((d) => (
                <li key={d.id} className="grid gap-3 p-4 sm:grid-cols-[1fr_auto] sm:items-center">
                  <div className="min-w-0">
                    <p className="truncate text-[14px] font-semibold">{d.topic}</p>
                    <div className="mt-2 flex flex-wrap items-center gap-2 text-[12px] text-subtle">
                      <TeamTag slot="A" size={20} />
                      <span>{me.name}</span>
                      <span>vs</span>
                      <TeamTag slot="B" size={20} />
                      <span>{d.opponent}</span>
                      <span>· {d.votes} votes · {d.date}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span
                      className={`rounded-full px-3 py-1 text-[12px] font-semibold uppercase ${RESULT_STYLES[d.result]}`}
                    >
                      {d.result}
                    </span>
                    <RatingChip delta={d.delta} />
                    <Button variant="secondary" size="sm" asChild>
                      <Link to="/verdict">Review</Link>
                    </Button>
                  </div>
                </li>
              ))}
            </ul>
          </Panel>
        </div>

        <aside className="flex flex-col gap-4">
          <div className="grid grid-cols-2 gap-4">
            {[
              { l: "Overall Rating", v: me.rating, p: [1200, 1230, 1215, 1260, 1284] },
              { l: "Win Rate", v: `${me.winRate}%`, p: [50, 55, 52, 60, 62] },
              { l: "Best Category", v: me.bestCategory, p: [3, 5, 4, 7, 8] },
              { l: "Current Streak", v: `${me.streak}d`, p: [1, 2, 3, 3, 4] },
            ].map((s) => (
              <Panel key={s.l} className="p-4">
                <p className="tabular text-[20px]/7 font-bold">{s.v}</p>
                <p className="text-[12px] text-subtle">{s.l}</p>
                <Sparkline points={s.p} />
              </Panel>
            ))}
          </div>

          <Panel className="p-4">
            <p className="text-[12px] font-semibold text-subtle">DAILY TOPIC</p>
            <p className="mt-2 text-[16px] font-semibold">{topics[4]!.title}</p>
            <Button className="mt-4 w-full" asChild>
              <Link to="/countdown">
                Join <ArrowRight />
              </Link>
            </Button>
          </Panel>

          <Panel className="border-transparent bg-gradient-to-br from-primary-700 to-primary-500 p-4">
            <p className="text-[16px] font-bold text-white">Debately Pro</p>
            <p className="mt-1 text-[14px] text-white/80">
              Deeper verdict analytics and custom room themes.
            </p>
            <Button variant="secondary" className="mt-4 w-full">
              Upgrade
            </Button>
          </Panel>
        </aside>
      </div>
    </AppShell>
  );
}
