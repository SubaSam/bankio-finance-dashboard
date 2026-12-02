export function LogoMark({ className = "size-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="bx-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="var(--primary)" />
          <stop offset="1" stopColor="var(--accent)" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="14" fill="var(--sidebar)" stroke="var(--border)" />
      <path d="M14 18 L32 32 L14 46" fill="none" stroke="url(#bx-g)" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M50 18 L32 32 L50 46" fill="none" stroke="url(#bx-g)" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" opacity=".55" />
      <circle cx="32" cy="32" r="5" fill="var(--accent)" />
    </svg>
  );
}

export function Logo({ compact = false, inverse = false }: { compact?: boolean; inverse?: boolean }) {
  return (
    <div className="flex items-center gap-3">
      <LogoMark />
      {!compact && (
        <div className="leading-tight">
          <div className={`font-display text-lg font-bold tracking-tight ${inverse ? "text-sidebar-foreground" : "text-foreground"}`}>BANK<span className="text-signal">X</span></div>
          <div className={`text-[10px] font-medium uppercase tracking-[0.22em] ${inverse ? "text-sidebar-foreground/65" : "text-muted-foreground"}`}>Connected Intelligence</div>
        </div>
      )}
    </div>
  );
}
