import { useEffect, useState, type ReactNode } from "react";
import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import {
  Compass, Sparkles, Star, History, Globe2, PanelLeftClose, PanelLeftOpen, Search, Bell, CircleHelp,
  ChevronDown, Briefcase, LogOut, UserCircle2, Check, Layers, BookOpen, FileSearch, AppWindow, Boxes,
} from "lucide-react";
import { Logo, LogoMark } from "./Logo";
import { useApp } from "./app-context";
import { USER, PORTFOLIOS, DOMAINS, RECENT_APPS, FOCUS_AREAS } from "@/lib/bankx-data";
import {
  CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList,
} from "@/components/ui/command";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";

const NAV = [
  { to: "/dashboard", label: "Explore the Bank", icon: Compass },
  { to: "/discover", label: "Discover Knowledge", icon: Sparkles },
  { to: "/meridian", label: "Meridian workspace", icon: Globe2 },
] as const;
const FUTURE = [
  { label: "My Watchlist", icon: Star },
  { label: "Recent Explorations", icon: History },
];

export function Shell({ children }: { children: ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const path = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setSearchOpen((o) => !o); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className="flex min-h-screen w-full bg-background bg-aurora">
      <aside className={cn("sticky top-0 hidden h-screen shrink-0 flex-col border-r border-sidebar-border bg-sidebar text-sidebar-foreground transition-all md:flex", collapsed ? "w-[76px]" : "w-64")}>
        <div className="flex h-16 items-center px-4">{collapsed ? <LogoMark /> : <Logo inverse />}</div>
        <nav className="flex-1 space-y-1 px-3 py-4" aria-label="Main">
          {!collapsed && <p className="px-3 pb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-sidebar-foreground/80">Pathways</p>}
          {NAV.map((n) => {
            const active = path.startsWith(n.to);
            return (
              <Link key={n.to} to={n.to} title={n.label}
                className={cn("group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all",
                  active ? "bg-sidebar-accent text-sidebar-accent-foreground shadow-raised" : "text-sidebar-foreground/90 hover:bg-sidebar-accent/70 hover:text-sidebar-accent-foreground hover:shadow-raised")}>
                <n.icon className="size-5 shrink-0 text-sidebar-primary" />
                {!collapsed && <span className="truncate">{n.label}</span>}
              </Link>
            );
          })}
          {!collapsed && <p className="px-3 pb-2 pt-6 text-[10px] font-semibold uppercase tracking-[0.2em] text-sidebar-foreground/80">Coming soon</p>}
          {FUTURE.map((f) => (
            <div key={f.label} aria-disabled="true" title={`${f.label} — coming soon`}
              className="flex cursor-not-allowed items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-sidebar-foreground/70">
              <f.icon className="size-5 shrink-0 text-sidebar-primary/70" />
              {!collapsed && <span className="truncate">{f.label}</span>}
            </div>
          ))}
        </nav>
        <button onClick={() => setCollapsed((c) => !c)} className="m-3 flex items-center gap-2 rounded-xl px-3 py-2 text-xs text-sidebar-foreground/90 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
          aria-label={collapsed ? "Expand navigation" : "Collapse navigation"}>
          {collapsed ? <PanelLeftOpen className="size-4" /> : <><PanelLeftClose className="size-4" /> Collapse</>}
        </button>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-border bg-background/70 px-4 backdrop-blur-xl md:px-6">
          <div className="md:hidden"><LogoMark className="size-8" /></div>
          <button onClick={() => setSearchOpen(true)}
            className="flex h-10 min-w-0 flex-1 items-center gap-3 rounded-xl border border-border bg-muted/50 px-3 text-sm text-muted-foreground transition hover:border-primary/40 md:max-w-xl">
            <Search className="size-4 shrink-0" />
            <span className="truncate">Search domains, applications, modules, knowledge…</span>
            <kbd className="ml-auto hidden rounded-md border border-border px-1.5 font-mono text-[10px] sm:inline">⌘K</kbd>
          </button>
          <div className="ml-auto flex items-center gap-1.5">
            <PortfolioSelector />
            <Notifications />
            <Help />
            <UserMenu />
          </div>
        </header>
        <main className="flex-1 px-4 py-6 md:px-8 md:py-8">{children}</main>
      </div>
      <GlobalSearch open={searchOpen} onOpenChange={setSearchOpen} />
    </div>
  );
}

function PortfolioSelector() {
  const { portfolio, setPortfolio } = useApp();
  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="hidden h-10 items-center gap-2 rounded-xl border border-border px-3 text-sm hover:border-primary/40 lg:flex">
        <Briefcase className="size-4 text-accent" />
        <span className="text-muted-foreground">Portfolio</span>
        <span className="font-medium">{portfolio}</span>
        <ChevronDown className="size-3.5 text-muted-foreground" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56">
        <DropdownMenuLabel>Switch portfolio</DropdownMenuLabel>
        {PORTFOLIOS.map((p) => (
          <DropdownMenuItem key={p} onSelect={() => setPortfolio(p)}>
            <Briefcase className="size-4" /> {p}
            {p === portfolio && <Check className="ml-auto size-4 text-primary" />}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function Notifications() {
  const items = [
    { t: "Meridian health index dropped to 49", d: "Critical · 2h ago" },
    { t: "New ServiceNow source connected", d: "Ops & Infra · Yesterday" },
    { t: "Retail Banking coverage reached 86%", d: "Knowledge · 2 days ago" },
  ];
  return (
    <Popover>
      <PopoverTrigger aria-label="Notifications" className="relative flex size-10 items-center justify-center rounded-xl hover:bg-muted">
        <Bell className="size-[18px]" />
        <span className="absolute right-2 top-2 size-2 rounded-full bg-accent" />
      </PopoverTrigger>
      <PopoverContent align="end" className="w-80 p-0">
        <div className="border-b border-border px-4 py-3 text-sm font-semibold">Notifications</div>
        {items.map((i) => (
          <div key={i.t} className="border-b border-border px-4 py-3 last:border-0">
            <p className="text-sm">{i.t}</p><p className="text-xs text-muted-foreground">{i.d}</p>
          </div>
        ))}
      </PopoverContent>
    </Popover>
  );
}

function Help() {
  return (
    <Popover>
      <PopoverTrigger aria-label="Help and guidance" className="flex size-10 items-center justify-center rounded-xl hover:bg-muted">
        <CircleHelp className="size-[18px]" />
      </PopoverTrigger>
      <PopoverContent align="end" className="w-80 space-y-3 text-sm">
        <p className="font-semibold">Guidance</p>
        <p className="text-muted-foreground">Start with <b className="text-foreground">Explore the Bank</b> to browse domains, or <b className="text-foreground">Discover Knowledge</b> to ask a question in plain language.</p>
        <p className="text-muted-foreground">Press <kbd className="rounded border border-border px-1 font-mono text-xs">⌘K</kbd> anywhere to search.</p>
      </PopoverContent>
    </Popover>
  );
}

function UserMenu() {
  const navigate = useNavigate();
  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="flex items-center gap-2.5 rounded-xl py-1 pl-1 pr-2 hover:bg-muted">
        <span className="flex size-8 items-center justify-center rounded-lg bg-signal text-xs font-bold text-primary-foreground">{USER.initials}</span>
        <span className="hidden text-left leading-tight xl:block">
          <span className="block text-sm font-medium">{USER.name}</span>
          <span className="block text-[11px] text-muted-foreground">{USER.role}</span>
        </span>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-60">
        <DropdownMenuLabel className="font-normal">
          <p className="font-medium">{USER.name}</p>
          <p className="text-xs text-muted-foreground">{USER.role} · {USER.department}</p>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem><UserCircle2 className="size-4" /> Profile</DropdownMenuItem>
        <DropdownMenuItem onSelect={() => navigate({ to: "/" })}><LogOut className="size-4" /> Sign out</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function GlobalSearch({ open, onOpenChange }: { open: boolean; onOpenChange: (o: boolean) => void }) {
  const navigate = useNavigate();
  const go = (to: "/dashboard" | "/discover" | "/meridian") => { onOpenChange(false); navigate({ to }); };
  const subs = DOMAINS.flatMap((d) => d.subdomains.map((s) => ({ ...s, domain: d.name })));
  const sources = DOMAINS.flatMap((d) => d.sources ?? []);
  const modules = FOCUS_AREAS.find((f) => f.id === "modules")?.subsections ?? [];
  return (
    <CommandDialog open={open} onOpenChange={onOpenChange}>
      <CommandInput placeholder="Search across BANKX…" />
      <CommandList>
        <CommandEmpty>No matches. Try a domain name, application ID such as GLPOST01, or a topic.</CommandEmpty>
        <CommandGroup heading="Domains">
          {DOMAINS.map((d) => <CommandItem key={d.id} onSelect={() => go("/dashboard")}><d.icon className="size-4" /> {d.name}</CommandItem>)}
        </CommandGroup>
        <CommandGroup heading="Subdomains">
          {subs.map((s) => <CommandItem key={s.id} onSelect={() => go(s.to ?? "/dashboard")}><Layers className="size-4" /> {s.name}<span className="ml-auto text-xs text-muted-foreground">{s.domain}</span></CommandItem>)}
        </CommandGroup>
        <CommandGroup heading="Applications">
          {RECENT_APPS.map((a) => <CommandItem key={a.id} onSelect={() => go("/discover")}><AppWindow className="size-4" /> {a.name}<span className="ml-auto font-mono text-xs text-muted-foreground">{a.code}</span></CommandItem>)}
        </CommandGroup>
        <CommandGroup heading="Modules">
          {modules.map((m) => <CommandItem key={m} onSelect={() => go("/meridian")}><Boxes className="size-4" /> {m}</CommandItem>)}
        </CommandGroup>
        <CommandGroup heading="Knowledge articles">
          {["Application Health Index explained", "Settlement to ledger flow"].map((k) => <CommandItem key={k} onSelect={() => go("/meridian")}><BookOpen className="size-4" /> {k}</CommandItem>)}
        </CommandGroup>
        <CommandGroup heading="Evidence sources">
          {sources.map((s) => <CommandItem key={s.id} onSelect={() => go("/dashboard")}><FileSearch className="size-4" /> {s.name}</CommandItem>)}
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
}

export function PageHeader({ crumbs, title, description, actions }: {
  crumbs?: { label: string; to?: "/dashboard" | "/discover" | "/meridian" }[]; title: ReactNode; description?: string; actions?: ReactNode;
}) {
  return (
    <div className="mb-8">
      {crumbs && (
        <nav aria-label="Breadcrumb" className="mb-3 flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">
          {crumbs.map((c, i) => (
            <span key={c.label} className="flex items-center gap-1.5">
              {i > 0 && <span className="opacity-50">/</span>}
              {c.to ? <Link to={c.to} className="hover:text-primary">{c.label}</Link> : <span className="text-foreground">{c.label}</span>}
            </span>
          ))}
        </nav>
      )}
      <div className="grid grid-cols-[minmax(0,1fr)] gap-4 sm:flex sm:items-end sm:justify-between">
        <div className="min-w-0">
          <h1 className="font-display text-3xl font-semibold tracking-tight md:text-4xl">{title}</h1>
          {description && <p className="mt-2 max-w-2xl text-muted-foreground">{description}</p>}
        </div>
        {actions}
      </div>
    </div>
  );
}
