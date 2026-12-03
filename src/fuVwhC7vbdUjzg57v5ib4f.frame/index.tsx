import React, { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Check, Clock, Mail, MapPin, Phone } from 'lucide-react'

import { SiteHeader } from '../shared/tuf/SiteHeader'
import { SiteFooter } from '../shared/tuf/SiteFooter'
import { Button } from '../shared/tuf/Button'
import { EASE, FieldError, Reveal } from '../shared/tuf/motion'
import { usePageMeta } from '../shared/tuf/usePageMeta'
import { CONTACT, type Navigate } from '../shared/tuf/site'

type Props = Partial<typeof args> & { onNavigate?: Navigate }

export default function Contact(props: Props) {
  const { topic: initialTopic, submitted, onNavigate } = { ...args, ...props }
  const reduce = useReducedMotion()
  const [topic, setTopic] = useState(initialTopic)
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' })
  const [touched, setTouched] = useState<Record<string, boolean>>({})
  const [done, setDone] = useState(submitted)

  usePageMeta(
    'Contact — Tosin Umoren Foundation',
    'Talk to the Tosin Umoren Foundation team to request support for your child, volunteer, partner, or sponsor an outreach in Lagos, Oyo, Osun or Ekiti States.'
  )

  const errors = validate(form)
  const show = (k: keyof typeof errors) => touched[k] && errors[k]
  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [k]: e.target.value })
  const blur = (k: string) => () => setTouched({ ...touched, [k]: true })

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    setTouched({ name: true, email: true, message: true })
    if (!Object.values(errors).some(Boolean)) setDone(true)
  }

  return (
    <div className="min-h-full bg-white text-ink">
      <SiteHeader current="contact" onNavigate={onNavigate} />
      <main id="main" className="mx-auto grid max-w-7xl gap-12 px-5 py-12 sm:px-8 lg:grid-cols-[1fr_1.3fr] lg:gap-20 lg:py-20">
        <Reveal>
          <p className="t-small font-semibold text-brand">Contact us</p>
          <h1 className="mt-2 t-h1 text-navy">Talk to the TUF team</h1>
          <p className="mt-5 measure t-lead text-muted">
            Whether you want to help or need help, tell us what you’d like to do and the right person will reply.
          </p>
          <p className="mt-8 flex items-start gap-3 rounded-md border border-line bg-sand-50 p-4 t-small text-navy">
            <Clock className="mt-0.5 h-5 w-5 shrink-0 text-brand" aria-hidden />
            <span>
              <span className="font-semibold">We reply within 2 working days.</span> Parents asking for support are answered first.
            </span>
          </p>
          <address className="mt-10 space-y-4 not-italic t-body">
            <p className="flex gap-3">
              <Mail className="mt-1 h-5 w-5 shrink-0 text-brand" aria-hidden />
              <a href={`mailto:${CONTACT.email}`} className="tuf-link font-semibold text-navy hover:text-brand">
                {CONTACT.email}
              </a>
            </p>
            <p className="flex gap-3">
              <Phone className="mt-1 h-5 w-5 shrink-0 text-brand" aria-hidden />
              <span>{CONTACT.phone}</span>
            </p>
            <p className="flex gap-3">
              <MapPin className="mt-1 h-5 w-5 shrink-0 text-brand" aria-hidden />
              <span>{CONTACT.address}</span>
            </p>
          </address>
        </Reveal>

        <section aria-label="Contact form">
          <AnimatePresence mode="wait">
            {done ? (
              <motion.div
                key="done"
                role="status"
                initial={reduce ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0 }}
                transition={{ duration: 0.35, ease: EASE }}
                className="rounded-xl border border-line bg-sand-50 p-8 sm:p-10"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-success-bg text-success">
                  <Check className="h-6 w-6" aria-hidden />
                </span>
                <h2 className="mt-5 t-h2 text-navy">
                  Message sent. Thank you{form.name ? `, ${form.name.split(' ')[0]}` : ''}.
                </h2>
                <p className="mt-3 measure t-body text-muted">
                  A member of the team will reply to {form.email || 'your email'} within 2 working days. A copy of your message is in your inbox.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Button onClick={() => onNavigate?.('events')}>See upcoming outreaches</Button>
                  <Button
                    variant="secondary"
                    onClick={() => {
                      setDone(false)
                      setForm({ name: '', email: '', phone: '', message: '' })
                      setTouched({})
                    }}
                  >
                    Send another message
                  </Button>
                </div>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                onSubmit={submit}
                noValidate
                initial={reduce ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={reduce ? undefined : { opacity: 0 }}
                transition={{ duration: 0.25, ease: EASE }}
                className="space-y-6"
              >
                <fieldset>
                  <legend className="t-h4 text-navy">I’d like to…</legend>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {TOPICS.map((t) => {
                      const active = topic === t.value
                      return (
                        <label
                          key={t.value}
                          className={`relative inline-flex min-h-11 cursor-pointer items-center rounded-full px-4 t-small font-semibold transition-colors duration-200 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-brand ${
                            active ? 'text-white' : 'text-navy ring-1 ring-inset ring-line-strong hover:bg-sand-50'
                          }`}
                        >
                          {active && (
                            <motion.span
                              layoutId={reduce ? undefined : 'contact-topic-pill'}
                              transition={{ duration: 0.3, ease: EASE }}
                              className="absolute inset-0 rounded-full bg-navy"
                              aria-hidden
                            />
                          )}
                          <input
                            type="radio"
                            name="topic"
                            value={t.value}
                            checked={active}
                            onChange={() => setTopic(t.value)}
                            className="sr-only"
                          />
                          <span className="relative z-10 inline-flex items-center">
                            {active && <Check className="mr-1.5 h-4 w-4" aria-hidden />}
                            {t.label}
                          </span>
                        </label>
                      )
                    })}
                  </div>
                  <p className="mt-2.5 t-small text-muted">{TOPICS.find((t) => t.value === topic)?.hint}</p>
                </fieldset>

                <div className="grid gap-6 sm:grid-cols-2">
                  <Input
                    id="c-name"
                    label="Your name"
                    value={form.name}
                    onChange={set('name')}
                    onBlur={blur('name')}
                    error={show('name')}
                    autoComplete="name"
                  />
                  <Input
                    id="c-email"
                    label="Email"
                    type="email"
                    value={form.email}
                    onChange={set('email')}
                    onBlur={blur('email')}
                    error={show('email')}
                    autoComplete="email"
                  />
                </div>
                <Input
                  id="c-phone"
                  label="Phone (optional)"
                  type="tel"
                  value={form.phone}
                  onChange={set('phone')}
                  autoComplete="tel"
                  hint="Useful if you’d prefer a call back."
                />
                <div>
                  <label htmlFor="c-msg" className="block t-small font-semibold text-navy">
                    Message
                  </label>
                  <textarea
                    id="c-msg"
                    rows={6}
                    value={form.message}
                    onChange={set('message')}
                    onBlur={blur('message')}
                    aria-invalid={!!show('message')}
                    aria-describedby={show('message') ? 'c-msg-err' : undefined}
                    className={`tuf-input mt-1.5 w-full rounded-md border px-4 py-3 text-base ${
                      show('message') ? 'border-danger' : 'border-line-strong'
                    }`}
                  />
                  <FieldError id="c-msg-err" message={show('message')} />
                </div>
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                  <Button size="lg" type="submit">
                    Send message
                  </Button>
                  <p className="t-caption text-muted">We only use your details to reply. We never share them.</p>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </section>
      </main>
      <SiteFooter onNavigate={onNavigate} />
    </div>
  )
}

export const args = {
  topic: 'volunteer',
  submitted: false,
}

export const argTypes = {
  topic: { control: 'select', options: ['volunteer', 'partner', 'sponsor', 'question', 'support'] },
  submitted: { control: 'boolean' },
}

const TOPICS = [
  { value: 'volunteer', label: 'Volunteer', hint: 'Tell us which state you’re in and any skills you’d like to share.' },
  { value: 'partner', label: 'Partner with TUF', hint: 'Tell us about your organisation and what you have in mind.' },
  { value: 'sponsor', label: 'Sponsor an outreach', hint: 'Tell us which state or programme you’d like to support.' },
  { value: 'question', label: 'Ask a question', hint: 'Journalists: include your publication and deadline.' },
  { value: 'support', label: 'Request support', hint: 'Tell us about your child or family. Everything you share is kept private.' },
]

function validate(f: { name: string; email: string; message: string }) {
  return {
    name: f.name.trim() ? '' : 'Please tell us your name.',
    email: /^\S+@\S+\.\S+$/.test(f.email) ? '' : 'Enter an email like name@example.com.',
    message: f.message.trim().length >= 10 ? '' : 'Please write a short message (at least 10 characters).',
  }
}

function Input({
  id,
  label,
  error,
  hint,
  ...rest
}: React.InputHTMLAttributes<HTMLInputElement> & {
  id: string
  label: string
  error?: string | false
  hint?: string
}) {
  return (
    <div>
      <label htmlFor={id} className="block t-small font-semibold text-navy">
        {label}
      </label>
      <input
        id={id}
        {...rest}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-err` : hint ? `${id}-hint` : undefined}
        className={`tuf-input mt-1.5 min-h-12 w-full rounded-md border px-4 text-base ${
          error ? 'border-danger' : 'border-line-strong'
        }`}
      />
      {error ? (
        <FieldError id={`${id}-err`} message={error} />
      ) : hint ? (
        <p id={`${id}-hint`} className="mt-1.5 t-caption text-muted">
          {hint}
        </p>
      ) : null}
    </div>
  )
}
