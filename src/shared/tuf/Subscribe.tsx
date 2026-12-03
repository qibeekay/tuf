import React, { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Check } from 'lucide-react'

import { EASE, FieldError } from './motion'

export function Subscribe({ dark = false }: { dark?: boolean }) {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'error' | 'done'>('idle')
  const reduce = useReducedMotion()

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    setStatus(/^\S+@\S+\.\S+$/.test(email) ? 'done' : 'error')
  }

  return (
    <AnimatePresence mode="wait" initial={false}>
      {status === 'done' ? (
        <motion.p
          key="done"
          role="status"
          initial={reduce ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: EASE }}
          className={`flex items-center gap-2.5 t-body font-medium ${dark ? 'text-white' : 'text-success'}`}
        >
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-success-bg text-success">
            <Check className="h-4 w-4" aria-hidden />
          </span>
          You’re subscribed. Look out for our next update in your inbox.
        </motion.p>
      ) : (
        <motion.form
          key="form"
          onSubmit={submit}
          noValidate
          exit={reduce ? undefined : { opacity: 0 }}
          transition={{ duration: 0.2, ease: EASE }}
          className="w-full max-w-md"
        >
          <label htmlFor="sub-email" className={`mb-2 block t-small font-semibold ${dark ? 'text-white' : 'text-navy'}`}>
            Email address
          </label>
          <div className="flex flex-col gap-2.5 sm:flex-row">
            <input
              id="sub-email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value)
                if (status === 'error') setStatus('idle')
              }}
              aria-invalid={status === 'error'}
              aria-describedby={status === 'error' ? 'sub-err' : undefined}
              placeholder="you@example.com"
              className={`tuf-input min-h-12 min-w-0 flex-1 rounded-full border px-5 text-base ${
                dark
                  ? 'border-navy-700 bg-navy-900 text-white placeholder:text-navy-300'
                  : 'border-line-strong bg-white text-ink placeholder:text-subtle'
              } ${status === 'error' ? 'border-danger' : ''}`}
            />
            <button
              type="submit"
              className={`min-h-12 shrink-0 rounded-full px-6 font-semibold transition-[background-color,transform] duration-250 ease-tuf hover:-translate-y-[1.5px] active:translate-y-0 active:scale-[0.98] motion-reduce:transform-none ${
                dark ? 'bg-white text-navy hover:bg-sand-50' : 'bg-brand text-white hover:bg-brand-600'
              }`}
            >
              Subscribe
            </button>
          </div>
          <FieldError
            id="sub-err"
            message={status === 'error' ? 'Please enter an email address like name@example.com.' : false}
          />
        </motion.form>
      )}
    </AnimatePresence>
  )
}
