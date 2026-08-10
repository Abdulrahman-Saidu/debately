import { useState } from "react";
import { Heart, MessageSquare, Send } from "lucide-react";
import { Panel } from "@/components/db/primitives";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { avatarUrl } from "@/lib/mock";
import type { Comment } from "@/lib/mock";

export function CommentSection({
  comments,
  className = "",
}: {
  comments: Comment[];
  className?: string;
}) {
  const [list, setList] = useState<Comment[]>(comments);
  const [draft, setDraft] = useState("");
  const [liked, setLiked] = useState<Record<string, boolean>>({});

  const send = () => {
    const text = draft.trim();
    if (!text) return;
    setList((l) => [
      ...l,
      { id: `local-${Date.now()}`, user: "as_umar", time: "now", text, likes: 0 },
    ]);
    setDraft("");
  };

  return (
    <Panel className={className}>
      <h2 className="flex items-center gap-2 border-b border-border p-4 text-[16px] font-semibold text-foreground">
        <MessageSquare className="size-5 text-brand-text" />
        Comments
        <span className="tabular ml-auto rounded-full bg-elevated px-2 py-0.5 text-[12px] font-semibold text-muted-foreground">
          {list.length}
        </span>
      </h2>

      <ul className="flex max-h-[320px] flex-col gap-4 overflow-y-auto p-4">
        {list.map((c) => (
          <li key={c.id} className="flex gap-3">
            <img src={avatarUrl(c.user)} alt="" className="size-8 shrink-0 rounded-full bg-elevated" />
            <div className="min-w-0 flex-1">
              <p className="text-[13px] font-semibold text-foreground">
                {c.user} <span className="font-normal text-subtle">· {c.time}</span>
              </p>
              <p className="mt-0.5 text-[14px] text-muted-foreground">{c.text}</p>
            </div>
            <button
              onClick={() => setLiked((l) => ({ ...l, [c.id]: !l[c.id] }))}
              aria-label={`Like comment by ${c.user}`}
              className="tabular flex h-8 shrink-0 items-center gap-1 rounded-full px-2 text-[12px] font-semibold text-subtle hover:bg-elevated hover:text-foreground"
            >
              <Heart className={liked[c.id] ? "size-4 fill-current text-danger" : "size-4"} />
              {c.likes + (liked[c.id] ? 1 : 0)}
            </button>
          </li>
        ))}
      </ul>

      <div className="flex items-center gap-2 border-t border-border p-3">
        <Input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && send()}
          placeholder="Add a comment…"
          aria-label="Add a comment"
        />
        <Button size="icon" aria-label="Post comment" onClick={send}>
          <Send />
        </Button>
      </div>
    </Panel>
  );
}
