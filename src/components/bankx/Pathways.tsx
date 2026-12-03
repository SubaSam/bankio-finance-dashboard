import { Link } from "@tanstack/react-router";
import { Compass, Sparkles, Star, History, Lock } from "lucide-react";
import { cn } from "@/lib/utils";

const PATHS = [
  { id: "explore", label: "Explore the Bank", desc: "Navigate domains & applications", icon: Compass, to: "/dashboard" as const },
  { id: "discover", label: "Discover Knowledge", desc: "Ask in natural language", icon: Sparkles, to: "/discover" as const },
  { id: "watch", label: "My Watchlist", desc: "Followed applications", icon: Star },
  { id: "recent", label: "Recent Explorations", desc: "Your exploration trail", icon: History },
];

export function Pathways({ active }: { active: "explore" | "discover" }) {
  return (
    <div role="tablist" aria-label="Pathways" className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      {PATHS.map((p) => {
        const on = p.id === active;
        const inner = (
          <>
            <span className={cn("flex size-10 shrink-0 items-center justify-center rounded-xl border border-sidebar-border shadow-raised", on ? "bg-signal text-primary-foreground" : "bg-sidebar-accent text-sidebar-primary")}>
              <p.icon className="size-5" />
            </span>
            <span className="min-w-0">
              <span className="block truncate text-sm font-semibold text-sidebar-foreground">{p.label}</span>
              <span className="block truncate text-xs text-sidebar-foreground/80">{p.to ? p.desc : "Coming soon"}</span>
            </span>
            {!p.to && <Lock className="ml-auto size-3.5 shrink-0 text-sidebar-primary/80" />}
          </>
        );
        const cls = cn(
          "flex items-center gap-3 rounded-2xl border p-3 text-left transition-all duration-200",
          on
            ? "border-sidebar-primary/70 bg-sidebar-accent text-sidebar-accent-foreground shadow-raised"
            : p.to
              ? "border-sidebar-border bg-sidebar text-sidebar-foreground shadow-raised hover:-translate-y-0.5 hover:border-sidebar-primary/60 hover:bg-sidebar-accent active:translate-y-0 active:shadow-none"
              : "cursor-not-allowed border-dashed border-sidebar-border bg-sidebar/90 text-sidebar-foreground",
        );
        return p.to ? (
          <Link key={p.id} to={p.to} role="tab" aria-selected={on} className={cls}>{inner}</Link>
        ) : (
          <div key={p.id} role="tab" aria-selected={false} aria-disabled="true" className={cls}>{inner}</div>
        );
      })}
    </div>
  );
}
