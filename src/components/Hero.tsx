import {
  Activity,
  ArrowDown,
  BookOpen,
  Bot,
  BrainCircuit,
  Compass,
  Database,
  FlaskConical,
  Flame,
  GraduationCap,
  Link2,
  Quote,
  RefreshCw,
  Sparkles,
  Target,
  Users,
} from 'lucide-react'
import { Reveal } from './Reveal'

const pillars = [
  {
    id: 'cognicion',
    title: 'Cognición',
    icon: BrainCircuit,
    iconClass: 'bg-royal/10 text-royal',
    definition:
      'Procesos de atención, memoria, lectura y escritura que movilizamos cuando estudiamos.',
    application:
      'Aquí se activan la lectura crítica, los apuntes Cornell y la síntesis académica.',
  },
  {
    id: 'metacognicion',
    title: 'Metacognición',
    icon: Compass,
    iconClass: 'bg-tech/10 text-tech',
    definition:
      'Capacidad de planear, monitorear y evaluar el propio proceso de aprendizaje.',
    application:
      'Se concreta en la matriz de tiempo, el mini-quiz y el checklist SMART persistente.',
  },
  {
    id: 'motivacion',
    title: 'Motivación',
    icon: Flame,
    iconClass: 'bg-amber/10 text-amber-600',
    definition:
      'Motor afectivo y volitivo que sostiene el esfuerzo a lo largo del semestre.',
    application:
      'Se refuerza con metas ligadas al Proyecto Integrador y con avances visibles.',
  },
]

const routeSteps = [
  {
    id: 'r1',
    title: 'Planificación',
    subtitle: 'Diagnóstico, objetivos SMART y matriz de tiempo',
    icon: Target,
  },
  {
    id: 'r2',
    title: 'Ejecución y monitoreo',
    subtitle: 'Laboratorio de lectura, quiz y checklist',
    icon: Activity,
  },
  {
    id: 'r3',
    title: 'Autoevaluación y ajuste',
    subtitle: 'Logros, dificultades y plan de acción',
    icon: RefreshCw,
  },
]

export function Hero() {
  return (
    <>
      <section id="inicio" className="relative scroll-mt-24 overflow-hidden bg-ink text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_0%,rgba(6,182,212,0.25),transparent_45%),radial-gradient(circle_at_85%_15%,rgba(29,78,216,0.4),transparent_50%)]" />
        <div className="hero-grid absolute inset-0 opacity-70" />
        <div className="absolute -left-24 top-40 h-72 w-72 animate-pulseSoft rounded-full bg-tech/10 blur-3xl" />
        <div className="absolute -right-20 top-10 h-80 w-80 animate-float rounded-full bg-royal/20 blur-3xl" />

        <div className="container-page relative pb-32 pt-14 sm:pb-40 sm:pt-20">
          <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <Reveal>
                <span className="inline-flex flex-wrap items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-aqua">
                  <GraduationCap className="h-3.5 w-3.5" />
                  Universidad del Cauca · FISH I · Semana 2
                </span>
              </Reveal>

              <Reveal delay={80}>
                <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-balance sm:text-5xl xl:text-[3.65rem]">
                  Guía Interactiva de{' '}
                  <span className="bg-gradient-to-r from-aqua via-tech to-emerald bg-clip-text text-transparent">
                    Autorregulación Académica
                  </span>
                </h1>
              </Reveal>

              <Reveal delay={140}>
                <p className="mt-4 font-display text-lg font-medium text-slate-300 sm:text-xl">
                  Estrategias para el aprendizaje autónomo
                </p>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-400">
                  Programa de Ingeniería en Inteligencia Artificial y Ciencia de Datos ·
                  Asignatura FISH I: Técnicas de Aprendizaje Autónomo
                </p>
              </Reveal>

              <Reveal delay={200}>
                <div className="mt-8 max-w-2xl rounded-2xl border border-amber/25 border-l-4 border-l-amber bg-white/[0.06] p-5 backdrop-blur-sm sm:p-6">
                  <div className="flex items-center gap-2 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-amber">
                    <Quote className="h-4 w-4" />
                    Pregunta orientadora
                  </div>
                  <p className="mt-3 text-lg font-medium leading-relaxed text-white/95 sm:text-xl">
                    “¿Cómo podemos integrar las técnicas de estudio y las estrategias de
                    autorregulación académica para fortalecer nuestro aprendizaje autónomo en
                    contextos mediados por tecnologías digitales?”
                  </p>
                </div>
              </Reveal>

              <Reveal delay={260}>
                <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                  <a
                    href="#mapa"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-ink transition hover:bg-aqua"
                  >
                    Comenzar recorrido
                    <ArrowDown className="h-4 w-4" />
                  </a>
                  <a
                    href="#fase-2"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white transition hover:border-tech hover:bg-white/10"
                  >
                    <FlaskConical className="h-4 w-4" />
                    Ir al laboratorio
                    <span className="rounded-full bg-tech/20 px-2 py-0.5 text-[0.65rem] font-bold text-aqua">
                      4 pasos
                    </span>
                  </a>
                </div>
              </Reveal>

              <Reveal delay={320}>
                <div className="mt-9 grid gap-3 border-t border-white/10 pt-6 text-xs text-slate-400 sm:grid-cols-2">
                  <div className="flex items-start gap-2.5">
                    <Users className="mt-0.5 h-4 w-4 shrink-0 text-tech" />
                    <span>
                      <span className="block font-semibold uppercase tracking-wide text-slate-300">
                        Autores
                      </span>
                      Andres Mauricio Peña Guasca
                    </span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <BookOpen className="mt-0.5 h-4 w-4 shrink-0 text-emerald" />
                    <span>
                      <span className="block font-semibold uppercase tracking-wide text-slate-300">
                        Asignatura
                      </span>
                      FISH I: Técnicas de Aprendizaje Autónomo
                    </span>
                  </div>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-5">
              <Reveal delay={220}>
                <div className="relative rounded-3xl border border-white/10 bg-white/[0.06] p-6 shadow-lift backdrop-blur-md sm:p-7">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-tech/15 text-aqua">
                        <Sparkles className="h-4 w-4" />
                      </span>
                      <div>
                        <p className="font-display text-sm font-bold text-white">Ruta de aprendizaje</p>
                        <p className="text-[0.65rem] uppercase tracking-[0.18em] text-slate-400">
                          3 fases conectadas
                        </p>
                      </div>
                    </div>
                    <span className="rounded-full border border-emerald/30 bg-emerald/10 px-2.5 py-1 text-[0.62rem] font-bold uppercase tracking-wide text-emerald">
                      Semana 2
                    </span>
                  </div>

                  <ol className="relative mt-6 space-y-5">
                    <span
                      aria-hidden="true"
                      className="absolute left-[19px] top-3 h-[calc(100%-24px)] w-px bg-gradient-to-b from-tech/60 via-royal/50 to-emerald/50"
                    />
                    {routeSteps.map((step, index) => (
                      <li key={step.id} className="relative flex gap-4">
                        <span className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-navy text-aqua">
                          <step.icon className="h-4 w-4" />
                        </span>
                        <div className="pt-1">
                          <p className="text-[0.62rem] font-bold uppercase tracking-[0.18em] text-slate-400">
                            Fase {index + 1}
                          </p>
                          <p className="font-display text-sm font-bold text-white">{step.title}</p>
                          <p className="mt-0.5 text-xs leading-relaxed text-slate-400">
                            {step.subtitle}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ol>

                  <div className="mt-6 flex items-start gap-3 rounded-2xl border border-white/10 bg-ink/40 p-4">
                    <Bot className="mt-0.5 h-4 w-4 shrink-0 text-amber" />
                    <div>
                      <p className="text-xs font-semibold text-white">IA transversal</p>
                      <p className="mt-0.5 text-[0.7rem] leading-relaxed text-slate-400">
                        Uso crítico y responsable, con prompts y correcciones auditables.
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 grid grid-cols-3 divide-x divide-white/10 rounded-2xl border border-white/10 bg-white/[0.03] py-3 text-center">
                    <div>
                      <p className="font-display text-lg font-extrabold text-white">3</p>
                      <p className="text-[0.6rem] uppercase tracking-wide text-slate-400">Fases</p>
                    </div>
                    <div>
                      <p className="font-display text-lg font-extrabold text-white">3</p>
                      <p className="text-[0.6rem] uppercase tracking-wide text-slate-400">Objetivos</p>
                    </div>
                    <div>
                      <p className="font-display text-lg font-extrabold text-white">1</p>
                      <p className="text-[0.6rem] uppercase tracking-wide text-slate-400">Proyecto</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <div className="container-page relative z-10 -mt-20 sm:-mt-24">
        <Reveal>
          <div className="rounded-3xl border border-navy/10 bg-white p-6 shadow-lift sm:p-8">
            <div className="flex flex-col gap-2 border-b border-navy/5 pb-5 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <span className="inline-flex items-center gap-2 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-tech">
                  <Link2 className="h-3.5 w-3.5" />
                  Conexión con la Semana 1
                </span>
                <h2 className="mt-2 font-display text-xl font-extrabold tracking-tight text-ink sm:text-2xl">
                  Los tres pilares de la autorregulación, aplicados al proyecto
                </h2>
              </div>
              <p className="max-w-sm text-sm leading-relaxed text-slate-500">
                La guía anterior nos dio el marco; esta semana lo convertimos en un sistema de
                trabajo verificable.
              </p>
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {pillars.map((pillar) => (
                <article
                  key={pillar.id}
                  className="group rounded-2xl border border-navy/10 bg-smoke/60 p-5 transition hover:-translate-y-0.5 hover:border-tech/40 hover:bg-white hover:shadow-soft"
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`flex h-10 w-10 items-center justify-center rounded-xl ${pillar.iconClass}`}
                    >
                      <pillar.icon className="h-5 w-5" />
                    </span>
                    <h3 className="font-display text-base font-bold text-ink">{pillar.title}</h3>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">{pillar.definition}</p>
                  <p className="mt-3 border-t border-navy/5 pt-3 text-xs leading-relaxed text-slate-500">
                    <span className="font-semibold text-navy">En esta guía: </span>
                    {pillar.application}
                  </p>
                </article>
              ))}
            </div>

            <div className="mt-5 flex flex-col gap-4 rounded-2xl bg-ink p-5 text-white sm:flex-row sm:items-center sm:justify-between sm:p-6">
              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-tech/15 text-aqua">
                  <Database className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-aqua">
                    Proyecto Integrador
                  </p>
                  <p className="mt-1 font-display text-base font-bold leading-snug sm:text-lg">
                    Sistema inteligente para analizar datos académicos de estudiantes
                  </p>
                </div>
              </div>
              <a
                href="#fase-1"
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-white px-4 py-2.5 text-xs font-bold text-ink transition hover:bg-aqua"
              >
                Planificar ahora
                <ArrowDown className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </>
  )
}
