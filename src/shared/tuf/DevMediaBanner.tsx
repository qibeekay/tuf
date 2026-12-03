import React, { useState } from 'react'
import { X } from 'lucide-react'

/**
 * Subtle dev-only notice indicating that demo photography is active.
 * Automatically omitted in production builds (`import.meta.env.DEV === false`)
 * and dismissible in dev. Remove this component once real TUF media is loaded.
 */
export function DevMediaBanner() {
  const [dismissed, setDismissed] = useState(false)
  if (!import.meta.env.DEV || dismissed) return null

  return (
    <div
      role="note"
      aria-label="Demo media notice"
      className="fixed bottom-4 left-4 z-50 flex items-center gap-2.5 rounded-full border border-line bg-white/95 py-1.5 pl-3.5 pr-2 text-xs font-medium text-navy shadow-1 backdrop-blur-sm"
    >
      <span aria-hidden className="h-2 w-2 rounded-full bg-brand" />
      <span>Demo media</span>
      <button
        type="button"
        onClick={() => setDismissed(true)}
        aria-label="Dismiss demo media notice"
        className="flex h-6 w-6 items-center justify-center rounded-full text-muted transition-colors hover:bg-sand-100 hover:text-navy"
      >
        <X className="h-3.5 w-3.5" aria-hidden />
      </button>
    </div>
  )
}
