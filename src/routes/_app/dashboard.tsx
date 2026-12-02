import { useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Search, LayoutGrid, List, X, ChevronRight, ArrowUpRight, Clock, Briefcase, Building, UserCog, Plug, Plus, SlidersHorizontal, Bookmark } from "lucide-react";
import { DOMAINS, USER, type Domain } from "@/lib/bankx-data";
import { useApp } from "@/components/bankx/app-context";
import { Pathways } from "@/components/bankx/Pathways";
import { PageHeader } from "@/components/bankx/Shell";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

export const Route = createFileRoute("/_app/dashboard")({
  head: () => ({
    meta: [
      { title: "Explore the Bank · BANKX Connected Intelligence" },
      { name: "description", content: "Explore bank domains, subdomains and connected knowledge sources." },
      { property: "og:title", content: "Explore the Bank · BANKX" },
      { property: "og:description", content: "Explore bank domains, subdomains and connected knowledge sources." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Dashboard,
});

const CATEGORIES = ["Business", "Enablement", "Control"] as const;
const COVERAGE = ["High", "Medium", "Low"] as const;

function coverageTone(c: string) {
  return c === "High" ? "text-success bg-success/10 border-success/30" : c === "Medium" ? "text-warning bg-warning/10 border-warning/30" : "text-destructive bg-destructive/10 border-destructive/30";
}

function Dashboard() {
  const { portfolio } = useApp();
  const [q, setQ] = useState("");
  const [cats, setCats] = useState<string[]>([]);
  const [cov, setCov] = useState<string[]>([]);
  const [sort, setSort] = useState("default");
  const [view, setView] = useState<"map" | "list">("map");
  const [selected, setSelected] = useState<string>("retail-banking");

  const toggle = (arr: string[], set: (v: string[]) => void, v: string) => set(arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]);
  const activeCount = cats.length + cov.length + (q ? 1 : 0);

  const list = useMemo(() => {
    let r = DOMAINS.filter((d) =>
      (!q || `${d.name} ${d.description} ${d.subdomains.map((s) => s.name).join(" ")} ${(d.sources ?? []).map((s) => s.name).join(" ")}`.toLowerCase().includes(q.toLowerCase())) &&
      (!cats.length || cats.includes(d.category)) && (!cov.length || cov.includes(d.coverage)));
    if (sort === "az") r = [...r].sort((a, b) => a.name.localeCompare(b.name));
    if (sort === "coverage") r = [...r].sort((a, b) => b.coveragePct - a.coveragePct);
    return r;
  }, [q, cats, cov, sort]);

  const current = DOMAINS.find((d) => d.id === selected);
  const hour = 10;

  return (
    <div className="mx-auto max-w-[1400px]">
      <PageHeader
        title={<>Good {hour < 12 ? "morning" : "afternoon"}, <span className="text-signal">{USER.name}</span></>}
        description="Your personalised pathways into the bank's domains, applications and operational knowledge."
        actions={
          <div className="flex flex-wrap gap-2 text-xs">
            <Chip icon={UserCog} label={USER.role} />
            <Chip icon={Building} label={USER.department} />
            <Chip icon={Briefcase} label={portfolio} accent />
          </div>
        }
      />
      <Pathways active="explore" />

      <div className="mt-8 glass rounded-2xl p-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search domains, subdomains or sources…" aria-label="Search domains"
              className="h-11 w-full rounded-xl border border-border bg-background/60 pl-10 pr-3 text-sm outline-hidden focus:border-primary/60" />
          </div>
          <Select value={sort} onValueChange={setSort}>
            <SelectTrigger className="h-11 w-full rounded-xl lg:w-48" aria-label="Sort"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="default">Sort: Recommended</SelectItem>
              <SelectItem value="az">Sort: Name A–Z</SelectItem>
              <SelectItem value="coverage">Sort: Coverage</SelectItem>
            </SelectContent>
          </Select>
          <div className="flex rounded-xl border border-border p-1" role="group" aria-label="View">
            <button onClick={() => setView("map")} aria-pressed={view === "map"} className={cn("flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm", view === "map" ? "bg-muted text-foreground" : "text-muted-foreground")}><LayoutGrid className="size-4" /> Map</button>
            <button onClick={() => setView("list")} aria-pressed={view === "list"} className={cn("flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm", view === "list" ? "bg-muted text-foreground" : "text-muted-foreground")}><List className="size-4" /> List</button>
          </div>
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <SlidersHorizontal className="size-4 text-muted-foreground" />
          {CATEGORIES.map((c) => <FilterChip key={c} on={cats.includes(c)} onClick={() => toggle(cats, setCats, c)}>{c}</FilterChip>)}
          <span className="mx-1 h-4 w-px bg-border" />
          {COVERAGE.map((c) => <FilterChip key={c} on={cov.includes(c)} onClick={() => toggle(cov, setCov, c)}>{c} coverage</FilterChip>)}
          {activeCount > 0 && (
            <>
              <span className="ml-2 rounded-full bg-primary/15 px-2 py-0.5 text-xs text-primary">{activeCount} active</span>
              <button onClick={() => { setCats([]); setCov([]); setQ(""); }} className="text-xs text-muted-foreground hover:text-foreground">Clear all</button>
            </>
          )}
          <button onClick={() => toast.success("Search saved")} className="ml-auto flex items-center gap-1 text-xs text-muted-foreground hover:text-primary"><Bookmark className="size-3.5" /> Save search</button>
        </div>
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[minmax(0,1fr)_380px]">
        <div>
          {list.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-border p-12 text-center">
              <p className="font-medium">No domains match these filters</p>
              <p className="mt-1 text-sm text-muted-foreground">Try removing a filter or searching for a broader term such as “ledger”.</p>
            </div>
          ) : view === "map" ? (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {list.map((d) => <DomainTile key={d.id} d={d} on={selected === d.id} onSelect={() => setSelected(d.id)} />)}
              <div className="flex min-h-[150px] flex-col items-center justify-center rounded-2xl border border-dashed border-border text-sm text-muted-foreground">
                <Plus className="mb-2 size-5" /> More domains coming
              </div>
            </div>
          ) : (
            <div className="overflow-hidden rounded-2xl border border-border">
              {list.map((d) => (
                <button key={d.id} onClick={() => setSelected(d.id)} className={cn("grid w-full grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 border-b border-border px-4 py-3 text-left last:border-0 hover:bg-muted/40", selected === d.id && "bg-muted/60")}>
                  <d.icon className="size-5 text-primary" />
                  <span className="min-w-0"><span className="block font-medium">{d.name}</span><span className="block truncate text-xs text-muted-foreground">{d.description}</span></span>
                  <span className={cn("rounded-full border px-2 py-0.5 text-[11px]", coverageTone(d.coverage))}>{d.coverage}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        <aside className="space-y-6">
          {current && <DomainPanel d={current} />}
          <div className="glass rounded-2xl p-5">
            <h3 className="flex items-center gap-2 text-sm font-semibold"><Clock className="size-4 text-accent" /> Recently viewed</h3>
            <ul className="mt-3 space-y-1 text-sm">
              {[{ l: "Meridian · Application Health Index", t: "12 min ago", to: "/meridian" as const }, { l: "Trade Settlement Service", t: "Yesterday", to: "/discover" as const }, { l: "Ops & Infra · ServiceNow", t: "2 days ago", to: "/dashboard" as const }].map((r) => (
                <li key={r.l}><Link to={r.to} className="flex items-center justify-between gap-3 rounded-lg px-2 py-2 hover:bg-muted/50"><span className="truncate">{r.l}</span><span className="shrink-0 text-xs text-muted-foreground">{r.t}</span></Link></li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}

function Chip({ icon: Icon, label, accent }: { icon: typeof Briefcase; label: string; accent?: boolean }) {
  return <span className={cn("flex items-center gap-1.5 rounded-full border px-3 py-1.5", accent ? "border-accent/40 bg-accent/10 text-accent" : "border-border bg-card/60")}><Icon className="size-3.5" /> {label}</span>;
}

function FilterChip({ on, onClick, children }: { on: boolean; onClick: () => void; children: React.ReactNode }) {
  return <button onClick={onClick} aria-pressed={on} className={cn("flex items-center gap-1 rounded-full border px-3 py-1 text-xs transition", on ? "border-primary/60 bg-primary/15 text-primary" : "border-border text-muted-foreground hover:text-foreground")}>{children}{on && <X className="size-3" />}</button>;
}

function DomainTile({ d, on, onSelect }: { d: Domain; on: boolean; onSelect: () => void }) {
  const count = d.sources ? d.sources.length : d.subdomains.length;
  return (
    <button onClick={onSelect} aria-pressed={on}
      className={cn("group relative flex min-h-[150px] flex-col overflow-hidden rounded-2xl border p-5 text-left transition", on ? "border-primary/60 bg-card shadow-glow" : "border-border bg-card/50 hover:border-primary/30 hover:bg-card")}>
      <div className="flex items-start justify-between">
        <span className="flex size-11 items-center justify-center rounded-xl border border-border bg-background/50"><d.icon className="size-5 text-primary" /></span>
        <span className={cn("rounded-full border px-2 py-0.5 text-[11px] font-medium", coverageTone(d.coverage))}>{d.coverage}</span>
      </div>
      <h3 className="mt-4 font-display text-base font-semibold">{d.name}</h3>
      <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">{d.description}</p>
      <div className="mt-auto flex items-center gap-3 pt-4 text-xs text-muted-foreground">
        <span>{count} {d.sources ? "sources" : "subdomains"}</span>
        <span className="h-1 flex-1 overflow-hidden rounded-full bg-muted"><span className="block h-full bg-signal" style={{ width: `${d.coveragePct}%` }} /></span>
        <span>{d.coveragePct}%</span>
      </div>
    </button>
  );
}

function DomainPanel({ d }: { d: Domain }) {
  return (
    <div className="glass rounded-2xl p-5">
      <div className="flex items-center gap-3">
        <span className="flex size-11 items-center justify-center rounded-xl bg-signal text-primary-foreground"><d.icon className="size-5" /></span>
        <div className="min-w-0"><h3 className="truncate font-display text-lg font-semibold">{d.name}</h3><p className="text-xs text-muted-foreground">Updated {d.updated} · {d.category}</p></div>
      </div>
      <p className="mt-3 text-sm text-muted-foreground">{d.description}</p>
      {d.sources ? (
        <>
          <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">Connected sources</p>
          <div className="mt-2 grid grid-cols-2 gap-2">
            {d.sources.map((s) => (
              <div key={s.id} className="rounded-xl border border-border bg-background/40 p-3">
                <s.icon className="size-5 text-primary" />
                <p className="mt-2 text-sm font-medium">{s.name}</p>
                <p className="text-[11px] text-muted-foreground">{s.description}</p>
              </div>
            ))}
            <div className="flex items-center justify-center gap-1 rounded-xl border border-dashed border-border p-3 text-xs text-muted-foreground"><Plug className="size-4" /> Add source</div>
          </div>
        </>
      ) : (
        <>
          <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">Subdomains</p>
          <div className="mt-2 space-y-2">
            {d.subdomains.map((s) => {
              const body = (
                <>
                  <s.icon className="size-5 shrink-0 text-primary" />
                  <span className="min-w-0 flex-1"><span className="block text-sm font-medium">{s.name}</span><span className="block text-xs text-muted-foreground">{s.description}</span></span>
                  {s.to ? <ArrowUpRight className="size-4 shrink-0 text-primary" /> : <ChevronRight className="size-4 shrink-0 text-muted-foreground" />}
                </>
              );
              return s.to ? (
                <Link key={s.id} to={s.to} className="flex items-center gap-3 rounded-xl border border-primary/30 bg-primary/5 p-3 hover:bg-primary/10">{body}</Link>
              ) : (
                <button key={s.id} onClick={() => toast(`${s.name} pathway is being prepared`)} className="flex w-full items-center gap-3 rounded-xl border border-border p-3 text-left hover:bg-muted/40">{body}</button>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}
