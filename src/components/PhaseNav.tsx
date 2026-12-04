import { ArrowLeft, ArrowRight, House } from 'lucide-react'

type NavTarget = { to: string; label: string }

type PhaseNavProps = {
  prev?: NavTarget
  next?: NavTarget
  className?: string
  dark?: boolean
}

export function PhaseNav({ prev, next, className = '', dark = false }: PhaseNavProps) {
  const showPrev = prev && prev.to !== 'inicio'
  const secondaryStyle = dark
    ? 'border-white/25 bg-white/[0.08] text-white hover:bg-white/[0.14] active:bg-white/20'
    : 'border-slate-900/15 bg-white text-navy hover:bg-slate-900/[0.05] active:bg-slate-900/10'
  const secondarySubtitle = dark ? 'text-white/75' : 'text-navy/70'

  return (
    <nav
      aria-label="Navegación entre secciones"
      className={`flex w-full flex-col items-stretch gap-3 rounded-2xl bg-transparent md:flex-row ${className}`}
    >
      {showPrev ? (
        <a
          href={`#${prev.to}`}
          aria-label={`Fase Anterior: ${prev.label}`}
          className={`order-2 flex h-[60px] w-full min-w-0 items-center justify-start gap-3 rounded-2xl border px-4 py-2.5 text-left transition-colors md:order-1 md:flex-1 ${secondaryStyle}`}
        >
          <ArrowLeft className="h-5 w-5 shrink-0" strokeWidth={2} aria-hidden="true" />
          <span className="min-w-0">
            <span className="block truncate text-sm font-bold">Fase Anterior</span>
            <span className={`mt-0.5 block truncate text-xs ${secondarySubtitle}`}>{prev.label}</span>
          </span>
        </a>
      ) : null}

      <a
        href="#inicio"
        aria-label="Menú Principal"
        className={`order-3 flex h-[60px] w-full items-center justify-center gap-3 rounded-2xl border px-6 py-2.5 transition-colors md:order-2 md:w-auto md:flex-[0_0_auto] ${secondaryStyle}`}
      >
        <House className="h-5 w-5 shrink-0" strokeWidth={2} aria-hidden="true" />
        <span className="text-left">
          <span className="block whitespace-nowrap text-sm font-bold">Menú Principal</span>
          <span className={`mt-0.5 block text-xs ${secondarySubtitle}`}>Volver al inicio</span>
        </span>
      </a>

      {next ? (
        <a
          href={`#${next.to}`}
          aria-label={`Siguiente Fase: ${next.label}`}
          className="order-1 flex h-[60px] w-full min-w-0 items-center justify-end gap-3 rounded-2xl bg-amber px-4 py-2.5 text-right text-ink transition-colors hover:bg-amber-400 active:bg-amber-500 md:order-3 md:flex-1"
        >
          <span className="min-w-0">
            <span className="block truncate text-sm font-bold">Siguiente Fase</span>
            <span className="mt-0.5 block truncate text-xs text-ink/75">{next.label}</span>
          </span>
          <ArrowRight className="h-5 w-5 shrink-0" strokeWidth={2} aria-hidden="true" />
        </a>
      ) : null}
    </nav>
  )
}
