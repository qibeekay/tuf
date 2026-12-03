import React from 'react'

import { LOCAL_LOGO_SRC } from './media'

/** The TUF logo. Always on a light surface or a white chip — never recoloured, stretched or cropped. */
export function Logo({ chip = false, className = 'h-10' }: { chip?: boolean; className?: string }) {
  const img = (
    <img
      src={LOCAL_LOGO_SRC}
      alt="Tosin Umoren Foundation"
      width={330}
      height={150}
      className={`${className} w-auto object-contain`}
      decoding="async"
    />
  )
  if (!chip) return img
  return <span className="inline-flex rounded-md bg-white px-3 py-1.5">{img}</span>
}
