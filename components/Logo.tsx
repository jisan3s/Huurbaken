export function LogoMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <path d="M7 36 32 16l25 20v20a3 3 0 0 1-3 3H10a3 3 0 0 1-3-3z" fill="currentColor" />
      <circle cx="32" cy="43" r="8.5" fill="#F4A62A" />
      <g stroke="#F4A62A" strokeWidth="3.2" strokeLinecap="round">
        <path d="M32 3.5v6" />
        <path d="M17.5 8.5l3.6 4.6" />
        <path d="M46.5 8.5l-3.6 4.6" />
      </g>
    </svg>
  );
}

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5" aria-label="Huurbaken">
      <LogoMark className={`h-10 w-10 ${light ? "text-white" : "text-navy-900"}`} />
      <span className={`font-display text-[1.65rem] font-semibold leading-none tracking-tight ${light ? "text-white" : "text-navy-900"}`}>
        Huur<span className={light ? "text-amber-beacon" : "text-amber-deep"}>baken</span>
      </span>
    </span>
  );
}
