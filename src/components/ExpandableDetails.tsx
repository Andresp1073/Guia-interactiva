import { ChevronDown } from 'lucide-react'
import type { ReactNode } from 'react'

type ExpandableDetailsProps = {
  summary: string
  children: ReactNode
  dark?: boolean
}

export function ExpandableDetails({
  summary,
  children,
  dark = false,
}: ExpandableDetailsProps) {
  const boxStyle = dark ? 'border-white/10 bg-white/[0.04]' : 'border-navy/10 bg-white'
  const hoverStyle = dark ? 'hover:bg-white/[0.07] text-white' : 'hover:bg-smoke text-ink'
  const badgeStyle = dark
    ? 'border-aqua/35 bg-aqua/10 text-aqua'
    : 'border-tech/35 bg-tech/10 text-tech'

  return (
    <details className={`group overflow-hidden rounded-2xl border ${boxStyle}`}>
      <summary
        className={`flex cursor-pointer list-none flex-wrap items-center justify-between gap-x-3 gap-y-2 px-4 py-3.5 text-sm font-bold transition-colors [&::-webkit-details-marker]:hidden ${hoverStyle}`}
      >
        <span className="flex min-w-0 items-center gap-2.5">
          <span
            className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border transition-transform duration-300 ease-out group-open:rotate-180 ${badgeStyle}`}
            aria-hidden="true"
          >
            <ChevronDown className="h-4 w-4" strokeWidth={2.5} />
          </span>
          <span className="min-w-0">{summary}</span>
        </span>

        <span
          className={`inline-flex shrink-0 animate-pulse rounded-full border px-3 py-1 text-[0.65rem] font-extrabold uppercase tracking-[0.12em] transition-opacity group-open:hidden ${badgeStyle}`}
        >
          Despliega para ver el contenido
        </span>
      </summary>

      <div
        className={`border-t p-4 sm:p-5 ${
          dark ? 'border-white/10' : 'border-navy/10'
        }`}
      >
        {children}
      </div>
    </details>
  )
}
