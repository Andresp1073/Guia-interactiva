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
  return (
    <details
      className={`group overflow-hidden rounded-2xl border ${
        dark ? 'border-white/10 bg-white/[0.04]' : 'border-navy/10 bg-white'
      }`}
    >
      <summary
        className={`cursor-pointer px-4 py-3 text-sm font-bold transition ${
          dark ? 'text-white hover:bg-white/[0.06]' : 'text-ink hover:bg-smoke'
        }`}
      >
        {summary}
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
