import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Timer, Gavel, Vote } from "lucide-react";
import { BackButton } from "@/components/db/BackButton";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/onboarding")({
  head: () => ({
    meta: [
      { title: "How Debately Works" },
      { name: "description", content: "Three rules: your mic has a clock, the AI calls the fouls, the crowd votes before the verdict." },
      { property: "og:title", content: "How Debately Works" },
      { property: "og:description", content: "Your mic has a clock. The AI calls the fouls. Then everyone votes." },
    ],
  }),
  component: OnboardingPage,
});

const STEPS = [
  { icon: Timer, h: "Your mic has a clock", b: "Each turn is timed. At ten seconds the ring turns red and the countdown grows. At zero your mic mutes itself." },
  { icon: Gavel, h: "AI calls the fouls", b: "Every claim is checked live. Facts, false statements and logical fallacies are flagged in the transcript as you speak." },
  { icon: Vote, h: "Vote, then see the verdict", b: "The crowd votes first. Then the full verdict lands — rating changes, fallacy report and key moments." },
];

function OnboardingPage() {
  const [step, setStep] = useState(0);
  const [agreed, setAgreed] = useState(false);
  const last = step === STEPS.length - 1;
  const s = STEPS[step]!;

  return (
    <div className="relative flex min-h-screen flex-col bg-canvas px-4 pb-12 pt-20">
      <BackButton to="/auth" />
      <div className="flex justify-center gap-2">
        {STEPS.map((_, i) => (
          <span
            key={i}
            className={cn("h-2 w-8 rounded-full", i <= step ? "bg-primary-500" : "bg-elevated")}
          />
        ))}
      </div>

      <div className="mx-auto flex w-full max-w-[520px] flex-1 flex-col items-center justify-center text-center">
        <div className="grid size-32 place-items-center rounded-full bg-elevated text-brand-text">
          <s.icon className="size-12" />
        </div>
        <h1 className="mt-8 text-[24px]/8 font-bold">{s.h}</h1>
        <p className="mt-3 text-[16px]/6 text-muted-foreground">{s.b}</p>

        {last && (
          <div className="mt-8 flex items-center gap-3">
            <Checkbox id="terms" checked={agreed} onCheckedChange={(v) => setAgreed(v === true)} />
            <Label htmlFor="terms" className="text-[14px] text-muted-foreground">
              I accept the Terms & Debate Rules
            </Label>
          </div>
        )}
      </div>

      <div className="mx-auto w-full max-w-[520px]">
        {last ? (
          <Button size="lg" className="w-full" disabled={!agreed} asChild={agreed}>
            {agreed ? <Link to="/">I'm ready to debate</Link> : <span>I'm ready to debate</span>}
          </Button>
        ) : (
          <Button size="lg" className="w-full" onClick={() => setStep((v) => v + 1)}>
            Next
          </Button>
        )}
      </div>
    </div>
  );
}
