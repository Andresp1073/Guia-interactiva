type NavTarget = { to: string; label: string }

type PhaseNavProps = {
  prev?: NavTarget
  next?: NavTarget
  className?: string
}

export function PhaseNav({ prev, next, className = '' }: PhaseNavProps) {
  return (
    <nav
      aria-label="Navegación entre secciones"
      className={`grid gap-2 sm:grid-cols-[1fr_auto_1fr] ${className}`}
    >
      {prev ? (
        <a
          href={`#${prev.to}`}
          aria-label={`← Fase Anterior: ${prev.label}`}
          className="flex items-center rounded-2xl border border-navy/10 bg-white px-4 py-3 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-tech/50 hover:shadow-soft"
        >
          <span className="min-w-0">
            <span className="block text-xs font-bold text-ink">← Fase Anterior</span>
            <span className="mt-0.5 block truncate text-[0.65rem] text-slate-400">{prev.label}</span>
          </span>
        </a>
      ) : (
        <span className="hidden sm:block" aria-hidden="true" />
      )}

      <a
        href="#inicio"
        aria-label="🏠 Menú Principal"
        className="flex items-center justify-center rounded-2xl bg-navy px-4 py-3 text-white shadow-soft transition hover:-translate-y-0.5 hover:bg-royal"
      >
        <span className="text-xs font-bold">🏠 Menú Principal</span>
      </a>

      {next ? (
        <a
          href={`#${next.to}`}
          aria-label={`Siguiente Fase: ${next.label}`}
          className="flex items-center rounded-2xl bg-amber px-4 py-3 text-ink shadow-soft transition hover:-translate-y-0.5 hover:bg-amber-400"
        >
          <span className="min-w-0 sm:flex-1 sm:text-right">
            <span className="block text-xs font-bold">Siguiente Fase →</span>
            <span className="mt-0.5 block truncate text-[0.65rem] text-ink/60">{next.label}</span>
          </span>
        </a>
      ) : (
        <span className="hidden sm:block" aria-hidden="true" />
      )}
    </nav>
  )
}
