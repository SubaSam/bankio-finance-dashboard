import { useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Search, Sparkles, Mic, X, ArrowRight, Loader2, FileText, ListTree, History, AlertTriangle, CloudOff, MessageSquareDashed, ArrowUpRight, Github, Ticket, Database } from "lucide-react";
import { RECENT_APPS, SUGGESTED_QUESTIONS } from "@/lib/bankx-data";
import { Pathways } from "@/components/bankx/Pathways";
import { PageHeader } from "@/components/bankx/Shell";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

export const Route = createFileRoute("/_app/discover")({
  head: () => ({
    meta: [
      { title: "Discover Knowledge · BANKX Connected Intelligence" },
      { name: "description", content: "Ask natural-language questions across bank applications and operational evidence." },
      { property: "og:title", content: "Discover Knowledge · BANKX" },
      { property: "og:description", content: "Ask natural-language questions across bank applications and operational evidence." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Discover,
});

type Status = "idle" | "loading" | "answer" | "partial" | "error";

function Discover() {
  const [appQ, setAppQ] = useState("");
  const [appDomain, setAppDomain] = useState("all");
  const [selectedApp, setSelectedApp] = useState<string | null>(null);
  const [question, setQuestion] = useState("");
  const [asked, setAsked] = useState("");
  const [scope, setScope] = useState("all");
  const [status, setStatus] = useState<Status>("idle");
  const [recent, setRecent] = useState<string[]>(["Where is WS-BUS-DATE used?", "Tax on interest"]);
  const [detail, setDetail] = useState(false);
  const [evidence, setEvidence] = useState(false);

  const apps = useMemo(() => RECENT_APPS.filter((a) =>
    (!appQ || `${a.name} ${a.code}`.toLowerCase().includes(appQ.toLowerCase())) && (appDomain === "all" || a.domain === appDomain)), [appQ, appDomain]);

  const ask = (text = question) => {
    const t = text.trim();
    if (!t) { toast.error("Type a question first"); return; }
    setQuestion(t); setAsked(t); setStatus("loading"); setDetail(false); setEvidence(false);
    setRecent((r) => [t, ...r.filter((x) => x !== t)].slice(0, 5));
    setTimeout(() => {
      const l = t.toLowerCase();
      setStatus(l.includes("error") ? "error" : l.includes("break") ? "partial" : "answer");
    }, 1400);
  };

  return (
    <div className="mx-auto max-w-[1400px]">
      <PageHeader crumbs={[{ label: "Home", to: "/dashboard" }, { label: "Discover Knowledge" }]} title="Discover Knowledge"
        description="Ask the bank a question. Answers are grounded in connected applications and evidence sources." />
      <Pathways active="discover" />

      <section className="mt-10">
        <div className="mb-4 grid grid-cols-[minmax(0,1fr)] gap-3 sm:flex sm:items-center sm:justify-between">
          <h2 className="font-display text-xl font-semibold">Recently Explored Applications</h2>
          <div className="flex gap-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <input value={appQ} onChange={(e) => setAppQ(e.target.value)} placeholder="Name or application ID" aria-label="Search applications"
                className="h-10 w-full rounded-xl border border-border bg-card/60 pl-9 pr-3 text-sm outline-hidden focus:border-primary/60 sm:w-60" />
            </div>
            <Select value={appDomain} onValueChange={setAppDomain}>
              <SelectTrigger className="h-10 w-44 rounded-xl" aria-label="Filter by domain"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All domains</SelectItem>
                <SelectItem value="Retail Banking">Retail Banking</SelectItem>
                <SelectItem value="HR & Finance">HR & Finance</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        {apps.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-border p-8 text-center text-sm text-muted-foreground">No applications match. Try an application ID such as <span className="font-mono text-foreground">GLPOST01</span>.</div>
        ) : (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {apps.map((a) => (
              <button key={a.id} onClick={() => { setSelectedApp(a.id === selectedApp ? null : a.id); setScope(a.id === selectedApp ? "all" : a.code); }}
                aria-pressed={selectedApp === a.id}
                className={cn("group flex flex-col rounded-2xl border p-4 text-left transition", selectedApp === a.id ? "border-primary/60 bg-card shadow-glow" : "border-border bg-card/50 hover:border-primary/30")}>
                <span className="flex size-10 items-center justify-center rounded-xl bg-muted"><a.icon className="size-5 text-primary" /></span>
                <span className="mt-3 line-clamp-2 text-sm font-semibold">{a.name}</span>
                <span className="mt-1 font-mono text-xs text-muted-foreground">{a.code}</span>
              </button>
            ))}
          </div>
        )}
      </section>

      <section className="mt-10 grid gap-6 xl:grid-cols-[minmax(0,1fr)_300px]">
        <div className="relative overflow-hidden rounded-3xl border border-primary/30 bg-card p-6 shadow-glow">
          <div className="pointer-events-none absolute inset-0 bg-aurora opacity-80" />
          <div className="relative">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="flex items-center gap-2 font-display text-xl font-semibold"><Sparkles className="size-5 text-primary" /> Ask a Question</h2>
              <Select value={scope} onValueChange={setScope}>
                <SelectTrigger className="h-9 w-56 rounded-xl" aria-label="Search scope"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Scope: All applications</SelectItem>
                  {RECENT_APPS.map((a) => <SelectItem key={a.code} value={a.code}>Scope: {a.code}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div className="mt-4 rounded-2xl border border-border bg-background/70 p-3 focus-within:border-primary/60">
              <textarea value={question} onChange={(e) => setQuestion(e.target.value)} rows={3} aria-label="Your question"
                onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); ask(); } }}
                placeholder="Ask about an application, operational risk, service dependency, incident trend, or modernisation opportunity."
                className="w-full resize-none bg-transparent text-base outline-hidden placeholder:text-muted-foreground" />
              <div className="flex items-center gap-2">
                <button onClick={() => toast("Listening… voice input is a preview capability")} aria-label="Voice input" className="flex size-9 items-center justify-center rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground"><Mic className="size-4" /></button>
                {question && <button onClick={() => setQuestion("")} aria-label="Clear question" className="flex size-9 items-center justify-center rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground"><X className="size-4" /></button>}
                <button onClick={() => ask()} disabled={status === "loading"} className="ml-auto flex h-10 items-center gap-2 rounded-xl bg-signal px-5 text-sm font-semibold text-primary-foreground disabled:opacity-60">
                  {status === "loading" ? <Loader2 className="size-4 animate-spin" /> : <>Ask <ArrowRight className="size-4" /></>}
                </button>
              </div>
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <span className="text-xs text-muted-foreground">Try:</span>
              {SUGGESTED_QUESTIONS.map((s) => <button key={s} onClick={() => ask(s)} className="rounded-full border border-border bg-background/50 px-3 py-1 text-xs hover:border-primary/50 hover:text-primary">{s}</button>)}
            </div>
          </div>
        </div>
        <div className="glass rounded-3xl p-5">
          <h3 className="flex items-center gap-2 text-sm font-semibold"><History className="size-4 text-accent" /> Recent questions</h3>
          <ul className="mt-3 space-y-1">
            {recent.map((r) => <li key={r}><button onClick={() => ask(r)} className="w-full truncate rounded-lg px-2 py-2 text-left text-sm hover:bg-muted/50">{r}</button></li>)}
          </ul>
        </div>
      </section>

      <section className="mt-8" aria-live="polite">
        {status === "idle" && (
          <div className="flex flex-col items-center rounded-3xl border border-dashed border-border p-12 text-center">
            <MessageSquareDashed className="size-8 text-muted-foreground" />
            <p className="mt-3 font-medium">Your integrated summary will appear here</p>
            <p className="mt-1 text-sm text-muted-foreground">Pick a suggestion or write your own question to begin.</p>
          </div>
        )}
        {status === "loading" && (
          <div className="rounded-3xl border border-border bg-card/60 p-6">
            <p className="flex items-center gap-2 text-sm text-primary"><Loader2 className="size-4 animate-spin" /> Reading GitHub, APM, ServiceNow and CMDB for “{asked}”…</p>
            <div className="mt-5 space-y-3">{[90, 75, 60].map((w) => <div key={w} className="h-3 animate-pulse rounded-full bg-muted" style={{ width: `${w}%` }} />)}</div>
          </div>
        )}
        {status === "error" && (
          <div className="flex items-start gap-3 rounded-3xl border border-destructive/40 bg-destructive/10 p-6">
            <AlertTriangle className="size-5 shrink-0 text-destructive" />
            <div><p className="font-medium">We couldn't generate an answer</p><p className="mt-1 text-sm text-muted-foreground">Something went wrong while reading sources. Try again, or narrow the scope to one application.</p>
              <button onClick={() => ask(asked)} className="mt-3 rounded-lg border border-border px-3 py-1.5 text-sm hover:bg-muted">Try again</button></div>
          </div>
        )}
        {(status === "answer" || status === "partial") && (
          <div className="overflow-hidden rounded-3xl border border-border bg-card">
            {status === "partial" && (
              <div className="flex items-center gap-2 border-b border-warning/30 bg-warning/10 px-6 py-2.5 text-xs text-warning">
                <CloudOff className="size-4" /> Partial answer — ServiceNow was unavailable, so incident history is not included.
              </div>
            )}
            <div className="p-6">
              <div className="flex flex-wrap items-center gap-2">
                <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em]"><Sparkles className="size-4 text-primary" /> Integrated Summary</span>
                <span className="ml-auto rounded-full bg-violet/15 px-2.5 py-1 text-[11px] font-medium text-violet">AI insight</span>
                <span className="rounded-full bg-muted px-2.5 py-1 text-[11px] font-medium">Technical · Business</span>
              </div>
              <p className="mt-4 font-display text-xl leading-relaxed">
                <span className="font-mono text-primary">TRDSETL1</span> and <span className="font-mono text-primary">GLPOST01</span> post settlement entries to the ledger: TRDSETL1 writes settled trades to SETLFILE, which GLPOST01 reads to create the general ledger postings.
              </p>
              <div className="mt-6 grid gap-3 md:grid-cols-2">
                {[
                  { code: "TRDSETL1", name: "Trade Settlement Service", why: "Produces SETLFILE containing settled trade records consumed downstream.", level: "High" },
                  { code: "GLPOST01", name: "General Ledger Posting Service", why: "Reads SETLFILE and creates the corresponding general ledger postings.", level: status === "partial" ? "Medium" : "High" },
                ].map((a) => (
                  <div key={a.code} className="rounded-2xl border border-border bg-background/40 p-4">
                    <div className="flex items-center justify-between gap-2">
                      <p className="min-w-0 truncate text-sm font-semibold">{a.name}</p>
                      <span className={cn("shrink-0 rounded-full border px-2 py-0.5 text-[11px] font-semibold", a.level === "High" ? "border-success/40 bg-success/10 text-success" : "border-warning/40 bg-warning/10 text-warning")}>{a.level}</span>
                    </div>
                    <p className="font-mono text-xs text-muted-foreground">{a.code}</p>
                    <p className="mt-2 text-sm text-muted-foreground">{a.why}</p>
                  </div>
                ))}
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <button onClick={() => setDetail((d) => !d)} aria-expanded={detail} className="flex items-center gap-2 rounded-xl border border-border px-4 py-2.5 text-sm font-medium hover:border-primary/50"><ListTree className="size-4" /> {detail ? "Hide" : "Show"} Detailed Answer</button>
                <button onClick={() => setEvidence((d) => !d)} aria-expanded={evidence} className="flex items-center gap-2 rounded-xl bg-signal px-4 py-2.5 text-sm font-semibold text-primary-foreground"><FileText className="size-4" /> {evidence ? "Hide" : "Show"} Evidence</button>
              </div>
              {detail && (
                <div className="mt-6 space-y-3 border-t border-border pt-6 text-sm leading-relaxed text-muted-foreground">
                  <p><b className="text-foreground">1. Settlement.</b> At end of day, TRDSETL1 confirms matched trades and writes one record per settled trade to SETLFILE.</p>
                  <p><b className="text-foreground">2. Hand-off.</b> SETLFILE is a batch file dependency; GLPOST01 is scheduled after TRDSETL1 completes.</p>
                  <p><b className="text-foreground">3. Posting.</b> GLPOST01 maps each record to debit and credit ledger entries using the business date.</p>
                  <Link to="/meridian" className="inline-flex items-center gap-1 text-primary hover:underline">Open in Meridian workspace <ArrowUpRight className="size-3.5" /></Link>
                </div>
              )}
              {evidence && (
                <div className="mt-6 grid gap-2 border-t border-border pt-6 sm:grid-cols-3">
                  {[{ i: Github, s: "GitHub", d: "TRDSETL1/src/write-setlfile.cbl" }, { i: Database, s: "CMDB", d: "Dependency: TRDSETL1 → GLPOST01" }, { i: Ticket, s: "ServiceNow", d: status === "partial" ? "Source unavailable" : "CHG0041823 · batch reschedule" }].map((e) => (
                    <div key={e.s} className={cn("rounded-xl border border-border p-3 text-sm", e.d === "Source unavailable" && "opacity-60")}>
                      <p className="flex items-center gap-2 font-medium"><e.i className="size-4 text-primary" /> {e.s}</p>
                      <p className="mt-1 font-mono text-xs text-muted-foreground">{e.d}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
