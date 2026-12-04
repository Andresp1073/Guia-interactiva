import {
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  ClipboardList,
  Clock3,
  RefreshCw,
  Target,
  TriangleAlert,
} from 'lucide-react'
import { Section } from './Section'
import { Reveal } from './Reveal'
import { ExpandableDetails } from './ExpandableDetails'
import { objectives, planningRows, planningSummary, type Objective } from '../data/content'

const strengths = [
  'Motivación intrínseca hacia la IA.',
  'Trabajo colaborativo.',
  'Investigación autónoma.',
]

const difficulties = [
  { label: 'Brechas en programación y estadística.', objective: 'O2' },
  { label: 'Lectura superficial de papers densos.', objective: 'O1' },
  { label: 'Desorganización ante entregas simultáneas.', objective: 'O3' },
]

function ObjectiveCard({ objective }: { objective: Objective }) {
  const { accent } = objective

  return (
    <article className={`overflow-hidden rounded-3xl border bg-white shadow-soft ${accent.border}`}>
      <div className={`h-1.5 w-full bg-gradient-to-r ${accent.gradient}`} />
      <div className="p-5 sm:p-6">
        <div className="flex items-start gap-3">
          <span
            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl font-display text-sm font-extrabold ${accent.soft} ${accent.text}`}
          >
            {objective.number}
          </span>
          <div>
            <p className="text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-slate-400">
              Objetivo {objective.number}
            </p>
            <h4 className="mt-0.5 font-display text-lg font-bold text-ink">{objective.title}</h4>
          </div>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-slate-600">{objective.objective}</p>

        <div className="mt-5 border-t border-navy/5 pt-1">
          <ul className="divide-y divide-navy/5">
            {objective.letters.map((letter) => (
              <li
                key={letter.key}
                className="flex flex-col gap-1 py-2 sm:flex-row sm:items-baseline sm:gap-3"
              >
                <span className="flex shrink-0 items-center gap-2 sm:w-40">
                  <span
                    className={`flex h-5 w-5 items-center justify-center rounded-md bg-gradient-to-br ${accent.gradient} text-[0.6rem] font-extrabold text-white`}
                  >
                    {letter.key}
                  </span>
                  <span className={`text-[0.7rem] font-bold ${accent.text}`}>{letter.word}</span>
                </span>
                <span className="text-xs leading-relaxed text-slate-600">{letter.detail}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  )
}

export function Phase1() {
  return (
    <Section
      id="fase-1"
      phase="Fase 1 · Planificación"
      title="Diagnóstico, objetivos SMART y tiempo real"
      intro="Partir de un diagnóstico honesto, formular tres objetivos SMART y aterrizarlos en una matriz semanal."
      nav={{
        prev: { to: 'inicio', label: 'Inicio · Pregunta orientadora' },
        next: { to: 'fase-2', label: 'Fase 2 · Ejecución y monitoreo' },
      }}
    >
      <ExpandableDetails summary="Ampliar: diagnóstico, tres objetivos SMART y matriz semanal">
      <Reveal>
        <div className="flex items-start gap-3 rounded-2xl border border-tech/25 bg-tech/[0.04] p-4">
          <RefreshCw className="mt-0.5 h-4 w-4 shrink-0 text-tech" />
          <p className="text-sm leading-relaxed text-slate-600">
            <span className="font-bold text-ink">Continuidad con la Semana 1:</span> venimos de{' '}
            <strong className="text-ink">Cognición, Metacognición y Motivación</strong>; aquí las
            convertimos en un plan verificable para el Proyecto Integrador{' '}
            <strong className="text-ink">
              “Sistema inteligente para analizar datos académicos de estudiantes”
            </strong>
            .
          </p>
        </div>
      </Reveal>

      <Reveal>
        <div className="mt-8 flex items-start gap-2">
          <ClipboardList className="mt-0.5 h-4 w-4 shrink-0 text-royal" />
          <div>
            <h3 className="font-display text-2xl font-extrabold tracking-tight text-ink">
              Diagnóstico de aprendizaje
            </h3>
            <p className="mt-1 text-xs text-slate-500">
              Cada dificultad se conecta con un objetivo SMART para cerrar la brecha.
            </p>
          </div>
        </div>
      </Reveal>

      <Reveal>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <article className="rounded-3xl border border-emerald/20 bg-white p-5 shadow-soft">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald/10 text-emerald">
                <CheckCircle2 className="h-5 w-5" />
              </span>
              <h3 className="font-display text-lg font-bold text-ink">Fortalezas</h3>
            </div>
            <ul className="mt-4 space-y-2.5">
              {strengths.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-600">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald" />
                  {item}
                </li>
              ))}
            </ul>
          </article>

          <article className="rounded-3xl border border-amber/25 bg-white p-5 shadow-soft">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber/10 text-amber-600">
                <TriangleAlert className="h-5 w-5" />
              </span>
              <h3 className="font-display text-lg font-bold text-ink">Dificultades</h3>
            </div>
            <ul className="mt-4 space-y-2.5">
              {difficulties.map((item) => (
                <li
                  key={item.label}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-600"
                >
                  <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber" />
                  <span className="flex-1">{item.label}</span>
                  <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-amber/10 px-2 py-0.5 text-[0.6rem] font-bold text-amber-700">
                    <ArrowRight className="h-2.5 w-2.5" />
                    {item.objective}
                  </span>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </Reveal>

      <div className="mt-10">
        <Reveal>
          <div className="flex items-center gap-2">
            <Target className="h-4 w-4 text-royal" />
            <h3 className="font-display text-2xl font-extrabold tracking-tight text-ink">
              Tres objetivos SMART
            </h3>
          </div>
        </Reveal>

        <div className="mt-4 space-y-4">
          {objectives.map((objective, index) => (
            <Reveal key={objective.id} delay={index * 70}>
              <ObjectiveCard objective={objective} />
            </Reveal>
          ))}
        </div>
      </div>

      <div className="mt-10">
        <Reveal>
          <div className="flex items-center gap-2">
            <CalendarDays className="h-4 w-4 text-tech" />
            <h3 className="font-display text-2xl font-extrabold tracking-tight text-ink">
              Matriz semanal
            </h3>
          </div>
        </Reveal>

        <Reveal delay={70}>
          <div className="mt-4 overflow-x-auto rounded-3xl border border-navy/10 bg-white shadow-soft">
            <table className="w-full min-w-[900px] text-left text-sm">
              <thead>
                <tr className="border-b border-navy/5 bg-smoke/60 text-[0.62rem] uppercase tracking-[0.14em] text-slate-400">
                  <th scope="col" className="px-4 py-3 font-semibold">Día</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Hora</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Actividad</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Técnica</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Herramienta</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Objetivo</th>
                </tr>
              </thead>
              <tbody>
                {planningRows.map((row) => (
                  <tr key={row.id} className="border-b border-navy/5 align-top last:border-0">
                    <td className="whitespace-nowrap px-4 py-3 font-semibold text-ink">{row.day}</td>
                    <td className="whitespace-nowrap px-4 py-3 text-xs text-slate-500">
                      <span className="inline-flex items-center gap-1">
                        <Clock3 className="h-3 w-3" />
                        {row.time}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-xs leading-relaxed text-slate-600">{row.activity}</td>
                    <td className="px-4 py-3 text-xs text-slate-600">{row.technique}</td>
                    <td className="px-4 py-3 text-xs text-slate-600">{row.tools}</td>
                    <td className="whitespace-nowrap px-4 py-3">
                      <span className="rounded-full bg-navy/10 px-2.5 py-1 text-[0.65rem] font-bold text-navy">
                        {row.goal}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

          </div>
        </Reveal>

        <Reveal delay={120}>
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            <div className="rounded-2xl border border-tech/20 bg-tech/[0.04] p-4">
              <p className="text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-slate-400">
                Carga semanal
              </p>
              <p className="mt-1 font-display text-2xl font-extrabold text-ink">
                {planningSummary.weeklyTotal}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-slate-500">
                {planningSummary.studyTime} + {planningSummary.reviewTime}.
              </p>
              <p className="mt-2 border-t border-tech/20 pt-2 text-[0.7rem] leading-relaxed text-slate-600">
                {planningSummary.objective2}
              </p>
            </div>
            <div className="rounded-2xl border border-navy/10 bg-smoke/60 p-4 sm:col-span-2">
              <p className="text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-slate-400">
                Regla de ajuste
              </p>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">{planningSummary.note}</p>
            </div>
          </div>
        </Reveal>
      </div>
      </ExpandableDetails>
    </Section>
  )
}
