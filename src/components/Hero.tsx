import {
  Activity,
  ArrowRight,
  GraduationCap,
  Quote,
  RefreshCw,
  Target,
  Wrench,
} from 'lucide-react'
import { guidingAnswer, guidingQuestion } from '../data/content'
import { PhaseNav } from './PhaseNav'
import { Reveal } from './Reveal'
import { WeeklyMap } from './WeeklyMap'

const routeSteps = [
  {
    id: 'fase-1',
    number: '01',
    title: 'Planificación',
    time: '1 min',
    subtitle:
      'Retoma cognición, metacognición y motivación: 2 artículos por semana durante 4 semanas, 3 h de Python y bases de datos martes y jueves, y una ficha APA 7 por fuente.',
    icon: Target,
    soft: 'bg-royal/10 text-royal',
  },
  {
    id: 'fase-2',
    number: '02',
    title: 'Ejecución y monitoreo',
    time: '2 min',
    subtitle:
      'En Castrillón et al. (2020), J48 acertó 91,67 % en 121 estudiantes; la muestra única limita generalizar. Lee críticamente, organiza con Cornell, parafrasea y resume.',
    icon: Activity,
    soft: 'bg-emerald/10 text-teal-700',
  },
  {
    id: 'fase-3',
    number: '03',
    title: 'Autoevaluación y ajuste',
    time: '1 min',
    subtitle:
      'Contrasta evidencias con tus metas, reconoce brechas y decide el siguiente ajuste.',
    icon: RefreshCw,
    soft: 'bg-amber/15 text-amber-700',
  },
  {
    id: 'ia',
    number: '04',
    title: 'TIC e IA responsable',
    time: '1 min',
    subtitle:
      'Miro, Docs, Quizizz y Padlet apoyan el trabajo; el equipo valida las propuestas de Gemini y OpenCode.',
    icon: Wrench,
    soft: 'bg-tech/15 text-aqua',
  },
]

export function Hero() {
  return (
    <section id="inicio" className="relative scroll-mt-24 overflow-hidden bg-ink text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_0%,rgba(6,182,212,0.25),transparent_45%),radial-gradient(circle_at_85%_15%,rgba(29,78,216,0.4),transparent_50%)]" />
      <div className="hero-grid absolute inset-0 opacity-60" />

      <div className="container-page relative py-12 sm:py-16">
        <Reveal>
          <span className="inline-flex flex-wrap items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-aqua">
            <GraduationCap className="h-3.5 w-3.5" />
            Universidad del Cauca · FISH I · Semana 2
          </span>
        </Reveal>

        <Reveal delay={80}>
          <h1 className="mt-5 max-w-4xl font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-balance sm:text-5xl xl:text-[3.5rem]">
            Guía Interactiva de{' '}
            <span className="bg-gradient-to-r from-aqua via-tech to-emerald bg-clip-text text-transparent">
              Autorregulación Académica
            </span>
          </h1>
        </Reveal>

        <Reveal delay={140}>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
            Estrategias para el aprendizaje autónomo · Ingeniería en Inteligencia Artificial y
            Ciencia de Datos · Andres Mauricio Peña Guasca
          </p>
        </Reveal>

        <Reveal delay={200}>
          <div className="mt-7 max-w-3xl rounded-2xl border border-amber/25 border-l-4 border-l-amber bg-white/[0.06] p-4 sm:p-5">
            <div className="flex items-center gap-2 text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-amber">
              <Quote className="h-4 w-4" />
              Pregunta orientadora
            </div>
            <p className="mt-2 text-base font-medium leading-relaxed text-white/95 sm:text-lg">
              “{guidingQuestion}”
            </p>
            <div className="mt-4 border-t border-white/10 pt-3">
              <p className="text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-aqua">
                Respuesta breve
              </p>
              <p className="mt-1 text-sm leading-relaxed text-slate-300">{guidingAnswer}</p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={240}>
          <WeeklyMap />
        </Reveal>

        <Reveal delay={300}>
          <section aria-labelledby="five-minute-route" className="mt-7">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2
                id="five-minute-route"
                className="font-display text-lg font-bold text-white"
              >
                Recorrido esencial · 5 minutos
              </h2>
              <p className="text-xs text-slate-400">
                La matriz, los ejemplos y las actividades son ampliables.
              </p>
            </div>
            <div className="mt-3 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {routeSteps.map((step) => (
              <a
                key={step.id}
                href={`#${step.id}`}
                className="group flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.05] p-4 backdrop-blur-sm transition hover:-translate-y-0.5 hover:border-tech/50 hover:bg-white/[0.08]"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className={`flex h-9 w-9 items-center justify-center rounded-xl ${step.soft}`}>
                    <step.icon className="h-4 w-4" />
                  </span>
                  <span className="flex items-center gap-2">
                    <span className="text-[0.6rem] font-bold uppercase tracking-wide text-slate-400">
                      {step.time}
                    </span>
                    <span className="font-display text-[0.65rem] font-extrabold text-white/30">
                      {step.number}
                    </span>
                  </span>
                </div>
                <p className="mt-3 font-display text-sm font-bold">{step.title}</p>
                <p className="mt-1 text-xs leading-relaxed text-slate-400">{step.subtitle}</p>
                <span className="mt-3 inline-flex items-center gap-1 text-[0.65rem] font-bold text-aqua">
                  Ampliar
                  <ArrowRight className="h-3 w-3 transition group-hover:translate-x-0.5" />
                </span>
              </a>
            ))}
            </div>
          </section>
        </Reveal>

        <Reveal delay={320}>
          <div className="mt-7">
            <a
              href="#fase-1"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-ink transition hover:bg-aqua"
            >
              Empezar
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </Reveal>

        <Reveal delay={360}>
          <PhaseNav
            prev={{ to: 'ia', label: 'IA y referencias' }}
            next={{ to: 'fase-1', label: 'Fase 1 · Planificación' }}
            dark
            className="mt-7"
          />
        </Reveal>
      </div>
    </section>
  )
}
