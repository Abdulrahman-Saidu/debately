import { createFileRoute, Link } from "@tanstack/react-router";
import { AppShell } from "@/components/layout/AppShell";
import { Panel } from "@/components/db/primitives";
import { Button } from "@/components/ui/button";
import { topics } from "@/lib/mock";

export const Route = createFileRoute("/topics")({
  head: () => ({
    meta: [
      { title: "Topic Library — Debately" },
      { name: "description", content: "Browse debatable topics across policy, science, ethics and technology, then queue into one." },
      { property: "og:title", content: "Topic Library — Debately" },
      { property: "og:description", content: "Browse debatable topics and queue into one." },
    ],
  }),
  component: TopicsPage,
});

function TopicsPage() {
  return (
    <AppShell>
      <div className="mx-auto max-w-[1000px]">
        <h1 className="text-[32px]/10 font-bold">Topics</h1>
        <p className="mt-2 text-[14px] text-muted-foreground">Pick a side. The AI keeps score.</p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {topics.map((t) => (
            <Panel key={t.id} className="flex items-center gap-4 p-4">
              <div className="min-w-0 flex-1">
                <span className="rounded-sm bg-elevated px-2 py-1 text-[12px] text-muted-foreground">
                  {t.category}
                </span>
                <p className="mt-2 text-[16px] font-semibold">{t.title}</p>
                <p className="mt-1 text-[12px] text-subtle">{t.live} debating now</p>
              </div>
              <Button asChild>
                <Link to="/countdown">Debate</Link>
              </Button>
            </Panel>
          ))}
        </div>
      </div>
    </AppShell>
  );
}
