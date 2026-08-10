import { createFileRoute } from "@tanstack/react-router";
import { UserPlus, Users } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { Panel, EmptyState } from "@/components/db/primitives";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/community")({
  head: () => ({
    meta: [
      { title: "Community — Debately" },
      { name: "description", content: "Find debate partners, add friends and join clubs on Debately." },
      { property: "og:title", content: "Community — Debately" },
      { property: "og:description", content: "Find debate partners, add friends and join clubs." },
    ],
  }),
  component: CommunityPage,
});

function CommunityPage() {
  return (
    <AppShell>
      <div className="mx-auto flex max-w-[800px] flex-col gap-6">
        <h1 className="text-[32px]/10 font-bold">Community</h1>
        <EmptyState
          icon={<UserPlus className="size-6" />}
          title="No friends yet"
          body="Debating is better with a rival. Invite someone and challenge them directly."
          action={<Button>Invite a friend</Button>}
        />
        <Panel locked className="p-6">
          <Users className="size-6 text-brand-text" />
          <h2 className="mt-4 text-[24px]/8 font-bold">Clubs</h2>
          <p className="mt-2 text-[14px] text-muted-foreground">
            Team leagues, club rankings and squad debates.
          </p>
        </Panel>
      </div>
    </AppShell>
  );
}
