import { Check, CheckCheck, ClipboardCheck, RotateCcw, Save } from 'lucide-react'
import { useLocalStorage } from '../hooks/useLocalStorage'
import type { ChecklistGroup } from '../data/content'

type ChecklistProps = {
  title: string
  subtitle: string
  storageKey: string
  groups: ChecklistGroup[]
}

export function Checklist({ title, subtitle, storageKey, groups }: ChecklistProps) {
  const [checked, setChecked] = useLocalStorage<string[]>(storageKey, [])
  const allIds = groups.flatMap((group) => group.items.map((item) => item.id))
  const validChecked = Array.isArray(checked)
    ? [...new Set(checked.filter((id): id is string => typeof id === 'string' && allIds.includes(id)))]
    : []
  const total = allIds.length
  const done = validChecked.length
  const percent = total === 0 ? 0 : Math.round((done / total) * 100)

  const toggle = (id: string) => {
    setChecked((prev) => {
      const current = Array.isArray(prev)
        ? [...new Set(prev.filter((item): item is string => typeof item === 'string' && allIds.includes(item)))]
        : []
      return current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    })
  }

  const reset = () => setChecked([])
  const markAll = () => setChecked(groups.flatMap((group) => group.items.map((item) => item.id)))

  return (
    <div className="overflow-hidden rounded-3xl border border-navy/10 bg-white shadow-soft">
      <div className="border-b border-navy/5 bg-gradient-to-br from-navy/[0.04] to-tech/[0.06] p-5 sm:p-6">
        <div className="flex items-start gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-navy text-white">
            <ClipboardCheck className="h-5 w-5" />
          </span>
          <div>
            <h3 className="font-display text-lg font-bold text-ink">{title}</h3>
            <p className="mt-1 text-sm leading-relaxed text-slate-500">{subtitle}</p>
          </div>
        </div>

        <div className="mt-5">
          <div className="flex items-end justify-between gap-3">
            <div>
              <p className="font-display text-3xl font-extrabold leading-none text-ink">
                {percent}
                <span className="text-lg text-slate-400">%</span>
              </p>
              <p className="mt-1 text-xs font-medium text-slate-500">
                {done} de {total} pasos completados
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-end gap-2">
              <button
                type="button"
                onClick={markAll}
                disabled={done === total}
                className="inline-flex items-center gap-1.5 rounded-full border border-navy/10 bg-white px-3 py-1.5 text-xs font-semibold text-slate-600 transition hover:border-emerald/50 hover:text-emerald disabled:cursor-not-allowed disabled:opacity-40"
              >
                <CheckCheck className="h-3.5 w-3.5" />
                Marcar todo
              </button>
              <button
                type="button"
                onClick={reset}
                disabled={done === 0}
                className="inline-flex items-center gap-1.5 rounded-full border border-navy/10 bg-white px-3 py-1.5 text-xs font-semibold text-slate-500 transition hover:border-amber/50 hover:text-amber-700 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reiniciar progreso
              </button>
            </div>
          </div>
          <div
            className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-navy/10"
            role="progressbar"
            aria-valuenow={percent}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Porcentaje de cumplimiento de la lista de verificación"
          >
            <div
              className="h-full rounded-full bg-gradient-to-r from-tech to-emerald transition-all duration-700 ease-out"
              style={{ width: `${percent}%` }}
            />
          </div>
        </div>
      </div>

      <div className="divide-y divide-navy/5">
        {groups.map((group) => {
          const groupDone = group.items.filter((item) => validChecked.includes(item.id)).length
          return (
            <div key={group.id} className="p-5 sm:p-6">
              <div className="flex items-center justify-between gap-3">
                <h4 className="text-sm font-bold text-ink">{group.title}</h4>
                <span className="rounded-full bg-navy/5 px-2.5 py-1 text-[0.65rem] font-bold uppercase tracking-wide text-navy">
                  {group.tag} · {groupDone}/{group.items.length}
                </span>
              </div>
              <ul className="mt-3 space-y-2">
                {group.items.map((item) => {
                  const isChecked = validChecked.includes(item.id)
                  return (
                    <li key={item.id}>
                      <label className="group flex cursor-pointer items-start gap-3 rounded-xl p-2 transition hover:bg-smoke">
                        <input
                          type="checkbox"
                          className="peer sr-only"
                          checked={isChecked}
                          onChange={() => toggle(item.id)}
                        />
                        <span
                          aria-hidden="true"
                          className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition ${
                            isChecked
                              ? 'border-emerald bg-emerald text-white'
                              : 'border-slate-300 bg-white text-transparent group-hover:border-tech'
                          }`}
                        >
                          <Check className="h-3.5 w-3.5" strokeWidth={3} />
                        </span>
                        <span
                          className={`text-sm leading-relaxed transition ${
                            isChecked ? 'text-slate-400 line-through' : 'text-slate-600'
                          }`}
                        >
                          {item.label}
                        </span>
                      </label>
                    </li>
                  )
                })}
              </ul>
            </div>
          )
        })}
      </div>

      <div className="flex items-center gap-2 border-t border-navy/5 bg-smoke/70 px-5 py-3 text-[0.7rem] text-slate-400 sm:px-6">
        <Save className="h-3.5 w-3.5" />
        Se guarda automáticamente en este navegador (localStorage).
      </div>
    </div>
  )
}
