import { createFileRoute, useRouter } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { BackButton } from "@/components/db/BackButton";
import { TeamTag } from "@/components/db/primitives";
import { participants } from "@/lib/mock";

export const Route = createFileRoute("/countdown")({
  head: () => ({
    meta: [
      { title: "Debate Starting — Debately" },
      { name: "description", content: "Take your position. The debate begins in three." },
      { property: "og:title", content: "Debate Starting — Debately" },
      { property: "og:description", content: "Take your position. The debate begins in three." },
    ],
  }),
  component: CountdownPage,
});

function CountdownPage() {
  const router = useRouter();
  const [n, setN] = useState(3);

  useEffect(() => {
    if (n < 0) {
      router.navigate({ to: "/room" });
      return;
    }
    const id = setTimeout(() => setN((v) => v - 1), 900);
    return () => clearTimeout(id);
  }, [n, router]);

  return (
    <div className="relative grid min-h-screen place-items-center bg-canvas">
      <BackButton to="/" />
      <div className="absolute inset-0 flex items-center justify-center gap-16 opacity-40">
        {participants.map((p) => (
          <div key={p.id} className="flex flex-col items-center gap-2">
            <img src={p.avatar} alt="" className="size-28 rounded-full bg-elevated" />
            <TeamTag slot={p.slot} />
            <span className="text-[14px] font-semibold">{p.name}</span>
          </div>
        ))}
      </div>
      <div className="relative z-10 grid size-full place-items-center bg-canvas/90">
        <span
          key={n}
          className="tabular animate-[tick_600ms_cubic-bezier(0.4,0,0.2,1)] text-[120px] font-extrabold leading-none"
        >
          {n > 0 ? n : "BEGIN"}
        </span>
      </div>
    </div>
  );
}
