import React, { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { Pause, Play } from 'lucide-react'

import { HERO_VIDEO, MEDIA } from './media'
import { EASE } from './motion'

function isDataSaverOn(): boolean {
  if (typeof navigator === 'undefined') return false
  const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection
  return Boolean(conn?.saveData)
}

/**
 * Calm hero visual with a muted, on-demand short video.
 * - Poster image eases from 1.06 -> 1 over 1.2s on load (transform only).
 * - Subtle scroll parallax capped at 24px travel.
 * - Video loads and plays ONLY on tap or hover, never with sound, and never
 *   when prefers-reduced-motion or Save-Data is enabled.
 */
export function HeroVideo({ className = '' }: { className?: string }) {
  const poster = MEDIA[HERO_VIDEO.posterId]
  const reduce = useReducedMotion()
  const containerRef = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)

  const [saveData, setSaveData] = useState(false)
  const [activated, setActivated] = useState(false)
  const [playing, setPlaying] = useState(false)
  const [posterLoaded, setPosterLoaded] = useState(false)

  useEffect(() => {
    setSaveData(isDataSaverOn())
  }, [])

  const allowVideo = !reduce && !saveData

  // Subtle parallax capped at 24px total travel (-12px to +12px)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  })
  const parallaxY = useTransform(scrollYProgress, [0, 1], [0, 24])

  const startPlayback = () => {
    if (!allowVideo) return
    setActivated(true)
    requestAnimationFrame(() => {
      const v = videoRef.current
      if (!v) return
      v.muted = true
      v.play()
        .then(() => setPlaying(true))
        .catch(() => setPlaying(false))
    })
  }

  const pausePlayback = () => {
    const v = videoRef.current
    if (v && !v.paused) {
      v.pause()
      setPlaying(false)
    }
  }

  const togglePlayback = () => {
    if (!allowVideo) return
    if (playing) {
      pausePlayback()
    } else {
      startPlayback()
    }
  }

  return (
    <div
      ref={containerRef}
      onMouseEnter={startPlayback}
      onMouseLeave={pausePlayback}
      style={{
        aspectRatio: '4 / 3',
        backgroundColor: poster.placeholderColor,
      }}
      className={`group relative w-full overflow-hidden rounded-xl border border-line/60 ${className}`}
    >
      <motion.div
        style={{ y: reduce ? 0 : parallaxY }}
        className="h-full w-full will-change-transform"
      >
        <motion.div
          initial={reduce ? false : { scale: 1.06, opacity: 0.85 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.2, ease: EASE }}
          className="h-full w-full"
        >
          <img
            src={poster.src}
            srcSet={poster.srcSet}
            sizes="(max-width: 1024px) 100vw, 560px"
            alt={poster.alt}
            width={poster.width}
            height={poster.height}
            loading="eager"
            decoding="sync"
            {...({ fetchpriority: 'high' } as Record<string, string>)}
            onLoad={() => setPosterLoaded(true)}
            style={{ objectPosition: poster.focalPoint }}
            className={`h-full w-full object-cover transition-opacity duration-500 ease-tuf ${
              posterLoaded ? 'opacity-100' : 'opacity-0'
            }`}
          />
        </motion.div>

        {allowVideo && activated && (
          <video
            ref={videoRef}
            src={HERO_VIDEO.src}
            poster={poster.src}
            muted
            loop
            playsInline
            preload="metadata"
            aria-label="Short muted preview of community support and learning sessions"
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ease-tuf ${
              playing ? 'opacity-100' : 'opacity-0'
            }`}
          />
        )}
      </motion.div>

      {/* Subtle bottom gradient for control legibility only */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-navy/50 to-transparent"
      />

      {allowVideo && (
        <button
          type="button"
          onClick={togglePlayback}
          aria-pressed={playing}
          aria-label={playing ? 'Pause silent preview video' : 'Play silent preview video'}
          className="absolute bottom-4 right-4 inline-flex min-h-10 items-center gap-2 rounded-full bg-white/95 px-4 py-2 text-xs font-semibold text-navy shadow-1 backdrop-blur-sm transition-[transform,background-color] duration-200 ease-tuf hover:bg-white active:scale-[0.97]"
        >
          {playing ? (
            <>
              <Pause className="h-3.5 w-3.5 text-brand" aria-hidden />
              <span>Pause preview</span>
            </>
          ) : (
            <>
              <Play className="h-3.5 w-3.5 text-brand" fill="currentColor" aria-hidden />
              <span>Play silent preview</span>
            </>
          )}
        </button>
      )}
    </div>
  )
}
