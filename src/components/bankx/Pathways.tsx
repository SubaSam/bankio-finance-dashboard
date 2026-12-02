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
            <span className={cn("flex size-10 shrink-0 items-center justify-center rounded-xl", on ? "bg-signal text-primary-foreground" : "bg-muted text-muted-foreground")}>
              <p.icon className="size-5" />
            </span>
            <span className="min-w-0">
              <span className="block truncate text-sm font-semibold">{p.label}</span>
              <span className="block truncate text-xs text-muted-foreground">{p.to ? p.desc : "Coming soon"}</span>
            </span>
            {!p.to && <Lock className="ml-auto size-3.5 shrink-0 text-muted-foreground" />}
          </>
        );
        const cls = cn("flex items-center gap-3 rounded-2xl border p-3 text-left transition",
          on ? "border-primary/50 bg-card shadow-glow" : p.to ? "border-border bg-card/50 hover:border-primary/30" : "cursor-not-allowed border-dashed border-border opacity-50");
        return p.to ? (
          <Link key={p.id} to={p.to} role="tab" aria-selected={on} className={cls}>{inner}</Link>
        ) : (
          <div key={p.id} role="tab" aria-selected={false} aria-disabled="true" className={cls}>{inner}</div>
        );
      })}
    </div>
  );
}
