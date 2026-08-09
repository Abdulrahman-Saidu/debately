import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Search as SearchIcon } from "lucide-react";
import { BackButton } from "@/components/db/BackButton";
import { Panel, LiveBadge } from "@/components/db/primitives";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { topics, leaderboard, liveDebates, avatarUrl } from "@/lib/mock";

export const Route = createFileRoute("/search")({
  head: () => ({
    meta: [
      { title: "Search — Debately" },
      { name: "description", content: "Search debate topics, debaters and live rooms across Debately." },
      { property: "og:title", content: "Search — Debately" },
      { property: "og:description", content: "Search topics, debaters and live rooms." },
    ],
  }),
  component: SearchPage,
});

const TABS = ["Topics", "People", "Live Debates"] as const;

function SearchPage() {
  const [tab, setTab] = useState<(typeof TABS)[number]>("Topics");
  return (
    <div className="relative min-h-screen bg-canvas px-4 pb-16 pt-20">
      <BackButton to="/" />
      <div className="mx-auto max-w-[720px]">
        <div className="relative">
          <SearchIcon className="pointer-events-none absolute left-3 top-1/2 size-5 -translate-y-1/2 text-subtle" />
          <Input className="h-12 pl-11" placeholder="Search topics, debaters, live rooms" />
        </div>

        <div className="mt-4 flex gap-2">
          {TABS.map((t) => (
            <Button key={t} size="sm" variant={tab === t ? "primary" : "secondary"} onClick={() => setTab(t)}>
              {t}
            </Button>
          ))}
        </div>

        <Panel className="mt-4">
          <ul className="divide-y divide-border">
            {tab === "Topics" &&
              topics.map((t) => (
                <li key={t.id} className="flex items-center gap-3 p-4">
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[14px] font-semibold">{t.title}</p>
                    <p className="text-[12px] text-subtle">{t.category}</p>
                  </div>
                  <Button size="sm" asChild>
                    <Link to="/countdown">Debate</Link>
                  </Button>
                </li>
              ))}
            {tab === "People" &&
              leaderboard.map((p) => (
                <li key={p.name} className="flex items-center gap-3 p-4">
                  <img src={avatarUrl(p.name)} alt="" className="size-10 rounded-full bg-elevated" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[14px] font-semibold">{p.name}</p>
                    <p className="tabular text-[12px] text-subtle">{p.rating}</p>
                  </div>
                  <Button size="sm" variant="secondary">
                    Challenge
                  </Button>
                </li>
              ))}
            {tab === "Live Debates" &&
              liveDebates.map((d) => (
                <li key={d.id} className="flex items-center gap-3 p-4">
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[14px] font-semibold">{d.topic}</p>
                    <p className="text-[12px] text-subtle">
                      {d.a} vs {d.b}
                    </p>
                  </div>
                  <LiveBadge viewers={d.viewers} />
                </li>
              ))}
          </ul>
        </Panel>
      </div>
    </div>
  );
}
