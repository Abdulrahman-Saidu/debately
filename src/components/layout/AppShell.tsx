import { Link, useRouterState } from "@tanstack/react-router";
import type { ReactNode } from "react";
import {
  Home,
  Swords,
  Radio,
  Library,
  Trophy,
  Users,
  MoreHorizontal,
  Search,
  Settings,
  Bell,
  Inbox,
  UserPlus,
  Zap,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { me, avatarUrl } from "@/lib/mock";
import { Button } from "@/components/ui/button";

const NAV = [
  { to: "/", label: "Home", icon: Home },
  { to: "/debate", label: "Debate", icon: Swords },
  { to: "/watch", label: "Watch Live", icon: Radio },
  { to: "/topics", label: "Topics", icon: Library },
  { to: "/rankings", label: "Rankings", icon: Trophy },
  { to: "/community", label: "Community", icon: Users },
  { to: "/more", label: "More", icon: MoreHorizontal },
] as const;

const MOBILE_NAV = [
  { to: "/", label: "Home", icon: Home },
  { to: "/topics", label: "Topics", icon: Library },
  { to: "/watch", label: "Watch", icon: Radio },
  { to: "/rankings", label: "Rankings", icon: Trophy },
  { to: "/more", label: "More", icon: MoreHorizontal },
] as const;

function Sidebar() {
  const path = useRouterState({ select: (s) => s.location.pathname });
  return (
    <aside className="fixed inset-y-0 left-0 hidden w-[240px] flex-col border-r border-border bg-surface px-3 py-4 md:flex">
      <Link to="/" className="mb-6 flex items-center gap-2 px-2">
        <span className="grid size-6 place-items-center rounded-sm bg-primary-500 text-[12px] font-extrabold">
          D
        </span>
        <span className="text-[20px] font-extrabold tracking-tight">Debately</span>
      </Link>

      <nav className="flex flex-col gap-1">
        {NAV.map((item) => {
          const active = item.to === "/" ? path === "/" : path.startsWith(item.to);
          return (
            <Link
              key={item.to}
              to={item.to}
              className={cn(
                "relative flex h-11 items-center gap-3 rounded-md px-3 text-[14px] font-medium text-secondary transition-colors duration-150 ease-out hover:bg-elevated hover:text-foreground",
                active && "bg-elevated text-foreground",
              )}
            >
              {active && (
                <span className="absolute left-0 h-6 w-1 rounded-full bg-team-a" aria-hidden />
              )}
              <item.icon className={cn("size-5", active && "text-primary-300")} />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="mt-6 rounded-lg bg-gradient-to-br from-[#0f6f66] to-primary-700 p-4">
        <p className="text-[14px] font-bold">Debately Pro</p>
        <p className="mt-1 text-[12px] text-secondary">Deeper stats, custom themes, no ads.</p>
        <Button size="sm" variant="secondary" className="mt-3 w-full">
          Try Pro
        </Button>
      </div>

      <div className="mt-auto flex flex-col gap-2 pt-4">
        <Link
          to="/search"
          className="flex h-11 items-center gap-3 rounded-md px-3 text-[14px] text-secondary hover:bg-elevated hover:text-foreground"
        >
          <Search className="size-5" />
          Search
        </Link>
        <Link
          to="/profile"
          className="flex h-11 items-center gap-3 rounded-md px-2 hover:bg-elevated"
        >
          <img src={avatarUrl(me.name)} alt="" className="size-8 rounded-full bg-elevated" />
          <span className="min-w-0 flex-1 truncate text-[14px] font-semibold">{me.name}</span>
          <span className="tabular rounded-full bg-elevated px-2 py-0.5 text-[12px]">
            {me.rating}
          </span>
        </Link>
        <div className="flex items-center justify-between px-1">
          {[
            { icon: UserPlus, label: "Friends", count: 3 },
            { icon: Inbox, label: "Inbox", count: 2 },
            { icon: Bell, label: "Notifications", count: 5 },
          ].map((i) => (
            <button
              key={i.label}
              aria-label={i.label}
              className="relative grid size-11 place-items-center rounded-md text-secondary hover:bg-elevated hover:text-foreground"
            >
              <i.icon className="size-5" />
              <span className="tabular absolute right-1 top-1 rounded-full bg-primary-500 px-1 text-[10px] font-bold">
                {i.count}
              </span>
            </button>
          ))}
          <Link
            to="/settings"
            aria-label="Settings"
            className="grid size-11 place-items-center rounded-md text-secondary hover:bg-elevated hover:text-foreground"
          >
            <Settings className="size-5" />
          </Link>
        </div>
      </div>
    </aside>
  );
}

function BottomNav() {
  const path = useRouterState({ select: (s) => s.location.pathname });
  return (
    <>
      <Link
        to="/debate"
        className="fixed bottom-[68px] left-1/2 z-40 flex h-11 -translate-x-1/2 items-center gap-2 rounded-full bg-primary-500 px-6 text-[14px] font-bold shadow-md md:hidden"
      >
        <Zap className="size-5" />
        Quick Debate
      </Link>
      <nav className="fixed inset-x-0 bottom-0 z-30 flex h-14 items-stretch border-t border-border bg-surface pb-[env(safe-area-inset-bottom)] md:hidden">
        {MOBILE_NAV.map((item) => {
          const active = item.to === "/" ? path === "/" : path.startsWith(item.to);
          return (
            <Link
              key={item.to}
              to={item.to}
              className={cn(
                "flex min-w-11 flex-1 flex-col items-center justify-center gap-1 text-[12px]",
                active ? "text-primary-300" : "text-subtle",
              )}
            >
              <item.icon className="size-5" />
              {item.label}
            </Link>
          );
        })}
      </nav>
    </>
  );
}

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-canvas">
      <Sidebar />
      <main className="px-4 pb-32 pt-6 md:ml-[240px] md:px-8 md:pb-12">{children}</main>
      <BottomNav />
    </div>
  );
}
