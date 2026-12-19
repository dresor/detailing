export function LogoMark({ className = "h-10 w-auto" }: { className?: string }) {
  return (
    <img
      src="/logo-web.png"
      alt="Logo oficial Santiago Detailing"
      className={`${className} object-contain drop-shadow-[0_4px_12px_rgba(6,32,59,0.55)]`}
    />
  );
}

export function Logo() {
  return (
    <span className="flex items-center gap-3">
      <LogoMark />
      <span className="font-display text-sm font-bold leading-tight tracking-[0.18em] text-chrome">
        SANTIAGO<br className="sm:hidden" /> <span className="text-foreground">DETAILING</span>
      </span>
    </span>
  );
}
