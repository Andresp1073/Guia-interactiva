import {
  BookMarked,
  Bot,
  ExternalLink,
  GraduationCap,
  Quote,
  Sparkles,
  Users,
} from 'lucide-react'
import { Reveal } from './Reveal'
import { PhaseNav } from './PhaseNav'
import { ExpandableDetails } from './ExpandableDetails'
import { aiRows, references } from '../data/content'

export function AiSection() {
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
              Gemini apoyó la estructuración de la guía y la formulación inicial de objetivos;
              OpenCode se utilizó para desarrollar la experiencia web interactiva y auditar su
              calidad técnica (QA). La IA nunca sustituyó el juicio académico: el equipo contrastó
              los aportes con el artículo y las referencias teóricas, e hizo explícitas sus
              correcciones en la tabla.
            </p>
          </header>
        </Reveal>

        <PhaseNav
          prev={{ to: 'fase-3', label: 'Fase 3 · Autoevaluación y ajuste' }}
          next={{ to: 'inicio', label: 'Inicio · Reiniciar recorrido' }}
          dark
          className="mt-8"
        />

        <div className="mt-10">
          <ExpandableDetails dark summary="Ver prompts, aportes, modificaciones y justificaciones">
          <Reveal>
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-tech/25 bg-tech/10 px-3 py-1 text-[0.62rem] font-bold uppercase tracking-[0.16em] text-aqua">
                  <Sparkles className="h-3 w-3" />
                  Tabla de trazabilidad
                </span>
                <h3 className="mt-2 font-display text-2xl font-extrabold tracking-tight">
                  Prompts, aportes y correcciones
                </h3>
              </div>
              <p className="text-xs text-slate-400">
                La IA propone; el equipo verifica, contextualiza y corrige.
              </p>
            </div>
          </Reveal>

          <Reveal delay={60}>
            <div className="mt-5 overflow-x-auto rounded-2xl border border-white/10 bg-white/[0.04]">
              <table className="w-full min-w-[1180px] text-left text-xs">
                <thead>
                  <tr className="border-b border-white/10 bg-white/[0.04] text-[0.58rem] uppercase tracking-[0.14em] text-slate-400">
                    <th scope="col" className="w-32 px-4 py-3 font-semibold">Herramienta</th>
                    <th scope="col" className="w-[30%] px-4 py-3 font-semibold">Prompt</th>
                    <th scope="col" className="w-[15%] px-4 py-3 font-semibold">Aporte de la IA</th>
                    <th scope="col" className="w-[20%] px-4 py-3 font-semibold">Modificación realizada</th>
                    <th scope="col" className="w-[22%] px-4 py-3 font-semibold">Justificación</th>
                  </tr>
                </thead>
                <tbody>
                  {aiRows.map((row) => (
                    <tr key={row.id} className="border-b border-white/10 align-top last:border-0">
                      <th scope="row" className="px-4 py-4 font-display text-xs font-bold text-white">
                        {row.tool}
                      </th>
                      <td className="px-4 py-4 text-slate-300">
                        <p className="font-mono text-[0.66rem] leading-relaxed">“{row.prompt}”</p>
                      </td>
                      <td className="px-4 py-4 leading-relaxed text-slate-300">{row.contribution}</td>
                      <td className="px-4 py-4 leading-relaxed text-slate-300">{row.modification}</td>
                      <td className="px-4 py-4 leading-relaxed text-slate-400">{row.justification}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-xs text-slate-400">
              Los prompts se transcriben de forma literal para auditar qué pidió el equipo, qué
              devolvió la IA y qué se corrigió después.
            </p>

          </Reveal>
          </ExpandableDetails>
        </div>

        <div className="mt-12">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.05] p-5 sm:p-6">
              <Quote className="absolute right-5 top-5 h-14 w-14 text-white/[0.05]" />
              <p className="text-[0.62rem] font-bold uppercase tracking-[0.18em] text-aqua">
                Respuesta a la pregunta orientadora
              </p>
              <p className="mt-3 max-w-4xl text-sm leading-7 text-slate-200 sm:text-base sm:leading-8">
                Integrar técnicas y autorregulación crea un ciclo deliberado:{' '}
                <strong className="text-white">planificar</strong> con objetivos SMART,{' '}
                <strong className="text-white">ejecutar</strong> con lectura crítica, apuntes
                Cornell, paráfrasis y resumen, y <strong className="text-white">monitorear</strong>{' '}
                para ajustar. Las herramientas digitales y la IA amplían el alcance, pero no
                sustituyen la cognición, la motivación ni la metacognición (Castrillón et al., 2020;
                Zimmerman, 2002).
              </p>
            </div>

          </Reveal>
        </div>

        <div className="mt-12">
          <ExpandableDetails dark summary="Bibliografía · Ver referencias APA 7">
          <Reveal>
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 text-aqua">
                <BookMarked className="h-4 w-4" />
              </span>
              <div>
                <p className="text-[0.62rem] font-bold uppercase tracking-[0.18em] text-slate-400">
                  Bibliografía
                </p>
                <h3 className="font-display text-xl font-extrabold">Referencias · APA 7</h3>
              </div>
            </div>
          </Reveal>

          <div className="mt-5 space-y-3">
            {references.map((reference, index) => (
              <Reveal key={reference.id} delay={index * 50}>
                <article className="rounded-2xl border border-white/10 bg-white/[0.04] p-4 sm:p-5">
                  <p className="hanging-indent text-xs leading-6 text-slate-300 sm:text-sm sm:leading-7">
                    {reference.prefix}
                    <em>{reference.italic}</em>
                    {reference.suffix}
                  </p>
                  {reference.url ? (
                    <a
                      href={reference.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 block max-w-full break-all text-xs leading-relaxed text-aqua underline decoration-aqua/30 underline-offset-4 hover:text-white"
                    >
                      {reference.url}
                      <ExternalLink className="ml-1 inline h-3 w-3" />
                    </a>
                  ) : null}
                </article>
              </Reveal>
            ))}
          </div>
          </ExpandableDetails>
        </div>

        <PhaseNav
          prev={{ to: 'fase-3', label: 'Fase 3 · Autoevaluación y ajuste' }}
          next={{ to: 'inicio', label: 'Inicio · Reiniciar recorrido' }}
          dark
          className="mt-12"
        />

        <footer className="mt-12 border-t border-white/10 pt-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-tech via-royal to-navy text-white">
                <GraduationCap className="h-5 w-5" />
              </span>
              <div>
                <p className="font-display text-sm font-extrabold">Guía Interactiva de Autorregulación Académica</p>
                <p className="text-[0.65rem] uppercase tracking-[0.16em] text-slate-400">
                  FISH I · Semana 2 · 2026
                </p>
              </div>
            </div>
            <div className="text-sm text-slate-400">
              <p className="flex items-center gap-1.5 text-slate-200">
                <Users className="h-3.5 w-3.5" />
                Andres Mauricio Peña Guasca
              </p>
              <p className="mt-1">Universidad del Cauca · Ingeniería en IA y Ciencia de Datos</p>
            </div>
          </div>
        </footer>
      </div>
    </section>
  )
}
