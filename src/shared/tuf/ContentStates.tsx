import React from 'react'
import { RefreshCw } from 'lucide-react'

export type LoadState = 'populated' | 'loading' | 'empty' | 'error'

/** Skeleton cards that reserve the exact space of the real cards (no layout shift). */
export function CardSkeletons({ count = 3, ratio = '4 / 3' }: { count?: number; ratio?: string }) {
  return (
    <div aria-busy="true" aria-live="polite" className="contents">
      <span className="sr-only">Loading…</span>
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} aria-hidden className="flex flex-col">
          <div
            className="w-full animate-pulse rounded-lg bg-sand-200 motion-reduce:animate-none"
            style={{ aspectRatio: ratio }}
          />
          <div className="mt-4 h-3 w-24 animate-pulse rounded-full bg-sand-200 motion-reduce:animate-none" />
          <div className="mt-3 h-5 w-4/5 animate-pulse rounded-full bg-sand-200 motion-reduce:animate-none" />
          <div className="mt-2 h-5 w-3/5 animate-pulse rounded-full bg-sand-200 motion-reduce:animate-none" />
        </div>
      ))}
    </div>
  )
}

/** A graceful empty state that invites the visitor to do something useful. */
export function EmptyState({
  title,
  body,
  action,
  secondary,
}: {
  title: string
  body: string
  action?: React.ReactNode
  secondary?: React.ReactNode
}) {
  return (
    <div className="col-span-full rounded-lg border border-line bg-sand-50 px-6 py-12 text-center sm:px-12">
      <svg aria-hidden viewBox="0 0 64 40" className="mx-auto h-10 w-16 text-brand">
        <circle cx="22" cy="20" r="14" fill="none" stroke="currentColor" strokeWidth="3.5" />
        <circle cx="42" cy="20" r="14" fill="none" stroke="var(--tuf-navy-950)" strokeWidth="3.5" />
      </svg>
      <h3 className="mx-auto mt-5 max-w-md t-h3 text-navy">{title}</h3>
      <p className="mx-auto mt-2 max-w-md t-body text-muted">{body}</p>
      {(action || secondary) && (
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          {action}
          {secondary}
        </div>
      )}
    </div>
  )
}

/** A friendly error state. Never shows technical messages to visitors. */
export function ErrorState({ what, onRetry }: { what: string; onRetry?: () => void }) {
  return (
    <div
      role="alert"
      className="col-span-full flex flex-col items-start gap-4 rounded-lg border border-line bg-white p-6 sm:flex-row sm:items-center sm:p-8"
    >
      <div className="min-w-0 flex-1">
        <h3 className="t-h4 text-navy">We couldn’t load {what} just now.</h3>
        <p className="mt-1 t-small text-muted">
          This is usually a weak connection. Try again, or come back in a few minutes.
        </p>
      </div>
      <button
        onClick={onRetry}
        className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full bg-navy px-5 font-semibold text-white transition-[background-color,transform] duration-250 ease-tuf hover:-translate-y-[1.5px] hover:bg-navy-800 active:scale-[0.98]"
      >
        <RefreshCw className="h-4 w-4" aria-hidden /> Try again
      </button>
    </div>
  )
}
