import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  BookMarked,
  Bot,
  CheckCircle2,
  Circle,
  GraduationCap,
  Navigation,
  RefreshCw,
  RotateCcw,
  Route,
  Save,
  Target,
  type LucideIcon,
} from 'lucide-react'

type HubItem = {
  id: string
  number: string
  label: string
  phase: string
  description: string
  icon: LucideIcon
  soft: string
}

const hubItems: HubItem[] = [
  {
    id: 'inicio',
    number: '00',
    label: 'Inicio',
    phase: 'Pregunta orientadora',
    description: 'Contexto, autores y conexión con la Semana 1.',
    icon: GraduationCap,
    soft: 'bg-tech/10 text-tech',
  },
  {
    id: 'fase-1',
    number: '01',
    label: 'Fase 1: Planificación',
    phase: 'Diagnóstico y objetivos SMART',
    description: 'Fortalezas, brechas, metas medibles y matriz semanal.',
    icon: Target,
    soft: 'bg-royal/10 text-royal',
  },
  {
    id: 'fase-2',
    number: '02',
    label: 'Fase 2: Ejecución y Monitoreo',
    phase: 'Laboratorio y seguimiento',
    description: 'Lectura crítica, escritura, quiz y checklist persistente.',
    icon: Activity,
    soft: 'bg-emerald/10 text-teal-700',
  },
  {
    id: 'fase-3',
    number: '03',
    label: 'Fase 3: Autoevaluación',
    phase: 'Balance y plan de ajustes',
    description: 'Logros, dificultades persistentes y compromisos de mejora.',
    icon: RefreshCw,
    soft: 'bg-amber/15 text-amber-600',
  },
  {
    id: 'ia',
    number: '04',
    label: 'Uso Crítico de IA',
    phase: 'Transparencia y validación',
    description: 'Herramientas declaradas, prompts y correcciones humanas.',
    icon: Bot,
    soft: 'bg-navy/10 text-navy',
  },
  {
    id: 'cierre',
    number: '05',
    label: 'Referencias',
    phase: 'Cierre y bibliografía',
    description: 'Respuesta integradora y fuentes en APA 7.',
    icon: BookMarked,
    soft: 'bg-royal/10 text-royal',
  },
]

type JourneyHubProps = {
  activeId: string
  visited: string[]
  onReset: () => void
}

export function JourneyHub({ activeId, visited, onReset }: JourneyHubProps) {
  const explored = hubItems.filter((item) => visited.includes(item.id))
  const percent = Math.round((explored.length / hubItems.length) * 100)
  const nextItem =
    hubItems.find((item) => item.id !== 'inicio' && !visited.includes(item.id)) ?? hubItems[0]

  return (
    <section
      id="mapa"
      className="relative scroll-mt-24 border-y border-navy/5 bg-white py-12 sm:py-16"
    >
      <div className="container-page">
        <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr] lg:items-end">
          <div>
            <span className="kicker">
              <Route className="h-3.5 w-3.5" />
              Menú principal · Mapa de ruta interactivo
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-ink text-balance sm:text-4xl">
              Elige tu punto de entrada
            </h2>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-600">
              Este panel es el centro de navegación de la guía. Cada tarjeta te lleva directo a una
              sección y muestra si ya la exploraste. También puedes avanzar en orden con los botones
              de cada fase.
            </p>
          </div>

          <div className="rounded-3xl border border-navy/10 bg-smoke/70 p-5 shadow-sm">
            <div className="flex items-center justify-between gap-3">
              <p className="text-[0.62rem] font-bold uppercase tracking-[0.18em] text-slate-400">
                Avance del recorrido
              </p>
              <button
                type="button"
                onClick={onReset}
                disabled={explored.length === 0}
                className="inline-flex items-center gap-1 rounded-full border border-navy/10 bg-white px-2.5 py-1 text-[0.62rem] font-semibold text-slate-500 transition hover:border-amber/50 hover:text-amber-700 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <RotateCcw className="h-3 w-3" />
                Reiniciar avance
              </button>
            </div>

            <div className="mt-2 flex items-end justify-between gap-3">
              <p className="font-display text-4xl font-extrabold leading-none text-ink">
                {percent}
                <span className="text-lg text-slate-400">%</span>
              </p>
              <p className="pb-1 text-xs font-medium text-slate-500">
                {explored.length} de {hubItems.length} secciones exploradas
              </p>
            </div>

            <div
              className="mt-4 h-2.5 w-full overflow-hidden rounded-full bg-navy/10"
              role="progressbar"
              aria-valuenow={percent}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Progreso del recorrido por la guía"
            >
              <div
                className="h-full rounded-full bg-gradient-to-r from-tech via-royal to-emerald transition-[width] duration-700 ease-out"
                style={{ width: `${percent}%` }}
              />
            </div>

            <a
              href={`#${nextItem.id}`}
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-navy px-4 py-2.5 text-xs font-bold text-white transition hover:bg-royal"
            >
              {explored.length === hubItems.length ? 'Repasar desde el inicio' : `Continuar en ${nextItem.label}`}
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {hubItems.map((item) => {
            const isVisited = visited.includes(item.id)
            const isCurrent = activeId === item.id
            const status = isCurrent
              ? { label: 'En curso', className: 'bg-amber/15 text-amber-700', icon: Navigation }
              : isVisited
                ? { label: 'Explorado', className: 'bg-emerald/10 text-teal-700', icon: CheckCircle2 }
                : { label: 'Pendiente', className: 'bg-slate-100 text-slate-400', icon: Circle }
            const StatusIcon = status.icon

            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isCurrent ? 'true' : undefined}
                className={`group relative flex h-full flex-col rounded-3xl border bg-white p-5 transition hover:-translate-y-1 hover:shadow-soft ${
                  isCurrent
                    ? 'border-tech/60 shadow-soft ring-2 ring-tech/20'
                    : 'border-navy/10 hover:border-tech/40'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <span
                    className={`flex h-11 w-11 items-center justify-center rounded-2xl ${item.soft}`}
                  >
                    <item.icon className="h-5 w-5" />
                  </span>
                  <div className="flex items-center gap-2">
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[0.6rem] font-bold uppercase tracking-wide ${status.className}`}
                    >
                      <StatusIcon className="h-3 w-3" />
                      {status.label}
                    </span>
                    <span className="font-display text-xs font-extrabold text-slate-300">
                      {item.number}
                    </span>
                  </div>
                </div>

                <p className="mt-4 text-[0.6rem] font-bold uppercase tracking-[0.14em] text-slate-400">
                  {item.phase}
                </p>
                <h3 className="mt-1 font-display text-lg font-bold leading-snug text-ink">
                  {item.label}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-500">{item.description}</p>

                <span className="mt-auto flex items-center justify-between border-t border-navy/5 pt-3 text-[0.7rem] font-semibold text-navy">
                  Abrir sección
                  <ArrowUpRight className="h-3.5 w-3.5 text-slate-300 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-tech" />
                </span>
              </a>
            )
          })}
        </div>

        <p className="mt-5 flex items-center gap-1.5 text-[0.7rem] text-slate-400">
          <Save className="h-3.5 w-3.5" />
          Tu avance se marca al visitar cada sección y se guarda en este navegador.
        </p>
      </div>
    </section>
  )
}
