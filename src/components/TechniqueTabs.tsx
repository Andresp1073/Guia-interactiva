import { useState } from 'react'
import { AlertTriangle, BookOpenCheck, FileText, NotebookPen, Search } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

const techniques: {
  id: string
  label: string
  tag: string
  icon: LucideIcon
  purpose: string
  when: string
  output: string
  caution: string
}[] = [
  {
    id: 'exploratoria',
    label: 'Lectura exploratoria',
    tag: 'Lunes · prelectura',
    icon: Search,
    purpose:
      'Reconocer el terreno antes de leer en profundidad: título, resumen, apartados y conclusiones.',
    when: 'Al recibir un artículo nuevo, para decidir si aporta al Proyecto Integrador.',
    output: 'Ficha de relevancia: ¿sirve? ¿por qué? ¿qué apartado priorizar?',
    caution: 'Quedarse solo en el abstract y creer que ya se leyó el paper.',
  },
  {
    id: 'critica',
    label: 'Lectura crítica',
    tag: 'Jueves · profundidad',
    icon: BookOpenCheck,
    purpose: 'Evaluar tesis, metodología, evidencia y límites de la investigación.',
    when: 'Con el artículo completo, en el bloque largo de lectura.',
    output: 'Notas con tesis, muestra, método, hallazgo y limitaciones.',
    caution: 'Subrayar sin cuestionar: la lectura pasiva no produce criterio.',
  },
  {
    id: 'cornell',
    label: 'Apuntes Cornell',
    tag: 'Jueves · registro',
    icon: NotebookPen,
    purpose:
      'Separar preguntas guía, notas y síntesis para recuperar la información al estudiar.',
    when: 'Durante y después de la lectura, para procesar lo comprendido.',
    output: 'Hoja Cornell lista para repasar y compartir con el equipo.',
    caution: 'Copiar texto literal sin transformarlo en una idea propia.',
  },
  {
    id: 'sintesis',
    label: 'Síntesis académica',
    tag: 'Sábado · producción',
    icon: FileText,
    purpose: 'Paráfrasis y resumen analítico con voz propia, datos verificables y cita APA.',
    when: 'Al cerrar cada fuente, antes de pasar a la siguiente.',
    output: 'Ficha de síntesis en Google Docs para el estado del arte.',
    caution: 'Parafrasear mal y rozar el plagio: siempre conserva la cita.',
  },
]

export function TechniqueTabs() {
  const [active, setActive] = useState(0)
  const technique = techniques[active]

  return (
    <div className="rounded-3xl border border-navy/10 bg-white p-5 shadow-soft sm:p-6">
      <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[0.62rem] font-bold uppercase tracking-[0.18em] text-tech">
            Tarjetas comparativas
          </p>
          <h4 className="mt-1 font-display text-lg font-bold text-ink">
            Cuatro técnicas, cuatro momentos
          </h4>
        </div>
        <p className="text-xs text-slate-500">Pestañas para comparar propósito, uso y producto.</p>
      </div>

      <div className="no-scrollbar mt-4 flex gap-2 overflow-x-auto pb-1 sm:grid sm:grid-cols-4 sm:overflow-visible">
        {techniques.map((item, index) => {
          const isActive = index === active
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActive(index)}
              aria-pressed={isActive}
              className={`flex shrink-0 items-center gap-2 rounded-xl border px-3 py-2.5 text-left text-xs font-semibold transition sm:shrink ${
                isActive
                  ? 'border-tech bg-tech/[0.07] text-navy shadow-sm'
                  : 'border-navy/10 text-slate-500 hover:border-tech/40 hover:text-navy'
              }`}
            >
              <span
                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${
                  isActive ? 'bg-tech text-white' : 'bg-navy/5 text-slate-500'
                }`}
              >
                <item.icon className="h-3.5 w-3.5" />
              </span>
              {item.label}
            </button>
          )
        })}
      </div>

      <div key={technique.id} className="step-enter mt-4 rounded-2xl border border-navy/5 bg-smoke/70 p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h5 className="font-display text-base font-bold text-ink">{technique.label}</h5>
          <span className="rounded-full bg-white px-2.5 py-1 text-[0.62rem] font-bold uppercase tracking-wide text-tech">
            {technique.tag}
          </span>
        </div>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          <div>
            <p className="text-[0.6rem] font-bold uppercase tracking-[0.14em] text-slate-400">
              Propósito
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{technique.purpose}</p>
          </div>
          <div>
            <p className="text-[0.6rem] font-bold uppercase tracking-[0.14em] text-slate-400">
              Cuándo usarla
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{technique.when}</p>
          </div>
          <div>
            <p className="text-[0.6rem] font-bold uppercase tracking-[0.14em] text-slate-400">
              Producto
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{technique.output}</p>
          </div>
        </div>
        <div className="mt-4 flex items-start gap-2 rounded-xl bg-amber/[0.08] px-3 py-2 text-xs leading-relaxed text-amber-800">
          <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber" />
          <span>
            <span className="font-semibold">Ojo con: </span>
            {technique.caution}
          </span>
        </div>
      </div>
    </div>
  )
}
