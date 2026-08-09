import { createFileRoute, Link } from "@tanstack/react-router";
import { Trophy, Bot, Users, Sparkles, Flag, HelpCircle, Info, Settings } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { Panel } from "@/components/db/primitives";

export const Route = createFileRoute("/more")({
  head: () => ({
    meta: [
      { title: "More — Debately" },
      { name: "description", content: "Upcoming Debately features, reports, help and settings." },
      { property: "og:title", content: "More — Debately" },
      { property: "og:description", content: "Upcoming features, reports, help and settings." },
    ],
  }),
  component: MorePage,
});

const LOCKED = [
  { icon: Trophy, t: "Tournaments & Seasons", d: "Bracketed events with seasonal rating resets." },
  { icon: Users, t: "Squad Debates (3v3+)", d: "Bigger teams, rotating speakers, shared clock." },
  { icon: Bot, t: "AI Debate Coach", d: "Practice mode with live coaching between turns." },
  { icon: Sparkles, t: "Debately Pro", d: "Cosmetic themes, ad removal, deeper stats." },
];

export default function noop() {}

function MorePage() {
  return (
    <AppShell>
      <div className="mx-auto flex max-w-[800px] flex-col gap-6">
        <h1 className="text-[32px]/10 font-bold">More</h1>

        <div className="grid gap-4 sm:grid-cols-2">
          {LOCKED.map((f) => (
            <Panel key={f.t} locked className="p-4">
              <f.icon className="size-6 text-primary-300" />
              <h2 className="mt-3 text-[20px]/7 font-semibold">{f.t}</h2>
              <p className="mt-1 text-[14px] text-secondary">{f.d}</p>
            </Panel>
          ))}
        </div>

        <Panel>
          <ul className="divide-y divide-border">
            {[
              { icon: Flag, t: "Reports", to: "/settings" as const },
              { icon: HelpCircle, t: "Help", to: "/settings" as const },
              { icon: Info, t: "About Debately", to: "/settings" as const },
              { icon: Settings, t: "Settings", to: "/settings" as const },
            ].map((r) => (
              <li key={r.t}>
                <Link to={r.to} className="flex min-h-11 items-center gap-3 p-4 hover:bg-elevated">
                  <r.icon className="size-5 text-secondary" />
                  <span className="text-[14px] font-medium">{r.t}</span>
                </Link>
              </li>
            ))}
          </ul>
        </Panel>
      </div>
    </AppShell>
  );
}
