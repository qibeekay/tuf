import React from 'react'

/**
 * Neutral initials avatar for team profiles until TUF supplies real staff
 * portraits. Avoids generated or stock faces, which undermine non-profit trust.
 */
export function TeamAvatar({
  initials,
  role,
  tone = 'sand',
}: {
  initials: string
  role: string
  tone?: 'sand' | 'blue'
}) {
  const styles =
    tone === 'blue'
      ? 'bg-brand-50 text-brand border-brand-100'
      : 'bg-sand-100 text-navy border-line'

  return (
    <div
      role="img"
      aria-label={`Initials placeholder for ${role}`}
      className={`flex aspect-[4/5] w-full flex-col items-center justify-center rounded-lg border ${styles}`}
    >
      <span className="flex h-20 w-20 items-center justify-center rounded-full bg-white font-display text-2xl font-bold tracking-tight text-navy ring-1 ring-inset ring-line">
        {initials}
      </span>
      <span className="mt-4 t-caption text-subtle">Portrait to be supplied</span>
    </div>
  )
}
