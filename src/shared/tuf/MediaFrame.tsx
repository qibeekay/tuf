import React, { useState } from 'react'

import { MEDIA, type MediaId } from './media'

interface MediaFrameProps {
  id: MediaId
  ratio?: string
  sizes?: string
  priority?: boolean
  hoverZoom?: boolean
  alt?: string
  className?: string
  imgClassName?: string
}

/**
 * Responsive, zero-CLS image component backed by src/shared/tuf/media.ts.
 * Uses a warm colour placeholder, smooth fade-in on decode, fixed aspect ratio,
 * and optional calm 1.04 hover zoom over 500ms.
 */
export function MediaFrame({
  id,
  ratio,
  sizes = '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 600px',
  priority = false,
  hoverZoom = false,
  alt,
  className = '',
  imgClassName = '',
}: MediaFrameProps) {
  const asset = MEDIA[id]
  const [loaded, setLoaded] = useState(false)

  return (
    <div
      style={{
        aspectRatio: ratio ?? asset.aspectRatio,
        backgroundColor: asset.placeholderColor,
      }}
      className={`relative w-full overflow-hidden ${className}`}
    >
      <img
        src={asset.src}
        srcSet={asset.srcSet}
        sizes={sizes}
        alt={alt ?? asset.alt}
        width={asset.width}
        height={asset.height}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        {...(priority ? ({ fetchpriority: 'high' } as Record<string, string>) : {})}
        onLoad={() => setLoaded(true)}
        style={{ objectPosition: asset.focalPoint }}
        className={`h-full w-full object-cover transition-[opacity,transform] duration-[500ms] ease-tuf ${
          loaded ? 'opacity-100' : 'opacity-0'
        } ${hoverZoom ? 'group-hover:scale-[1.04] motion-reduce:group-hover:scale-100' : ''} ${imgClassName}`}
      />
    </div>
  )
}
