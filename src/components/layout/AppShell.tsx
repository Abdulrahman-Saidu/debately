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
  Sun,
  Moon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { me, avatarUrl } from "@/lib/mock";
import { Button } from "@/components/ui/button";
import { useTheme } from "@/lib/theme";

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

export function ThemeToggle({ className }: { className?: string }) {
  const { theme, toggle } = useTheme();
  return (
    <button
      onClick={toggle}
      aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
      className={cn(
        "grid size-11 place-items-center rounded-md text-muted-foreground transition-colors hover:bg-elevated hover:text-foreground",
        className,
      )}
    >
      {theme === "dark" ? <Sun className="size-5" /> : <Moon className="size-5" />}
    </button>
  );
}

function Sidebar() {
  const path = useRouterState({ select: (s) => s.location.pathname });
  return (
    <aside className="fixed inset-y-0 left-0 hidden w-[240px] flex-col border-r border-border bg-surface px-3 py-4 md:flex">
      <Link to="/" className="mb-6 flex items-center gap-2 px-2">
        <span className="grid size-7 place-items-center rounded-sm bg-primary-500 text-[13px] font-extrabold text-white">
          D
        </span>
        <span className="text-[20px] font-extrabold tracking-tight text-foreground">Debately</span>
      </Link>

      <nav className="flex flex-col gap-1">
        {NAV.map((item) => {
          const active = item.to === "/" ? path === "/" : path.startsWith(item.to);
          return (
            <Link
              key={item.to}
              to={item.to}
              className={cn(
                "relative flex h-11 items-center gap-3 rounded-md px-3 text-[15px] font-semibold text-muted-foreground transition-colors duration-150 ease-out hover:bg-elevated hover:text-foreground",
                active && "bg-elevated text-foreground",
              )}
            >
              {active && (
                <span className="absolute left-0 h-6 w-1 rounded-full bg-team-a" aria-hidden />
              )}
              <item.icon className={cn("size-5", active ? "text-brand-text" : "opacity-80")} />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="mt-6 rounded-lg border border-primary-500/40 bg-primary-700 p-4">
        <p className="text-[14px] font-bold text-white">Debately Pro</p>
        <p className="mt-1 text-[12px] text-primary-100">Deeper stats, custom themes, no ads.</p>
        <Button size="sm" variant="secondary" className="mt-3 w-full">
          Try Pro
        </Button>
      </div>

      <div className="mt-auto flex flex-col gap-2 pt-4">
        <Link
          to="/search"
          className="flex h-11 items-center gap-3 rounded-md px-3 text-[15px] font-medium text-muted-foreground hover:bg-elevated hover:text-foreground"
        >
          <Search className="size-5" />
          Search
        </Link>
        <Link
          to="/profile"
          className="flex h-11 items-center gap-3 rounded-md px-2 hover:bg-elevated"
        >
          <img src={avatarUrl(me.name)} alt="" className="size-8 rounded-full bg-elevated" />
          <span className="min-w-0 flex-1 truncate text-[14px] font-semibold text-foreground">
            {me.name}
          </span>
          <span className="tabular rounded-full bg-elevated px-2 py-0.5 text-[12px] font-semibold text-foreground">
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
              className="relative grid size-11 place-items-center rounded-md text-muted-foreground hover:bg-elevated hover:text-foreground"
            >
              <i.icon className="size-5" />
              <span className="tabular absolute right-0.5 top-0.5 rounded-full bg-primary-500 px-1 text-[10px] font-bold text-white">
                {i.count}
              </span>
            </button>
          ))}
          <ThemeToggle />
          <Link
            to="/settings"
            aria-label="Settings"
            className="grid size-11 place-items-center rounded-md text-muted-foreground hover:bg-elevated hover:text-foreground"
          >
            <Settings className="size-5" />
          </Link>
        </div>
      </div>
    </aside>
  );
}

function MobileTopBar() {
  return (
    <header className="sticky top-0 z-30 -mx-4 mb-4 flex h-14 items-center gap-3 border-b border-border bg-surface px-4 md:hidden">
      <Link to="/profile" className="flex min-w-0 items-center gap-2">
        <img src={avatarUrl(me.name)} alt="" className="size-8 shrink-0 rounded-full bg-elevated" />
        <span className="tabular rounded-full bg-elevated px-2 py-0.5 text-[12px] font-bold text-foreground">
          {me.rating}
        </span>
      </Link>

      <Link
        to="/"
        className="absolute left-1/2 flex -translate-x-1/2 items-center gap-1.5"
        aria-label="Debately home"
      >
        <span className="grid size-6 place-items-center rounded-sm bg-primary-500 text-[12px] font-extrabold text-white">
          D
        </span>
        <span className="text-[17px] font-extrabold tracking-tight text-foreground">Debately</span>
      </Link>

      <div className="ml-auto flex items-center">
        <ThemeToggle className="size-10" />
        <Link
          to="/search"
          aria-label="Search"
          className="grid size-10 place-items-center rounded-md text-muted-foreground hover:bg-elevated hover:text-foreground"
        >
          <Search className="size-5" />
        </Link>
      </div>
    </header>
  );
}

function BottomNav() {
  const path = useRouterState({ select: (s) => s.location.pathname });
  return (
    <>
      <Link
        to="/debate"
        className="fixed bottom-[108px] left-1/2 z-40 flex h-11 -translate-x-1/2 items-center gap-2 rounded-full bg-primary-500 px-6 text-[14px] font-bold text-white shadow-md md:hidden"
      >
        <Zap className="size-5" />
        Quick Debate
      </Link>
      <nav className="fixed inset-x-0 bottom-0 z-30 flex h-16 items-stretch border-t border-border bg-surface pb-[calc(20px+env(safe-area-inset-bottom))] md:hidden">
        {MOBILE_NAV.map((item) => {
          const active = item.to === "/" ? path === "/" : path.startsWith(item.to);
          return (
            <Link
              key={item.to}
              to={item.to}
              className={cn(
                "flex min-w-11 flex-1 flex-col items-center justify-center gap-1.5 pt-1 text-[11px] font-semibold tracking-tight",
                active ? "text-brand-text" : "text-muted-foreground",
              )}
            >
              <item.icon className="size-[26px]" strokeWidth={active ? 2.4 : 1.9} />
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
      <main className="px-4 pb-40 pt-0 md:ml-[240px] md:px-8 md:pb-12 md:pt-6">
        <MobileTopBar />
        {children}
      </main>
      <BottomNav />
    </div>
  );
}
