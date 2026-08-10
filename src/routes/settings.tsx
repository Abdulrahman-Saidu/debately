import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { BackButton } from "@/components/db/BackButton";
import { Panel } from "@/components/db/primitives";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/settings")({
  head: () => ({
    meta: [
      { title: "Settings — Debately" },
      { name: "description", content: "Control your debate preferences, mic behaviour, AI verdict strictness and privacy." },
      { property: "og:title", content: "Settings — Debately" },
      { property: "og:description", content: "Debate preferences, mic behaviour, AI verdict strictness and privacy." },
    ],
  }),
  component: SettingsPage,
});

const CATS = [
  "Profile",
  "Account",
  "Notifications",
  "Debate Preferences",
  "Appearance",
  "Privacy & Safety",
  "Membership",
  "Accessibility",
] as const;

function SettingsPage() {
  const [cat, setCat] = useState<(typeof CATS)[number]>("Debate Preferences");
  const [strictness, setStrictness] = useState("Standard");

  return (
    <div className="relative min-h-screen bg-canvas px-4 pb-16 pt-20">
      <BackButton to="/" />
      <div className="mx-auto grid max-w-[1000px] gap-6 md:grid-cols-[240px_1fr]">
        <Panel className="h-fit p-2">
          <ul>
            {CATS.map((c) => (
              <li key={c}>
                <button
                  onClick={() => setCat(c)}
                  className={cn(
                    "flex min-h-11 w-full items-center rounded-md px-3 text-left text-[14px] text-muted-foreground hover:bg-elevated",
                    cat === c && "bg-elevated font-semibold text-foreground",
                  )}
                >
                  {c}
                </button>
              </li>
            ))}
          </ul>
        </Panel>

        <Panel className="p-6">
          <h1 className="text-[24px]/8 font-bold">{cat}</h1>

          {cat === "Debate Preferences" ? (
            <div className="mt-6 flex flex-col gap-6">
              <Row label="Mic auto-mute sensitivity" hint="Cuts the mic when your turn clock hits zero.">
                <Switch defaultChecked />
              </Row>
              <Row label="Default warning threshold" hint="Seconds before your turn ends.">
                <span className="tabular text-[14px] font-semibold">10 s</span>
              </Row>
              <Row label="Transcript language" hint="Used for live captions and the verdict.">
                <span className="text-[14px] font-semibold">English</span>
              </Row>
              <div>
                <Label>AI verdict strictness</Label>
                <div className="mt-3 flex gap-2">
                  {["Lenient", "Standard", "Strict"].map((s) => (
                    <Button
                      key={s}
                      size="sm"
                      variant={strictness === s ? "primary" : "secondary"}
                      onClick={() => setStrictness(s)}
                    >
                      {s}
                    </Button>
                  ))}
                </div>
              </div>
              <Row label="Auto-join voting reminders" hint="Ping me when a voting window opens.">
                <Switch defaultChecked />
              </Row>
            </div>
          ) : (
            <p className="mt-4 text-[14px] text-muted-foreground">
              {cat} controls appear here. Nothing to configure yet.
            </p>
          )}
        </Panel>
      </div>
    </div>
  );
}

function Row({
  label,
  hint,
  children,
}: {
  label: string;
  hint: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-border pb-4">
      <div className="min-w-0">
        <p className="text-[14px] font-semibold">{label}</p>
        <p className="text-[12px] text-subtle">{hint}</p>
      </div>
      {children}
    </div>
  );
}
