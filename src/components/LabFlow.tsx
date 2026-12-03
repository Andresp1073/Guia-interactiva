import { useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  BookOpenCheck,
  Check,
  FileText,
  FlaskConical,
  Lightbulb,
  NotebookPen,
  PenLine,
  Quote,
  RotateCcw,
  Scale,
  Sparkles,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

const steps: { id: string; label: string; short: string; icon: LucideIcon }[] = [
  { id: 'lectura', label: 'Lectura crítica', short: 'Tesis, método y postura', icon: BookOpenCheck },
  { id: 'apuntes', label: 'Apuntes Cornell', short: 'Preguntas y notas', icon: NotebookPen },
  { id: 'parafrasis', label: 'Paráfrasis', short: 'Original vs. elaborada', icon: PenLine },
  { id: 'resumen', label: 'Resumen analítico', short: 'Síntesis con evidencia', icon: FileText },
]

const criticalReading = [
  {
    id: 'tesis',
    label: 'Tesis',
    icon: Lightbulb,
    accent: 'border-amber/30 bg-amber/[0.06]',
    iconClass: 'bg-amber/15 text-amber-600',
    text: 'Predecir el rendimiento académico en 5 niveles (A–E) con clasificadores bayesianos J48 en Weka, demostrando que los factores humanos superan a los materiales.',
  },
  {
    id: 'metodologia',
    label: 'Metodología',
    icon: FlaskConical,
    accent: 'border-royal/25 bg-royal/[0.05]',
    iconClass: 'bg-royal/10 text-royal',
    text: 'Muestra n=121 de un universo M=460; 22 atributos reducidos a 5 variables clave (F1g, F4d, F4e, F4f, F4g); precisión del 91.67% validada con ANOVA.',
  },
  {
    id: 'postura',
    label: 'Postura crítica',
    icon: Scale,
    accent: 'border-tech/30 bg-tech/[0.06]',
    iconClass: 'bg-tech/15 text-teal-700',
    text: 'Acierto en alertas tempranas con muestras pequeñas, pero limitado a Ingeniería Industrial y sin variables de entornos digitales actuales que nuestro proyecto en Unicauca sí abordará.',
  },
]

const cornell = [
  {
    id: 'q1',
    question: '¿Algoritmo usado?',
    note: 'Dataset .arff procesado en Weka. Clasificadores bayesianos J48 (árbol de decisión).',
  },
  {
    id: 'q2',
    question: '¿Variables predictoras?',
    note: 'De 22 atributos se redujeron a 5 variables clave: F1g, F4d, F4e, F4f y F4g.',
  },
  {
    id: 'q3',
    question: '¿Hallazgo clave?',
    note: 'Hallazgo contraintuitivo: el exceso de confianza docente (F4d > 4) baja el rendimiento a D. Equilibrio óptimo: buena pedagogía > 3, buenos horarios > 4 y relación respetuosa ≤ 4.',
  },
]

const paraphraseMoves = [
  'Verbo de atribución: “De acuerdo con Castrillón et al. (2020)…”',
  'Reformulación con sinónimos, sin copiar la estructura original.',
  'Cita APA conservada para dar trazabilidad a la fuente.',
  'Idea central reconstruida con palabras propias.',
]

function StepContent({ step }: { step: number }) {
  if (step === 0) {
    return (
      <div>
        <div className="mb-5 flex flex-wrap items-center gap-2 rounded-xl border border-dashed border-tech/30 bg-tech/[0.04] px-4 py-3 text-xs text-slate-600">
          <span className="font-bold uppercase tracking-wide text-navy">Qué buscamos:</span>
          {['Tesis', 'Metodología', 'Evidencia', 'Límites'].map((item) => (
            <span key={item} className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-1 font-semibold">
              <Check className="h-3 w-3 text-emerald" />
              {item}
            </span>
          ))}
        </div>
        <div className="grid gap-4 lg:grid-cols-3">
          {criticalReading.map((block) => (
            <article key={block.id} className={`rounded-2xl border p-5 ${block.accent}`}>
              <div className="flex items-center gap-2.5">
                <span className={`flex h-9 w-9 items-center justify-center rounded-lg ${block.iconClass}`}>
                  <block.icon className="h-4 w-4" />
                </span>
                <h5 className="font-display text-sm font-bold text-ink">{block.label}</h5>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">{block.text}</p>
            </article>
          ))}
        </div>
        <p className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-slate-500">
          <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber" />
          Leer críticamente es separar lo que el autor afirma de lo que la evidencia permite concluir.
        </p>
      </div>
    )
  }

  if (step === 1) {
    return (
      <div className="overflow-hidden rounded-2xl border border-navy/10 bg-[#FFFEFA]">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-rose-200/70 bg-rose-50/60 px-5 py-3">
          <div className="flex items-center gap-2">
            <NotebookPen className="h-4 w-4 text-rose-500" />
            <span className="font-display text-sm font-bold text-ink">Hoja de apuntes · Método Cornell</span>
          </div>
          <span className="text-[0.65rem] font-semibold uppercase tracking-wide text-slate-400">
            Semana 2 · Castrillón et al. (2020)
          </span>
        </div>
        <div className="grid md:grid-cols-12">
          <div className="border-b border-rose-200/60 bg-rose-50/30 p-5 md:col-span-4 md:border-b-0 md:border-r">
            <p className="text-[0.62rem] font-bold uppercase tracking-[0.16em] text-rose-400">
              Preguntas guía
            </p>
            <ul className="mt-3 space-y-3">
              {cornell.map((item) => (
                <li key={item.id} className="flex items-start gap-2">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-rose-100 text-[0.6rem] font-bold text-rose-500">
                    ?
                  </span>
                  <span className="text-sm font-semibold leading-snug text-slate-700">{item.question}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="cornell-lines p-5 md:col-span-8">
            <p className="text-[0.62rem] font-bold uppercase tracking-[0.16em] text-slate-400">
              Notas de lectura
            </p>
            <ul className="mt-2 space-y-3">
              {cornell.map((item) => (
                <li key={item.id} className="rounded-lg bg-white/80 px-3 py-2 text-sm leading-relaxed text-slate-600">
                  {item.note}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="border-t-2 border-rose-200/70 bg-amber/[0.06] p-5">
          <p className="text-[0.62rem] font-bold uppercase tracking-[0.16em] text-amber-600">
            Pie de página · Síntesis
          </p>
          <p className="mt-1.5 text-sm font-medium leading-relaxed text-slate-700">
            El factor humano, cuando está en equilibrio, predice mejor el rendimiento académico que
            los recursos materiales de la institución.
          </p>
        </div>
      </div>
    )
  }

  if (step === 2) {
    return (
      <div>
        <div className="grid gap-4 md:grid-cols-2">
          <article className="rounded-2xl border border-navy/10 bg-smoke/60 p-5">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-[0.62rem] font-bold uppercase tracking-[0.16em] text-slate-500">
                <Quote className="h-3.5 w-3.5" />
                Texto original
              </span>
              <span className="rounded-full bg-slate-200/70 px-2 py-0.5 text-[0.6rem] font-bold text-slate-500">
                Fuente citada
              </span>
            </div>
            <p className="mt-3 border-l-2 border-slate-300 pl-4 text-sm italic leading-relaxed text-slate-600">
              “Los resultados encontrados en este trabajo permiten inferir que un excelente o muy
              buen promedio académico depende de la dedicación y empeño que los docentes y
              estudiantes pongan en sus clases, más que de los mismos recursos materiales con que
              cuente la institución”
            </p>
            <p className="mt-3 text-xs font-semibold text-slate-500">
              (Castrillón et al., 2020, p. 100)
            </p>
          </article>

          <article className="relative rounded-2xl border border-emerald/30 bg-emerald/[0.05] p-5 shadow-soft">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-[0.62rem] font-bold uppercase tracking-[0.16em] text-emerald">
                <PenLine className="h-3.5 w-3.5" />
                Paráfrasis elaborada
              </span>
              <span className="rounded-full bg-emerald/15 px-2 py-0.5 text-[0.6rem] font-bold text-teal-700">
                Redacción propia
              </span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-700">
              De acuerdo con Castrillón et al. (2020), el éxito académico en la educación superior
              está determinado principalmente por el factor humano —específicamente el compromiso
              pedagógico de los profesores y la disciplina del alumnado—, superando el impacto que
              pueda tener la infraestructura física o tecnológica de la universidad.
            </p>
            <div className="mt-4 flex items-center gap-2 rounded-lg bg-white/70 px-3 py-2 text-[0.65rem] font-semibold text-slate-500">
              <Check className="h-3.5 w-3.5 text-emerald" />
              Misma idea, estructura y vocabulario distintos.
            </div>
          </article>
        </div>

        <div className="mt-5 rounded-2xl border border-navy/10 bg-white p-5">
          <p className="text-[0.62rem] font-bold uppercase tracking-[0.16em] text-navy">
            Movimientos de la paráfrasis
          </p>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">
            {paraphraseMoves.map((move) => (
              <li key={move} className="flex items-start gap-2 text-xs leading-relaxed text-slate-600">
                <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-tech/15 text-tech">
                  <Check className="h-2.5 w-2.5" strokeWidth={3} />
                </span>
                {move}
              </li>
            ))}
          </ul>
        </div>

        <p className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-slate-500">
          <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber" />
          Regla de oro: si puedes tapar el original y explicar la idea con tus palabras, la
          paráfrasis funciona.
        </p>
      </div>
    )
  }

  return (
    <div className="grid gap-4 lg:grid-cols-12">
      <article className="rounded-2xl border border-navy/10 bg-white p-5 shadow-soft lg:col-span-8 sm:p-6">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-[0.62rem] font-bold uppercase tracking-[0.16em] text-royal">
            <FileText className="h-3.5 w-3.5" />
            Resumen analítico
          </span>
          <span className="rounded-full bg-royal/10 px-2 py-0.5 text-[0.6rem] font-bold text-royal">
            Integra las 3 etapas
          </span>
        </div>
        <p className="mt-4 text-sm leading-7 text-slate-700">
          El estudio de Castrillón et al. (2020) tuvo como objetivo predecir el rendimiento
          académico de estudiantes universitarios mediante técnicas de inteligencia artificial. Para
          ello trabajó con una muestra de 121 estudiantes (de un universo de 460), describiendo 22
          atributos que fueron reducidos a 5 variables clave (F1g, F4d, F4e, F4f y F4g). Empleando el
          software Weka y clasificadores bayesianos J48, alcanzó una precisión del 91.67%, validada
          mediante ANOVA. Los resultados muestran que los factores humanos —compromiso docente,
          disciplina del estudiante y prácticas laborales moderadas— pesan más que los recursos
          materiales. Además, un exceso de confianza docente (F4d &gt; 4) se asocia con la caída del
          rendimiento al nivel D. La principal limitación es que el estudio se restringe a Ingeniería
          Industrial y no incorpora variables de entornos digitales, aspecto que nuestro Proyecto
          Integrador en Unicauca busca abordar.
        </p>
        <div className="mt-5 flex flex-wrap gap-1.5">
          {[
            'Objetivo',
            'Muestra n=121',
            'Weka + J48',
            'Precisión 91.67%',
            'F4d > 4 → nivel D',
            'Factores humanos > materiales',
            'Limitación',
          ].map(
            (chip) => (
              <span
                key={chip}
                className="rounded-full border border-navy/10 bg-smoke px-2.5 py-1 text-[0.65rem] font-semibold text-slate-600"
              >
                {chip}
              </span>
            ),
          )}
        </div>
      </article>

      <aside className="rounded-2xl border border-emerald/25 bg-emerald/[0.05] p-5 lg:col-span-4">
        <p className="text-[0.62rem] font-bold uppercase tracking-[0.16em] text-teal-700">
          Checklist del resumen
        </p>
        <ul className="mt-3 space-y-2.5">
          {[
            'Integra objetivo, método y conclusión.',
            'Conserva los datos verificables (n, %, software).',
            'No copia fragmentos del original.',
            'Cierra con una limitación o proyección.',
          ].map((item) => (
            <li key={item} className="flex items-start gap-2 text-xs leading-relaxed text-slate-600">
              <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald" />
              {item}
            </li>
          ))}
        </ul>
      </aside>
    </div>
  )
}

export function LabFlow() {
  const [step, setStep] = useState(0)
  const current = steps[step]
  const isLast = step === steps.length - 1

  return (
    <div className="overflow-hidden rounded-3xl border border-navy/10 bg-white shadow-soft">
      <div className="border-b border-navy/5 p-5 sm:p-6">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-[0.62rem] font-bold uppercase tracking-[0.18em] text-tech">
              Laboratorio interactivo de lectura y escritura
            </p>
            <h4 className="mt-1 font-display text-lg font-bold text-ink">
              Un texto, cuatro transformaciones
            </h4>
          </div>
          <span className="rounded-full bg-navy/5 px-3 py-1 text-[0.65rem] font-bold uppercase tracking-wide text-navy">
            Paso {step + 1} de {steps.length}
          </span>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {steps.map((item, index) => {
            const active = index === step
            const completed = index < step
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setStep(index)}
                aria-pressed={active}
                className={`flex items-start gap-2 rounded-xl border p-2.5 text-left transition ${
                  active
                    ? 'border-tech bg-tech/[0.07] shadow-sm'
                    : completed
                      ? 'border-emerald/30 bg-emerald/[0.04]'
                      : 'border-navy/10 bg-white hover:border-tech/30'
                }`}
              >
                <span
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${
                    active
                      ? 'bg-tech text-white'
                      : completed
                        ? 'bg-emerald text-white'
                        : 'bg-navy/5 text-slate-500'
                  }`}
                >
                  {completed ? <Check className="h-3.5 w-3.5" /> : <item.icon className="h-3.5 w-3.5" />}
                </span>
                <span className="min-w-0">
                  <span className="block text-[0.72rem] font-bold leading-tight text-ink">
                    {index + 1}. {item.label}
                  </span>
                  <span className="mt-0.5 hidden text-[0.62rem] leading-snug text-slate-400 sm:block">
                    {item.short}
                  </span>
                </span>
              </button>
            )
          })}
        </div>

        <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-navy/10">
          <div
            className="h-full rounded-full bg-gradient-to-r from-tech to-royal transition-all duration-500"
            style={{ width: `${((step + 1) / steps.length) * 100}%` }}
          />
        </div>
      </div>

      <div className="p-5 sm:p-6">
        <h5 className="mb-4 font-display text-base font-bold text-ink">
          {step + 1}. {current.label}
        </h5>
        <div key={current.id} className="step-enter">
          <StepContent step={step} />
        </div>
      </div>

      <div className="flex items-center justify-between gap-3 border-t border-navy/5 bg-smoke/60 px-5 py-4">
        <button
          type="button"
          onClick={() => setStep((prev) => Math.max(0, prev - 1))}
          disabled={step === 0}
          className="inline-flex items-center gap-1.5 rounded-full border border-navy/10 bg-white px-4 py-2 text-xs font-semibold text-navy transition hover:border-tech disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Anterior
        </button>
        <button
          type="button"
          onClick={() => setStep((prev) => (isLast ? 0 : Math.min(steps.length - 1, prev + 1)))}
          className="inline-flex items-center gap-1.5 rounded-full bg-navy px-4 py-2 text-xs font-semibold text-white transition hover:bg-royal"
        >
          {isLast ? (
            <>
              <RotateCcw className="h-3.5 w-3.5" />
              Reiniciar flujo
            </>
          ) : (
            <>
              Siguiente: {steps[step + 1].label}
              <ArrowRight className="h-3.5 w-3.5" />
            </>
          )}
        </button>
      </div>
    </div>
  )
}
