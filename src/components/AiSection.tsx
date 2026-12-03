import { useState } from 'react'
import {
  ArrowDown,
  Bot,
  Check,
  ChevronDown,
  Copy,
  Sparkles,
  Terminal,
  UserCheck,
} from 'lucide-react'
import { Reveal } from './Reveal'
import { PhaseNav } from './PhaseNav'
import { aiAdjustments, aiPrompts } from '../data/content'

const tools = [
  {
    id: 'gemini',
    name: 'Gemini',
    company: 'Google',
    role: 'Estructuración de la guía, redacción de objetivos SMART y matriz de planificación.',
    icon: Sparkles,
    iconClass: 'bg-tech/15 text-aqua',
  },
  {
    id: 'opencode',
    name: 'OpenCode',
    company: 'Desarrollo',
    role: 'Implementación del sitio web interactivo con React, Vite y Tailwind CSS.',
    icon: Terminal,
    iconClass: 'bg-amber/15 text-amber',
  },
]

export function AiSection() {
  const [openPrompt, setOpenPrompt] = useState<string | null>('p1')
  const [copiedId, setCopiedId] = useState<string | null>(null)

  const copyPrompt = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopiedId(id)
      window.setTimeout(() => setCopiedId((current) => (current === id ? null : current)), 2000)
    } catch {
      setCopiedId(null)
    }
  }

  return (
    <section
      id="ia"
      className="relative scroll-mt-24 overflow-hidden bg-ink py-16 text-white sm:py-20"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_10%_10%,rgba(6,182,212,0.18),transparent_45%),radial-gradient(circle_at_90%_30%,rgba(29,78,216,0.28),transparent_50%)]" />
      <div className="hero-grid absolute inset-0 opacity-40" />

      <div className="container-page relative">
        <Reveal>
          <header className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-amber/30 bg-amber/10 px-3.5 py-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-amber">
              <Bot className="h-3.5 w-3.5" />
              Transparencia IA
            </span>
            <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-balance sm:text-4xl">
              Uso crítico y responsable de la inteligencia artificial
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
              La IA se usó como apoyo para estructurar y redactar, nunca como sustituto del juicio
              académico. Aquí quedan auditables las herramientas, los prompts y las correcciones
              realizadas por el equipo.
            </p>
          </header>
        </Reveal>

        <PhaseNav
          prev={{ to: 'fase-3', label: 'Fase 3 · Autoevaluación y ajuste' }}
          next={{ to: 'cierre', label: 'Cierre y referencias' }}
          className="mt-8"
        />

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {tools.map((tool, index) => (
            <Reveal key={tool.id} delay={index * 90}>
              <div className="flex h-full items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.05] p-5 backdrop-blur-sm">
                <span
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${tool.iconClass}`}
                >
                  <tool.icon className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-[0.6rem] font-bold uppercase tracking-[0.18em] text-slate-400">
                    Herramienta declarada
                  </p>
                  <h3 className="mt-0.5 font-display text-lg font-bold">
                    {tool.name}{' '}
                    <span className="text-xs font-medium text-slate-400">· {tool.company}</span>
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-300">{tool.role}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-8 grid gap-4 lg:grid-cols-2">
          <Reveal>
            <div className="h-full rounded-2xl border border-amber/25 bg-amber/[0.06] p-5">
              <p className="flex items-center gap-2 text-[0.62rem] font-bold uppercase tracking-[0.16em] text-amber">
                <Bot className="h-3.5 w-3.5" />
                Aportes generados por la IA
              </p>
              <ul className="mt-3 space-y-2 text-sm leading-relaxed text-slate-300">
                <li>• Borrador de la estructura de tres fases y de los prompts iniciales.</li>
                <li>• Primera versión de los objetivos SMART y de la matriz semanal.</li>
                <li>• Sugerencias de redacción y organización de la información.</li>
              </ul>
            </div>
          </Reveal>
          <Reveal delay={80}>
            <div className="h-full rounded-2xl border border-emerald/25 bg-emerald/[0.06] p-5">
              <p className="flex items-center gap-2 text-[0.62rem] font-bold uppercase tracking-[0.16em] text-emerald">
                <UserCheck className="h-3.5 w-3.5" />
                Decisiones y correcciones del equipo
              </p>
              <ul className="mt-3 space-y-2 text-sm leading-relaxed text-slate-300">
                <li>• Contextualización al Proyecto Integrador y al calendario real.</li>
                <li>• Reordenamiento del flujo de lectura, apuntes, paráfrasis y resumen.</li>
                <li>• Verificación de datos, citas APA y diseño final de la guía interactiva.</li>
              </ul>
            </div>
          </Reveal>
        </div>

        <div className="mt-14">
          <Reveal>
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h3 className="font-display text-2xl font-extrabold tracking-tight">
                  Prompts empleados
                </h3>
                <p className="mt-1 text-sm text-slate-400">
                  Textos literales utilizados para estructurar la guía y generar los objetivos SMART.
                </p>
              </div>
              <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[0.65rem] font-semibold text-slate-300">
                <Copy className="h-3 w-3" />
                Desplegables con copia
              </span>
            </div>
          </Reveal>

          <div className="mt-5 space-y-3">
            {aiPrompts.map((item, index) => {
              const isOpen = openPrompt === item.id
              return (
                <Reveal key={item.id} delay={index * 60}>
                  <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04]">
                    <button
                      type="button"
                      onClick={() => setOpenPrompt(isOpen ? null : item.id)}
                      aria-expanded={isOpen}
                      aria-controls={`prompt-panel-${item.id}`}
                      className="flex w-full items-center justify-between gap-4 p-4 text-left transition hover:bg-white/[0.04] sm:p-5"
                    >
                      <span className="flex items-center gap-3">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-tech/15 font-display text-xs font-extrabold text-aqua">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        <span>
                          <span className="block font-display text-sm font-bold">{item.title}</span>
                          <span className="mt-0.5 block text-[0.65rem] uppercase tracking-wide text-slate-400">
                            {item.tag}
                          </span>
                        </span>
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-slate-400 transition-transform duration-300 ${
                          isOpen ? 'rotate-180 text-aqua' : ''
                        }`}
                      />
                    </button>
                    {isOpen ? (
                      <div id={`prompt-panel-${item.id}`} className="step-enter px-4 pb-4 sm:px-5 sm:pb-5">
                        <div className="relative rounded-xl border border-white/10 bg-ink/60 p-4 pr-24">
                          <p className="font-mono text-xs leading-relaxed text-slate-200">
                            “{item.prompt}”
                          </p>
                          <button
                            type="button"
                            onClick={() => copyPrompt(item.id, item.prompt)}
                            className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-2.5 py-1 text-[0.62rem] font-semibold text-white transition hover:border-tech hover:text-aqua"
                          >
                            {copiedId === item.id ? (
                              <>
                                <Check className="h-3 w-3" />
                                Copiado
                              </>
                            ) : (
                              <>
                                <Copy className="h-3 w-3" />
                                Copiar
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    ) : null}
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>

        <div className="mt-14">
          <Reveal>
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h3 className="font-display text-2xl font-extrabold tracking-tight">
                  Validación crítica y modificaciones
                </h3>
                <p className="mt-1 text-sm text-slate-400">
                  La IA propone; el equipo verifica, contextualiza y corrige.
                </p>
              </div>
              <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-emerald/30 bg-emerald/10 px-3 py-1 text-[0.65rem] font-semibold text-emerald">
                <UserCheck className="h-3 w-3" />
                3 ajustes justificados
              </span>
            </div>
          </Reveal>

          <div className="mt-5 grid gap-4 lg:grid-cols-3">
            {aiAdjustments.map((adjustment, index) => (
              <Reveal key={adjustment.id} delay={index * 80}>
                <article className="flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.04] p-5">
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="font-display text-base font-bold">{adjustment.title}</h4>
                    <span className="rounded-full bg-white/10 px-2 py-0.5 text-[0.6rem] font-bold uppercase tracking-wide text-slate-300">
                      Ajuste {index + 1}
                    </span>
                  </div>

                  <div className="mt-4 rounded-xl border border-rose-300/20 bg-rose-400/[0.06] p-3">
                    <p className="flex items-center gap-1.5 text-[0.6rem] font-bold uppercase tracking-[0.14em] text-rose-300">
                      <Bot className="h-3 w-3" />
                      Antes · IA
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-300">{adjustment.before}</p>
                  </div>

                  <div className="my-1.5 flex justify-center">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/10 text-aqua">
                      <ArrowDown className="h-3.5 w-3.5" />
                    </span>
                  </div>

                  <div className="rounded-xl border border-emerald/25 bg-emerald/[0.08] p-3">
                    <p className="flex items-center gap-1.5 text-[0.6rem] font-bold uppercase tracking-[0.14em] text-emerald">
                      <UserCheck className="h-3 w-3" />
                      Después · corrección humana
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-200">{adjustment.after}</p>
                  </div>

                  <p className="mt-3 border-t border-white/10 pt-3 text-[0.7rem] leading-relaxed text-slate-400">
                    <span className="font-semibold text-slate-200">Justificación: </span>
                    {adjustment.justification}
                  </p>
                  <span className="mt-3 inline-flex w-fit items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-1 text-[0.58rem] font-semibold uppercase tracking-wide text-slate-300">
                    <Sparkles className="h-2.5 w-2.5 text-aqua" />
                    {adjustment.source}
                  </span>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <p className="mt-5 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-xs leading-relaxed text-slate-400">
              <span className="font-semibold text-slate-200">Declaración de uso: </span>
              los prompts se conservan literalmente para que cualquier lector pueda rastrear qué
              generó la IA y qué decidió el equipo. Toda afirmación teórica se contrastó con fuentes
              académicas verificables.
            </p>
          </Reveal>
        </div>

        <PhaseNav
          prev={{ to: 'fase-3', label: 'Fase 3 · Autoevaluación y ajuste' }}
          next={{ to: 'cierre', label: 'Cierre y referencias' }}
          className="mt-12"
        />
      </div>
    </section>
  )
}
