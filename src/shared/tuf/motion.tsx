import React, { useEffect, useRef, useState } from 'react'
import { AnimatePresence, animate, motion, useInView, useReducedMotion } from 'framer-motion'

/** Calm ease-out curve — no bounce or spring overshoot. */
export const EASE = [0.22, 1, 0.36, 1] as const

export const DUR = {
  press: 0.12,
  page: 0.25,
  base: 0.45,
  reveal: 0.5,
  hero: 0.78,
  counter: 1.6,
  stagger: 0.08,
} as const

/**
 * Scroll reveal: 24px rise, 500ms, ease-out, once only.
 * Static when prefers-reduced-motion is enabled.
 */
export function Reveal({
  children,
  className = '',
  delay = 0,
}: {
  children: React.ReactNode
  className?: string
  delay?: number
}) {
  const reduce = useReducedMotion()
  if (reduce) return <div className={className}>{children}</div>
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: DUR.reveal, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  )
}

/**
 * Staggered reveal container for card groups and lists (80ms child stagger, once only).
 */
export function StaggerGroup({
  children,
  className = '',
}: {
  children: React.ReactNode
  className?: string
}) {
  const reduce = useReducedMotion()
  if (reduce) return <div className={className}>{children}</div>
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.12 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: DUR.stagger,
          },
        },
      }}
    >
      {children}
    </motion.div>
  )
}

export function StaggerItem({
  children,
  className = '',
}: {
  children: React.ReactNode
  className?: string
}) {
  const reduce = useReducedMotion()
  if (reduce) return <div className={className}>{children}</div>
  return (
    <motion.div
      className={className}
      variants={{
        hidden: { opacity: 0, y: 24 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: DUR.reveal, ease: EASE },
        },
      }}
    >
      {children}
    </motion.div>
  )
}

/**
 * Soft 250ms crossfade between routed pages (transform/opacity only).
 */
export function PageTransition({
  children,
  routeKey,
}: {
  children: React.ReactNode
  routeKey: string
}) {
  const reduce = useReducedMotion()
  if (reduce) return <>{children}</>
  return (
    <motion.div
      key={routeKey}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: DUR.page, ease: EASE }}
    >
      {children}
    </motion.div>
  )
}

/**
 * Animated inline validation message that slides in calmly.
 */
export function FieldError({ id, message }: { id: string; message?: string | false }) {
  const reduce = useReducedMotion()
  return (
    <AnimatePresence initial={false}>
      {message ? (
        <motion.p
          key={message}
          id={id}
          role="alert"
          initial={reduce ? false : { opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduce ? undefined : { opacity: 0, y: -4 }}
          transition={{ duration: 0.25, ease: EASE }}
          className="mt-1.5 t-small text-danger"
        >
          {message}
        </motion.p>
      ) : null}
    </AnimatePresence>
  )
}

/**
 * Animated counter driven by an admin-entered value. Counts up over 1.6s on enter.
 * null -> bracketed placeholder. Static under prefers-reduced-motion.
 */
export function Counter({ value, className = '' }: { value: number | null; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.4 })
  const reduce = useReducedMotion()
  const [shown, setShown] = useState(reduce || value === null ? (value ?? 0) : 0)

  useEffect(() => {
    if (!inView || value === null || reduce) {
      if (value !== null) setShown(value)
      return
    }
    const c = animate(0, value, {
      duration: DUR.counter,
      ease: EASE,
      onUpdate: (v) => setShown(Math.round(v)),
    })
    return () => c.stop()
  }, [inView, value, reduce])

  if (value === null) {
    return (
      <span ref={ref} className={className}>
        <span className="tabular-nums">[add real number]</span>
      </span>
    )
  }
  return (
    <span ref={ref} className={`tabular-nums ${className}`} aria-label={value.toLocaleString()}>
      {shown.toLocaleString()}
    </span>
  )
}
