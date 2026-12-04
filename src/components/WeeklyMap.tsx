import {
  ArrowRight,
  BookOpenCheck,
  CalendarClock,
  FileText,
  NotebookPen,
  PenLine,
} from 'lucide-react'
import { weeklyTopics, type WeeklyTopicId } from '../data/content'

const topicIcons: Record<WeeklyTopicId, typeof BookOpenCheck> = {
  lectura: BookOpenCheck,
  apuntes: NotebookPen,
  parafrasis: PenLine,
  resumen: FileText,
  planificacion: CalendarClock,
}

export function WeeklyMap() {
  return (
    <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.04] p-3 sm:p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-aqua">
          Mapa de los 5 temas
        </p>
        <p className="text-[0.65rem] text-slate-400">Un ciclo, no pasos aislados</p>
      </div>

      <ol className="mt-3 grid gap-2 sm:grid-cols-5">
        {weeklyTopics.map((topic, index) => {
          const Icon = topicIcons[topic.id]
          return (
            <li
              key={topic.id}
              className="relative rounded-xl border border-white/10 bg-ink/50 p-3"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-white/[0.07] text-aqua">
                  <Icon className="h-3.5 w-3.5" />
                </span>
                <span className="font-display text-[0.6rem] font-extrabold text-white/30">
                  {topic.number}
                </span>
              </div>
              <p className="mt-2 font-display text-[0.72rem] font-bold leading-snug text-white">
                {topic.title}
              </p>
              <p className="mt-1 text-[0.68rem] leading-relaxed text-slate-400">{topic.detail}</p>

              {index < weeklyTopics.length - 1 ? (
                <span
                  aria-hidden="true"
                  className="absolute -right-[7px] top-1/2 hidden h-5 w-5 -translate-y-1/2 items-center justify-center rounded-full border border-white/10 bg-ink text-aqua sm:flex"
                >
                  <ArrowRight className="h-3 w-3" />
                </span>
              ) : null}
            </li>
          )
        })}
      </ol>

      <p className="mt-3 text-[0.7rem] leading-relaxed text-slate-400">
        La planificación cierra y reinicia el ciclo: revisa la evidencia, ajusta las metas y vuelve
        a leer con un propósito más preciso.
      </p>
    </div>
  )
}
