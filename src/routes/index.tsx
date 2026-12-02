import { useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Lock, Mail, ShieldCheck, KeyRound, Fingerprint, ArrowRight, Eye, EyeOff, Network, Loader2 } from "lucide-react";
import { Logo } from "@/components/bankx/Logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { toast } from "sonner";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sign in · BANKX Connected Intelligence" },
      { name: "description", content: "Sign in to BANKX Connected Intelligence — Personalised Knowledge Consumption Pathways." },
      { property: "og:title", content: "Sign in · BANKX Connected Intelligence" },
      { property: "og:description", content: "Personalised Knowledge Consumption Pathways for enterprise banking." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Login,
});

function NetworkBg() {
  const nodes = [[120,140],[320,90],[520,200],[260,320],[460,420],[680,330],[160,520],[620,560],[820,160],[880,480]] as const;
  const links = [[0,1],[1,2],[0,3],[3,4],[2,5],[4,5],[3,6],[4,7],[5,8],[5,9],[7,9],[2,8]] as const;
  return (
    <svg className="absolute inset-0 h-full w-full" viewBox="0 0 1000 700" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {links.map(([a, b], i) => {
        const p = nodes[a];
        const q = nodes[b];
        if (!p || !q) return null;
        return <line key={i} x1={p[0]} y1={p[1]} x2={q[0]} y2={q[1]} stroke="var(--primary)" strokeOpacity=".35" strokeWidth="1" className="animate-dash" />;
      })}
      {nodes.map(([x,y],i)=>(<g key={i}><circle cx={x} cy={y} r="14" fill="var(--primary)" opacity=".08"/><circle cx={x} cy={y} r="3.5" fill={i%3===0?"var(--accent)":"var(--primary)"} className="animate-node" style={{animationDelay:`${i*0.3}s`}}/></g>))}
    </svg>
  );
}

function Login() {
  const navigate = useNavigate();
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("stevens.j@bankx.com");
  const [password, setPassword] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) { toast.error("Enter your work email and password"); return; }
    setLoading(true);
    setTimeout(() => navigate({ to: "/dashboard" }), 700);
  };

  return (
    <div className="grid min-h-screen bg-background lg:grid-cols-[1.15fr_1fr]">
      <section className="relative hidden overflow-hidden border-r border-border bg-sidebar lg:block">
        <div className="absolute inset-0 bg-grid" />
        <div className="absolute inset-0 bg-hero" />
        <NetworkBg />
        <div className="relative flex h-full flex-col justify-between p-12 text-sidebar-foreground">
          <Logo inverse />
          <div className="max-w-lg">
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
              <Network className="size-3.5" /> Enterprise knowledge fabric
            </span>
            <h1 className="mt-6 font-display text-5xl font-semibold leading-[1.05] tracking-tight">
              Personalised Knowledge <span className="text-signal">Consumption Pathways</span>
            </h1>
            <p className="mt-5 text-lg text-sidebar-foreground/75">
              One connected view of the bank's domains, applications and operational evidence — shaped around your role.
            </p>
            <div className="mt-10 grid grid-cols-3 gap-4">
              {[["10","Bank domains"],["4","Live sources"],["86%","Retail coverage"]].map(([v,l])=>(
                <div key={l} className="glass rounded-2xl p-4 text-card-foreground"><div className="font-display text-2xl font-semibold">{v}</div><div className="text-xs text-muted-foreground">{l}</div></div>
              ))}
            </div>
          </div>
          <p className="text-xs text-sidebar-foreground/65">© BANKX · Internal use only</p>
        </div>
      </section>

      <section className="relative flex items-center justify-center bg-aurora px-6 py-12">
        <div className="w-full max-w-md rounded-lg border border-border bg-card p-6 shadow-sm sm:p-8">
          <div className="mb-10 lg:hidden"><Logo /></div>
          <h2 className="font-display text-3xl font-semibold tracking-tight">Welcome back</h2>
          <p className="mt-2 text-muted-foreground">Sign in to continue to Connected Intelligence.</p>

          <form onSubmit={submit} className="mt-8 space-y-5">
            <div className="space-y-2">
              <Label htmlFor="email">Username or work email</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input id="email" value={email} onChange={(e)=>setEmail(e.target.value)} className="h-12 rounded-xl pl-10" autoComplete="username" />
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="password">Password</Label>
                <button type="button" onClick={()=>toast.info("A reset link will be sent to your work email.")} className="text-xs text-primary hover:underline">Forgot password?</button>
              </div>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input id="password" type={show?"text":"password"} value={password} onChange={(e)=>setPassword(e.target.value)} className="h-12 rounded-xl px-10" autoComplete="current-password" placeholder="••••••••" />
                <button type="button" onClick={()=>setShow(s=>!s)} aria-label={show?"Hide password":"Show password"} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                  {show?<EyeOff className="size-4"/>:<Eye className="size-4"/>}
                </button>
              </div>
            </div>
            <label className="flex items-center gap-2 text-sm text-muted-foreground"><Checkbox defaultChecked /> Remember me on this device</label>
            <Button type="submit" disabled={loading} className="h-12 w-full rounded-full bg-signal text-base font-semibold shadow-glow">
              {loading ? <Loader2 className="size-4 animate-spin"/> : <>Sign in <ArrowRight className="size-4"/></>}
            </Button>
            <div className="flex items-center gap-3 text-xs text-muted-foreground"><div className="h-px flex-1 bg-border"/>or<div className="h-px flex-1 bg-border"/></div>
            <Button type="button" variant="outline" onClick={()=>navigate({to:"/dashboard"})} className="h-12 w-full rounded-full">
              <KeyRound className="size-4" /> Continue with Enterprise SSO
            </Button>
          </form>

          <div className="mt-10 grid gap-3 rounded-2xl border border-border p-4 text-xs text-muted-foreground">
            <p className="flex items-start gap-2"><ShieldCheck className="mt-0.5 size-4 shrink-0 text-success" /> Encrypted session with role-based access controls.</p>
            <p className="flex items-start gap-2"><Fingerprint className="mt-0.5 size-4 shrink-0 text-primary" /> Activity is logged in line with BANKX information security policy.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
