import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Zap, Plus, Users, Lock } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { Panel } from "@/components/db/primitives";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { topics } from "@/lib/mock";

export const Route = createFileRoute("/debate")({
  head: () => ({
    meta: [
      { title: "Start a Debate — Debately" },
      { name: "description", content: "Jump into a quick debate or build your own format: 1v1 or 2v2, structured or freestyle." },
      { property: "og:title", content: "Start a Debate — Debately" },
      { property: "og:description", content: "Quick match into a live topic, or set the rules yourself." },
    ],
  }),
  component: DebatePage,
});

function DebatePage() {
  const [mode, setMode] = useState<"pick" | "quick" | "create">("pick");
  const [format, setFormat] = useState<"1v1" | "2v2">("1v1");
  const [type, setType] = useState("Structured");
  const [live, setLive] = useState(false);

  return (
    <AppShell>
      <div className="mx-auto max-w-[900px]">
        <h1 className="text-[32px]/10 font-bold">Debate</h1>

        {mode === "pick" && (
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <Panel className="p-6">
              <Zap className="size-6 text-brand-text" />
              <h2 className="mt-4 text-[24px]/8 font-bold">Quick Debate</h2>
              <p className="mt-2 text-[14px] text-muted-foreground">
                Jump into a topic that matches your interests.
              </p>
              <Button className="mt-6 w-full" onClick={() => setMode("quick")}>
                Find a match
              </Button>
            </Panel>
            <Panel className="p-6">
              <Plus className="size-6 text-brand-text" />
              <h2 className="mt-4 text-[24px]/8 font-bold">Create Debate</h2>
              <p className="mt-2 text-[14px] text-muted-foreground">Set the rules yourself.</p>
              <Button variant="secondary" className="mt-6 w-full" onClick={() => setMode("create")}>
                Configure
              </Button>
            </Panel>
          </div>
        )}

        {mode === "quick" && (
          <div className="mt-6 flex flex-col gap-4">
            <Button variant="ghost" size="sm" className="self-start" onClick={() => setMode("pick")}>
              Change mode
            </Button>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {topics.map((t) => (
                <Panel key={t.id} className="flex flex-col p-4">
                  <span className="w-fit rounded-sm bg-elevated px-2 py-1 text-[12px] text-muted-foreground">
                    {t.category}
                  </span>
                  <p className="mt-3 flex-1 text-[16px] font-semibold">{t.title}</p>
                  <p className="mt-3 text-[12px] text-subtle">{t.live} debating now</p>
                  <Button className="mt-4" asChild>
                    <Link to="/countdown">Queue</Link>
                  </Button>
                </Panel>
              ))}
            </div>
          </div>
        )}

        {mode === "create" && (
          <div className="mt-6 flex flex-col gap-4">
            <Button variant="ghost" size="sm" className="self-start" onClick={() => setMode("pick")}>
              Change mode
            </Button>

            <Panel className="flex flex-col gap-3 p-4">
              <Label htmlFor="topic">Topic</Label>
              <Input id="topic" placeholder="Should social media have an age limit?" />
            </Panel>

            <Panel className="flex flex-col gap-3 p-4">
              <Label>Format</Label>
              <div className="flex gap-2">
                {(["1v1", "2v2"] as const).map((f) => (
                  <Button
                    key={f}
                    variant={format === f ? "primary" : "secondary"}
                    onClick={() => setFormat(f)}
                  >
                    {f === "2v2" && <Users />}
                    {f}
                  </Button>
                ))}
              </div>
              {format === "2v2" && (
                <div className="mt-2 grid gap-3 sm:grid-cols-2">
                  {(["A1", "A2", "B1", "B2"] as const).map((slot) => (
                    <div key={slot} className="flex items-center gap-3">
                      <span
                        className={`grid size-6 place-items-center rounded-full text-[12px] font-bold text-canvas ${slot.startsWith("A") ? "bg-team-a" : "bg-team-b"}`}
                      >
                        {slot}
                      </span>
                      <Input placeholder={`Invite ${slot}`} />
                    </div>
                  ))}
                </div>
              )}
            </Panel>

            <Panel className="grid gap-4 p-4 sm:grid-cols-3">
              <div className="flex flex-col gap-2">
                <Label htmlFor="len">Debate length</Label>
                <Input id="len" defaultValue="12 min" />
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="turn">Per-turn time</Label>
                <Input id="turn" defaultValue="60 s" />
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="warn">Warning threshold</Label>
                <Input id="warn" defaultValue="10 s" />
              </div>
            </Panel>

            <Panel className="flex flex-col gap-3 p-4">
              <Label>Type</Label>
              <div className="flex flex-wrap gap-2">
                {["Structured", "Freestyle", "Rebuttal-only"].map((t) => (
                  <Button
                    key={t}
                    variant={type === t ? "primary" : "secondary"}
                    onClick={() => setType(t)}
                  >
                    {t}
                  </Button>
                ))}
              </div>
            </Panel>

            <Panel className="flex flex-col gap-4 p-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="vis">Public (Live)</Label>
                  <p className="text-[12px] text-subtle">
                    <Lock className="mr-1 inline size-3" />
                    Off means invite-only.
                  </p>
                </div>
                <Switch id="vis" checked={live} onCheckedChange={setLive} />
              </div>
              {live && (
                <div className="flex items-center justify-between border-t border-border pt-4">
                  <Label htmlFor="cmt">Allow spectator comments</Label>
                  <Switch id="cmt" defaultChecked />
                </div>
              )}
            </Panel>

            <Button size="lg" asChild>
              <Link to="/countdown">Create Debate</Link>
            </Button>
          </div>
        )}
      </div>
    </AppShell>
  );
}
