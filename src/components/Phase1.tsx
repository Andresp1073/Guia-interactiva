import { useState } from 'react'
import {
  CalendarDays,
  CheckCircle2,
  Clock3,
  Filter,
  RefreshCw,
  Sparkles,
  Target,
  TrendingUp,
  TriangleAlert,
  Wrench,
} from 'lucide-react'
import { Section } from './Section'
import { Reveal } from './Reveal'
import {
  objectives,
  planningRows,
  studyDays,
  type Objective,
  type PlanningRow,
} from '../data/content'

const strengths = [
  'Alta motivación intrínseca hacia la IA.',
  'Disposición al trabajo colaborativo.',
  'Capacidad de investigación autónoma.',
]

const difficulties = [
  'Brechas en conocimientos previos (programación y estadística).',
  'Lectura superficial de artículos científicos densos.',
  'Falta de organización del tiempo ante entregas simultáneas.',
]

const dayOrder = ['Lunes', 'Martes', 'Jueves', 'Sábado']

function goalStyle(goal: string) {
  if (goal.includes('1') && goal.includes('3')) return 'bg-navy/10 text-navy'
  if (goal.includes('1')) return 'bg-royal/10 text-royal'
  if (goal.includes('2') && goal.includes('3')) return 'bg-emerald/10 text-teal-700'
  if (goal.includes('2')) return 'bg-emerald/10 text-teal-700'
  return 'bg-amber/15 text-amber-700'
}

function SmartObjectiveCard({ objective }: { objective: Objective }) {
  const [active, setActive] = useState(0)
  const letter = objective.letters[active]

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-navy/10 bg-white shadow-soft transition duration-300 hover:-translate-y-1 hover:shadow-lift">
      <div className={`h-1.5 w-full bg-gradient-to-r ${objective.accent.gradient}`} />
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <span
              className={`flex h-10 w-10 items-center justify-center rounded-xl font-display text-sm font-extrabold ${objective.accent.soft} ${objective.accent.text}`}
            >
              {objective.number}
            </span>
            <div>
              <p className="text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-slate-400">
                Objetivo {objective.number}
              </p>
              <h3 className="font-display text-base font-bold text-ink">{objective.title}</h3>
            </div>
          </div>
          <span className="rounded-full border border-navy/10 px-2 py-0.5 text-[0.58rem] font-bold uppercase tracking-[0.14em] text-slate-400">
            SMART
          </span>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-slate-600">{objective.objective}</p>

        <div className="mt-auto pt-5">
          <p className="text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-slate-400">
            Explora los criterios
          </p>
          <div className="mt-2 grid grid-cols-5 gap-1.5" role="group" aria-label="Criterios SMART">
            {objective.letters.map((item, index) => {
              const isActive = index === active
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setActive(index)}
                  aria-pressed={isActive}
                  className={`flex h-9 items-center justify-center rounded-lg font-display text-sm font-extrabold transition ${
                    isActive
                      ? `bg-gradient-to-br ${objective.accent.gradient} text-white shadow-soft`
                      : 'bg-smoke text-slate-500 hover:bg-navy/5 hover:text-navy'
                  }`}
                >
                  {item.key}
                </button>
              )
            })}
          </div>
          <div className="mt-2 min-h-[92px] rounded-xl border border-navy/5 bg-smoke/80 p-3">
            <p className={`text-xs font-bold ${objective.accent.text}`}>{letter.word}</p>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">{letter.detail}</p>
          </div>
        </div>
      </div>
    </article>
  )
}

function PlanningTableRow({ row }: { row: PlanningRow }) {
  return (
    <tr className="border-b border-navy/5 transition last:border-0 hover:bg-smoke/60">
      <td className="whitespace-nowrap py-4 pl-5 pr-4">
        <div className="flex items-center gap-2.5">
          <span className={`h-2 w-2 rounded-full ${row.dot}`} />
          <div>
            <p className="font-semibold text-ink">{row.day}</p>
            <p className="mt-0.5 flex items-center gap-1 text-xs text-slate-500">
              <Clock3 className="h-3 w-3" />
              {row.time}
            </p>
          </div>
        </div>
      </td>
      <td className="px-4 py-4">
        <p className="font-medium leading-snug text-slate-700">{row.activity}</p>
        <span className="mt-1.5 inline-flex items-center gap-1 rounded-md bg-tech/10 px-2 py-0.5 text-[0.65rem] font-semibold text-teal-700">
          <Sparkles className="h-3 w-3" />
          {row.technique}
        </span>
      </td>
      <td className="px-4 py-4">
        <div className="flex flex-wrap gap-1.5">
          {row.tools.map((tool) => (
            <span
              key={tool}
              className="inline-flex items-center gap-1 rounded-md border border-navy/10 bg-white px-2 py-1 text-[0.65rem] font-semibold text-slate-600"
            >
              <Wrench className="h-3 w-3 text-tech" />
              {tool}
            </span>
          ))}
        </div>
      </td>
      <td className="py-4 pl-4 pr-5">
        <span
          className={`inline-flex whitespace-nowrap rounded-full px-2.5 py-1 text-[0.65rem] font-bold ${goalStyle(row.goal)}`}
        >
          {row.goal}
        </span>
      </td>
    </tr>
  )
}

function PlanningMobileCard({ row }: { row: PlanningRow }) {
  return (
    <div className="rounded-2xl border border-navy/10 bg-white p-4">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className={`h-2 w-2 rounded-full ${row.dot}`} />
          <p className="font-display text-sm font-bold text-ink">{row.day}</p>
        </div>
        <span className="inline-flex items-center gap-1 text-xs text-slate-500">
          <Clock3 className="h-3 w-3" />
          {row.time}
        </span>
      </div>
      <p className="mt-3 text-sm font-medium leading-snug text-slate-700">{row.activity}</p>
      <div className="mt-3 flex flex-wrap gap-1.5">
        <span className="inline-flex items-center gap-1 rounded-md bg-tech/10 px-2 py-0.5 text-[0.65rem] font-semibold text-teal-700">
          <Sparkles className="h-3 w-3" />
          {row.technique}
        </span>
        {row.tools.map((tool) => (
          <span
            key={tool}
            className="inline-flex items-center gap-1 rounded-md border border-navy/10 px-2 py-0.5 text-[0.65rem] font-semibold text-slate-600"
          >
            <Wrench className="h-3 w-3 text-tech" />
            {tool}
          </span>
        ))}
      </div>
      <div className="mt-3 border-t border-navy/5 pt-3">
        <span className={`inline-flex rounded-full px-2.5 py-1 text-[0.65rem] font-bold ${goalStyle(row.goal)}`}>
          {row.goal}
        </span>
      </div>
    </div>
  )
}

export function Phase1() {
  const [selectedDay, setSelectedDay] = useState('Todos')
  const [selectedTool, setSelectedTool] = useState('Todas')

  const tools = Array.from(new Set(planningRows.flatMap((row) => row.tools))).sort()
  const filtered = planningRows.filter((row) => {
    const dayOk = selectedDay === 'Todos' || row.day === selectedDay
    const toolOk = selectedTool === 'Todas' || row.tools.includes(selectedTool)
    return dayOk && toolOk
  })
  const filtersActive = selectedDay !== 'Todos' || selectedTool !== 'Todas'

  return (
    <Section
      id="fase-1"
      phase="Fase 1 · Planificación"
      title="Diagnóstico, objetivos SMART y tiempo real"
      intro="Planificar no es hacer una lista de deseos: es convertir la intención en decisiones medibles. Esta fase parte de un diagnóstico honesto, formula tres objetivos SMART y los aterriza en una matriz semanal filtrable."
      nav={{
        prev: { to: 'inicio', label: 'Inicio · Pregunta orientadora' },
        next: { to: 'fase-2', label: 'Fase 2 · Ejecución y monitoreo' },
      }}
    >
      <Reveal>
        <div className="mb-8 rounded-3xl border border-navy/10 bg-white p-6 shadow-soft sm:p-7">
          <div className="flex flex-col gap-2 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <span className="kicker">
                <RefreshCw className="h-3.5 w-3.5" />
                Continuidad con la Semana 1
              </span>
              <h3 className="mt-3 font-display text-xl font-extrabold tracking-tight text-ink">
                Qué retomamos y qué actualizamos
              </h3>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-slate-500">
              La guía anterior aportó el marco conceptual; esta versión lo convierte en un plan
              verificable y en productos de estudio concretos.
            </p>
          </div>

          <div className="mt-5 grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-navy/10 bg-smoke/50 p-4">
              <p className="text-[0.62rem] font-bold uppercase tracking-[0.16em] text-navy">
                Retomado de la Semana 1
              </p>
              <ul className="mt-3 space-y-2 text-sm leading-relaxed text-slate-600">
                <li>• El concepto de autorregulación y sus tres pilares: cognición, metacognición y motivación.</li>
                <li>• La lectura crítica como base para comprender y producir conocimiento.</li>
                <li>• El vínculo entre las técnicas de estudio y el Proyecto Integrador.</li>
              </ul>
            </div>
            <div className="rounded-2xl border border-tech/25 bg-tech/[0.04] p-4">
              <p className="text-[0.62rem] font-bold uppercase tracking-[0.16em] text-tech">
                Actualizado en la Semana 2
              </p>
              <ul className="mt-3 space-y-2 text-sm leading-relaxed text-slate-600">
                <li>• Tres objetivos SMART con evidencia y plazo, más una matriz semanal filtrable.</li>
                <li>• Un laboratorio de cuatro pasos: lectura, apuntes, paráfrasis y resumen.</li>
                <li>• Monitoreo con quiz/checklists y declaración explícita del uso crítico de IA.</li>
              </ul>
            </div>
          </div>
        </div>
      </Reveal>

      <Reveal>
        <div className="grid gap-5 md:grid-cols-2">
          <article className="rounded-3xl border border-emerald/20 bg-white p-6 shadow-soft">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald/10 text-emerald">
                  <TrendingUp className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-emerald">
                    Punto de partida
                  </p>
                  <h3 className="font-display text-lg font-bold text-ink">Fortalezas</h3>
                </div>
              </div>
              <span className="rounded-full bg-emerald/10 px-2.5 py-1 text-[0.65rem] font-bold text-emerald">
                3 recursos
              </span>
            </div>
            <ul className="mt-5 space-y-3">
              {strengths.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-slate-600">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald" />
                  {item}
                </li>
              ))}
            </ul>
          </article>

          <article className="rounded-3xl border border-amber/25 bg-white p-6 shadow-soft">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber/10 text-amber-600">
                  <TriangleAlert className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-amber-600">
                    Brechas detectadas
                  </p>
                  <h3 className="font-display text-lg font-bold text-ink">Dificultades</h3>
                </div>
              </div>
              <span className="rounded-full bg-amber/10 px-2.5 py-1 text-[0.65rem] font-bold text-amber-700">
                3 retos
              </span>
            </div>
            <ul className="mt-5 space-y-3">
              {difficulties.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-slate-600">
                  <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber" />
                  {item}
                </li>
              ))}
            </ul>
          </article>
        </div>
      </Reveal>

      <div className="mt-14">
        <Reveal>
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="kicker">
                <Target className="h-3.5 w-3.5" />
                3 objetivos SMART
              </span>
              <h3 className="mt-3 font-display text-2xl font-extrabold tracking-tight text-ink">
                De la intención a la evidencia
              </h3>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-slate-500">
              Toca cada letra <span className="font-semibold text-navy">S · M · A · R · T</span> para
              ver cómo el objetivo cumple ese criterio.
            </p>
          </div>
        </Reveal>

        <div className="mt-6 grid gap-5 lg:grid-cols-3">
          {objectives.map((objective, index) => (
            <Reveal key={objective.id} delay={index * 90} className="h-full">
              <SmartObjectiveCard objective={objective} />
            </Reveal>
          ))}
        </div>
      </div>

      <div className="mt-14">
        <Reveal>
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="kicker">
                <CalendarDays className="h-3.5 w-3.5" />
                Matriz de planificación
              </span>
              <h3 className="mt-3 font-display text-2xl font-extrabold tracking-tight text-ink">
                Tu semana, filtrable
              </h3>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-slate-500">
              Filtra por día o por herramienta digital para ver cómo cada bloque alimenta un
              objetivo.
            </p>
          </div>
        </Reveal>

        <Reveal delay={80}>
          <div className="mt-6 rounded-3xl border border-navy/10 bg-white shadow-soft">
            <div className="flex flex-col gap-4 border-b border-navy/5 p-5 sm:p-6">
              <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                <div className="flex items-center gap-2 text-sm font-semibold text-ink">
                  <Filter className="h-4 w-4 text-tech" />
                  Filtrar planificación
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <label className="flex items-center gap-2 text-xs font-medium text-slate-500">
                    Herramienta
                    <select
                      value={selectedTool}
                      onChange={(event) => setSelectedTool(event.target.value)}
                      className="rounded-lg border border-navy/15 bg-white px-2.5 py-1.5 text-xs font-semibold text-navy shadow-sm outline-none transition focus:border-tech"
                    >
                      <option value="Todas">Todas</option>
                      {tools.map((tool) => (
                        <option key={tool} value={tool}>
                          {tool}
                        </option>
                      ))}
                    </select>
                  </label>
                  <span className="rounded-full bg-navy/5 px-3 py-1 text-[0.65rem] font-bold uppercase tracking-wide text-slate-500">
                    {filtered.length} {filtered.length === 1 ? 'bloque' : 'bloques'}
                  </span>
                  {filtersActive ? (
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedDay('Todos')
                        setSelectedTool('Todas')
                      }}
                      className="text-xs font-semibold text-royal underline decoration-royal/30 underline-offset-4 transition hover:text-tech"
                    >
                      Limpiar filtros
                    </button>
                  ) : null}
                </div>
              </div>

              <div className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
                {studyDays.map((day) => {
                  const active = selectedDay === day
                  return (
                    <button
                      key={day}
                      type="button"
                      onClick={() => setSelectedDay(day)}
                      aria-pressed={active}
                      className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                        active
                          ? 'bg-navy text-white shadow-soft'
                          : 'border border-navy/10 bg-white text-slate-500 hover:border-tech/40 hover:text-navy'
                      }`}
                    >
                      {day}
                    </button>
                  )
                })}
              </div>
            </div>

            {filtered.length === 0 ? (
              <div className="p-10 text-center">
                <p className="font-display text-sm font-bold text-ink">
                  No hay bloques con esa combinación
                </p>
                <p className="mt-1 text-sm text-slate-500">
                  Prueba otro día u otra herramienta para ver tu plan.
                </p>
              </div>
            ) : (
              <>
                <div className="hidden overflow-x-auto md:block">
                  <table className="w-full min-w-[760px] text-left text-sm">
                    <thead>
                      <tr className="border-b border-navy/5 text-[0.62rem] uppercase tracking-[0.16em] text-slate-400">
                        <th scope="col" className="py-3 pl-5 pr-4 font-semibold">
                          Día / bloque
                        </th>
                        <th scope="col" className="px-4 py-3 font-semibold">
                          Actividad y técnica
                        </th>
                        <th scope="col" className="px-4 py-3 font-semibold">
                          Herramienta
                        </th>
                        <th scope="col" className="py-3 pl-4 pr-5 font-semibold">
                          Meta
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {filtered
                        .slice()
                        .sort((a, b) => dayOrder.indexOf(a.day) - dayOrder.indexOf(b.day))
                        .map((row) => (
                          <PlanningTableRow key={row.id} row={row} />
                        ))}
                    </tbody>
                  </table>
                </div>

                <div className="grid gap-3 p-4 md:hidden">
                  {filtered
                    .slice()
                    .sort((a, b) => dayOrder.indexOf(a.day) - dayOrder.indexOf(b.day))
                    .map((row) => (
                      <PlanningMobileCard key={row.id} row={row} />
                    ))}
                </div>
              </>
            )}

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-navy/5 bg-smoke/60 px-5 py-3 text-[0.7rem] text-slate-500 sm:px-6">
              <span className="flex items-center gap-1.5">
                <Clock3 className="h-3.5 w-3.5 text-tech" />
                4 bloques semanales · 6.5 h de estudio autónomo
              </span>
              <span className="flex items-center gap-1.5">
                <Target className="h-3.5 w-3.5 text-royal" />
                Cada bloque se conecta con al menos un objetivo SMART
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  )
}
