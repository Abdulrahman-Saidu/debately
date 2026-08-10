import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Mail, User, Lock } from "lucide-react";
import { BackButton } from "@/components/db/BackButton";
import { Panel } from "@/components/db/primitives";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";

export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [
      { title: "Sign In — Debately" },
      { name: "description", content: "Sign in or create a Debately account and start climbing the debate rankings." },
      { property: "og:title", content: "Sign In — Debately" },
      { property: "og:description", content: "Create an account and start climbing the debate rankings." },
    ],
  }),
  component: AuthPage,
});

function AuthPage() {
  const [mode, setMode] = useState<"in" | "up">("in");

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center bg-canvas px-4 py-20">
      <BackButton to="/" />
      <div className="mb-6 flex items-center gap-2">
        <span className="grid size-8 place-items-center rounded-sm bg-primary-500 font-extrabold">D</span>
        <span className="text-[24px] font-extrabold tracking-tight">Debately</span>
      </div>

      <Panel className="w-full max-w-[420px] p-6">
        <h1 className="text-[24px]/8 font-bold">
          {mode === "in" ? "Log in" : "Create your account"}
        </h1>

        {mode === "up" ? (
          <div className="mt-6 flex flex-col gap-4">
            <Button size="lg" className="w-full">
              <Mail /> Continue with Email
            </Button>
            <Divider />
            <SocialRow />
            <p className="text-center text-[14px] text-muted-foreground">
              Already debating?{" "}
              <button className="font-semibold text-brand-text" onClick={() => setMode("in")}>
                Log in
              </button>
            </p>
          </div>
        ) : (
          <div className="mt-6 flex flex-col gap-4">
            <Field icon={<User className="size-5" />} placeholder="Username" />
            <Field icon={<Lock className="size-5" />} placeholder="Password" type="password" />
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Checkbox id="remember" />
                <Label htmlFor="remember" className="text-[14px] text-muted-foreground">
                  Remember me
                </Label>
              </div>
              <button className="text-[14px] text-brand-text">Forgot Password?</button>
            </div>
            <Button size="lg" className="w-full" asChild>
              <Link to="/onboarding">Log In</Link>
            </Button>
            <Divider />
            <SocialRow />
            <p className="text-center text-[14px] text-muted-foreground">
              New?{" "}
              <button className="font-semibold text-brand-text" onClick={() => setMode("up")}>
                Sign up and start debating.
              </button>
            </p>
          </div>
        )}
      </Panel>
    </div>
  );
}

function Field({
  icon,
  ...props
}: { icon: React.ReactNode } & React.ComponentProps<typeof Input>) {
  return (
    <div className="relative">
      <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-subtle">
        {icon}
      </span>
      <Input className="h-12 pl-11" {...props} />
    </div>
  );
}

function Divider() {
  return (
    <div className="flex items-center gap-3 text-[12px] text-subtle">
      <span className="h-px flex-1 bg-border" /> OR <span className="h-px flex-1 bg-border" />
    </div>
  );
}

function SocialRow() {
  return (
    <div className="flex flex-col gap-3">
      {["Continue with Google", "Continue with Apple"].map((l) => (
        <Button key={l} variant="secondary" size="lg" className="w-full justify-start">
          {l}
        </Button>
      ))}
    </div>
  );
}
