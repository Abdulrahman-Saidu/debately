import { useRouter } from "@tanstack/react-router";
import { ChevronLeft } from "lucide-react";
import { cn } from "@/lib/utils";

/** Universal top-left circular back button. Required on every non-nav'd screen. */
export function BackButton({ className, to }: { className?: string; to?: string }) {
  const router = useRouter();
  return (
    <button
      type="button"
      aria-label="Go back"
      onClick={() => (to ? router.navigate({ to }) : router.history.back())}
      className={cn(
        "absolute left-4 top-4 z-30 grid size-11 place-items-center rounded-full bg-surface text-muted-foreground",
        "border border-border transition-colors duration-150 ease-out hover:bg-elevated hover:text-foreground",
        className,
      )}
    >
      <ChevronLeft className="size-5" />
    </button>
  );
}
