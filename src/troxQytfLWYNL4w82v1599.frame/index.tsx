import React, { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowLeft, Building2, Check, Copy, Download, Heart, Lock, ShieldCheck } from 'lucide-react'

import { SiteHeader } from '../shared/tuf/SiteHeader'
import { SiteFooter } from '../shared/tuf/SiteFooter'
import { MediaFrame } from '../shared/tuf/MediaFrame'
import { Button } from '../shared/tuf/Button'
import { EASE, FieldError, Reveal } from '../shared/tuf/motion'
import { usePageMeta } from '../shared/tuf/usePageMeta'
import { CONTACT, DONATION_TIERS, formatNaira, type Navigate } from '../shared/tuf/site'

type Props = Partial<typeof args> & { onNavigate?: Navigate }

const BANK_DETAILS = {
  bankName: '[Bank name]',
  accountName: 'Tosin Umoren Foundation',
  accountNumber: '[Account number]',
}

export default function Donate(props: Props) {
  const { step: initialStep, frequency: initialFreq, onNavigate } = { ...args, ...props }
  const reduce = useReducedMotion()
  const [step, setStep] = useState(initialStep)
  const [freq, setFreq] = useState(initialFreq)
  const [amount, setAmount] = useState<number>(DONATION_TIERS[1].amount)
  const [custom, setCustom] = useState('')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [errors, setErrors] = useState<{ name?: string; email?: string; amount?: string }>({})
  const [copied, setCopied] = useState(false)

  usePageMeta(
    'Donate — Tosin Umoren Foundation',
    'Support children with special needs, parents and caregivers, community outreach and older citizens in Nigeria. Give online or via bank transfer.'
  )

  const tier = DONATION_TIERS.find((t) => t.amount === amount)
  const total = custom ? Number(custom.replace(/\D/g, '')) : amount

  const toDetails = () => {
    if (!total || total < 500) return setErrors({ amount: 'Please enter at least ₦500.' })
    setErrors({})
    setStep('details')
  }

  const pay = (e: React.FormEvent) => {
    e.preventDefault()
    const next: typeof errors = {}
    if (!name.trim()) next.name = 'Please enter your name, so we can thank you.'
    if (!/^\S+@\S+\.\S+$/.test(email)) next.email = 'Enter an email like name@example.com, for your receipt.'
    setErrors(next)
    if (!Object.keys(next).length) setStep('thanks')
  }

  const copyBankDetails = async () => {
    const text = `Bank: ${BANK_DETAILS.bankName}\nAccount name: ${BANK_DETAILS.accountName}\nAccount number: ${BANK_DETAILS.accountNumber}`
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      // Fallback for non-secure contexts
      const ta = document.createElement('textarea')
      ta.value = text
      ta.style.position = 'fixed'
      ta.style.opacity = '0'
      document.body.appendChild(ta)
      ta.select()
      document.execCommand('copy')
      document.body.removeChild(ta)
    }
    setCopied(true)
    window.setTimeout(() => setCopied(false), 2600)
  }

  const fade = reduce
    ? {}
    : {
        initial: { opacity: 0, y: 10 },
        animate: { opacity: 1, y: 0 },
        exit: { opacity: 0, y: -8 },
        transition: { duration: 0.3, ease: EASE },
      }

  return (
    <div className="min-h-full bg-sand-50 text-ink">
      <SiteHeader current="donate" onNavigate={onNavigate} />
      <main id="main" className="mx-auto grid max-w-7xl gap-10 px-5 py-12 sm:px-8 lg:grid-cols-[1fr_1.1fr] lg:gap-16 lg:py-18">
        <Reveal className="lg:pt-4">
          <p className="t-small font-semibold text-brand">Support TUF</p>
          <h1 className="mt-2 t-h1 text-navy">Your gift goes straight to a child, a family or an elder</h1>
          <p className="mt-5 measure t-lead text-muted">
            Choose an amount to see what it funds. You’ll receive a receipt by email, and a yearly summary of where donations went.
          </p>
          <div className="mt-8 hidden overflow-hidden rounded-xl border border-line/70 lg:block">
            <MediaFrame id="story-parents" ratio="4 / 3" priority sizes="520px" />
          </div>
          <ul className="mt-8 space-y-3 t-small text-muted">
            <li className="flex gap-2.5">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-success" aria-hidden />
              <span>Registered non-profit · Reg. no. {CONTACT.regNo}</span>
            </li>
            <li className="flex gap-2.5">
              <Download className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden />
              <button onClick={() => onNavigate?.('about')} className="tuf-link font-semibold text-brand">
                See how we spent last year’s donations (annual report)
              </button>
            </li>
          </ul>
        </Reveal>

        <section
          aria-label="Donation form"
          className="rounded-xl border border-line bg-white p-6 shadow-1 sm:p-8"
        >
          <AnimatePresence mode="wait">
            {step === 'choose' && (
              <motion.div key="choose" {...fade}>
                <div role="radiogroup" aria-label="How often" className="grid grid-cols-2 rounded-full bg-sand-100 p-1">
                  {(['one-time', 'monthly'] as const).map((f) => {
                    const active = freq === f
                    return (
                      <button
                        key={f}
                        role="radio"
                        aria-checked={active}
                        onClick={() => setFreq(f)}
                        className={`relative min-h-11 rounded-full t-small font-semibold transition-colors duration-200 ${
                          active ? 'text-white' : 'text-navy hover:text-brand'
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId={reduce ? undefined : 'donate-freq-pill'}
                            transition={{ duration: 0.35, ease: EASE }}
                            className="absolute inset-0 rounded-full bg-navy"
                            aria-hidden
                          />
                        )}
                        <span className="relative z-10">{f === 'one-time' ? 'Give once' : 'Give monthly'}</span>
                      </button>
                    )
                  })}
                </div>

                <h2 className="mt-8 t-h4 text-navy">Choose an amount</h2>
                <div role="radiogroup" aria-label="Amount" className="mt-3 grid grid-cols-2 gap-3">
                  {DONATION_TIERS.map((t) => {
                    const on = !custom && amount === t.amount
                    return (
                      <button
                        key={t.amount}
                        role="radio"
                        aria-checked={on}
                        onClick={() => {
                          setAmount(t.amount)
                          setCustom('')
                          if (errors.amount) setErrors({})
                        }}
                        className={`relative min-h-16 rounded-md border px-4 text-left font-display text-xl font-bold transition-colors duration-200 ${
                          on
                            ? 'border-brand bg-brand-50/70 text-brand'
                            : 'border-line bg-white text-navy hover:border-line-strong hover:bg-sand-50'
                        }`}
                      >
                        {on && (
                          <motion.span
                            layoutId={reduce ? undefined : 'donate-tier-ring'}
                            transition={{ duration: 0.3, ease: EASE }}
                            className="pointer-events-none absolute inset-0 rounded-md ring-2 ring-inset ring-brand"
                            aria-hidden
                          />
                        )}
                        <span className="relative z-10">
                          {formatNaira(t.amount)}
                          {freq === 'monthly' && <span className="ml-1 font-sans text-sm font-medium text-muted">/mo</span>}
                        </span>
                      </button>
                    )
                  })}
                </div>

                <label htmlFor="custom" className="mt-5 block t-small font-semibold text-navy">
                  Or enter your own amount (₦)
                </label>
                <input
                  id="custom"
                  inputMode="numeric"
                  value={custom}
                  onChange={(e) => {
                    setCustom(e.target.value)
                    if (errors.amount) setErrors({})
                  }}
                  placeholder="e.g. 25,000"
                  aria-invalid={!!errors.amount}
                  aria-describedby={errors.amount ? 'amt-err' : undefined}
                  className={`tuf-input mt-1.5 min-h-12 w-full rounded-md border px-4 text-base ${
                    errors.amount ? 'border-danger' : 'border-line-strong'
                  }`}
                />
                <FieldError id="amt-err" message={errors.amount} />

                <div className="mt-6 rounded-md border border-line bg-sand-50 p-5" aria-live="polite">
                  <p className="t-caption font-semibold text-brand">
                    What {total ? formatNaira(total) : 'your gift'}
                    {freq === 'monthly' ? ' a month' : ''} can fund
                  </p>
                  <p className="mt-1.5 t-h4 text-navy">
                    {!custom && tier ? tier.funds : 'Where it’s needed most, across all five programmes'}
                  </p>
                  <p className="mt-2 t-caption text-subtle">Illustrative example, to be confirmed by TUF.</p>
                </div>

                <Button size="lg" className="mt-6 w-full" onClick={toDetails}>
                  Continue with {total ? formatNaira(total) : 'gift'}
                  {freq === 'monthly' ? ' monthly' : ''}
                </Button>
              </motion.div>
            )}

            {step === 'details' && (
              <motion.form key="details" onSubmit={pay} noValidate {...fade}>
                <button
                  type="button"
                  onClick={() => setStep('choose')}
                  className="tuf-link min-h-11 t-small font-semibold text-brand"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden /> Change amount
                </button>
                <p className="mt-3 t-h3 text-navy">
                  {formatNaira(total)}
                  {freq === 'monthly' ? ' every month' : ', one time'}
                </p>
                <div className="mt-6 space-y-5">
                  <Field
                    id="d-name"
                    label="Full name"
                    value={name}
                    onChange={setName}
                    error={errors.name}
                    autoComplete="name"
                  />
                  <Field
                    id="d-email"
                    label="Email for your receipt"
                    type="email"
                    value={email}
                    onChange={setEmail}
                    error={errors.email}
                    autoComplete="email"
                  />
                  <label className="flex min-h-11 cursor-pointer items-center gap-3 t-small text-ink">
                    <input type="checkbox" className="h-5 w-5 accent-[var(--tuf-blue-500)]" />
                    Keep my name off public donor lists
                  </label>
                </div>
                <Button size="lg" type="submit" className="mt-6 w-full">
                  <Lock className="h-4 w-4" aria-hidden /> Pay securely
                </Button>
                <div className="mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 t-caption text-muted">
                  <span className="flex items-center gap-1">
                    <Lock className="h-3.5 w-3.5" aria-hidden /> 256-bit encrypted
                  </span>
                  <span>Card · Bank transfer · USSD</span>
                  <span>Processed by [payment provider]</span>
                </div>
              </motion.form>
            )}

            {step === 'thanks' && (
              <motion.div key="thanks" {...fade} role="status" className="py-6 text-center">
                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-success-bg text-success">
                  <Check className="h-7 w-7" aria-hidden />
                </span>
                <h2 className="mt-5 t-h2 text-navy">Thank you{name ? `, ${name.split(' ')[0]}` : ''}.</h2>
                <p className="mx-auto mt-3 max-w-sm t-body text-muted">
                  Your {freq === 'monthly' ? 'monthly ' : ''}gift of {formatNaira(total || amount)} is confirmed. A receipt is on its way to {email || 'your inbox'}.
                </p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
                  <Button onClick={() => onNavigate?.('stories')}>See the impact</Button>
                  <Button variant="secondary" onClick={() => onNavigate?.('events')}>
                    Come to an outreach
                  </Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </section>

        {/* Other ways to give — Bank transfer with copy button + Institutional giving */}
        <section aria-labelledby="other-h" className="border-t border-line pt-12 lg:col-span-2">
          <h2 id="other-h" className="t-h3 text-navy">Other ways to give</h2>
          <div className="mt-6 grid gap-8 md:grid-cols-2">
            <div className="rounded-lg border border-line bg-white p-6">
              <div className="flex items-start justify-between gap-4">
                <div className="flex gap-3">
                  <Heart className="mt-1 h-5 w-5 shrink-0 text-brand" aria-hidden />
                  <div>
                    <h3 className="t-h4 text-navy">Direct bank transfer</h3>
                    <p className="mt-1 t-caption text-muted">Transfer directly from any Nigerian bank app.</p>
                  </div>
                </div>
                <Button type="button" variant="secondary" size="sm" onClick={copyBankDetails}>
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-success" aria-hidden /> Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden /> Copy details
                    </>
                  )}
                </Button>
              </div>
              <dl className="mt-5 grid grid-cols-1 gap-3 border-t border-line pt-4 t-small sm:grid-cols-3">
                <div>
                  <dt className="t-caption text-subtle">Bank</dt>
                  <dd className="mt-0.5 font-semibold text-navy">{BANK_DETAILS.bankName}</dd>
                </div>
                <div>
                  <dt className="t-caption text-subtle">Account name</dt>
                  <dd className="mt-0.5 font-semibold text-navy">{BANK_DETAILS.accountName}</dd>
                </div>
                <div>
                  <dt className="t-caption text-subtle">Account number</dt>
                  <dd className="mt-0.5 font-semibold tabular-nums text-navy">{BANK_DETAILS.accountNumber}</dd>
                </div>
              </dl>
              <span className="sr-only" aria-live="polite">
                {copied ? 'Bank transfer details copied to clipboard.' : ''}
              </span>
            </div>

            <div className="rounded-lg border border-line bg-white p-6">
              <div className="flex gap-3">
                <Building2 className="mt-1 h-5 w-5 shrink-0 text-brand" aria-hidden />
                <div>
                  <h3 className="t-h4 text-navy">Companies and grant makers</h3>
                  <p className="mt-2 t-small text-muted">
                    Sponsor an outreach or fund a programme, with clear financial and outcome reporting to match.
                  </p>
                  <button
                    onClick={() => onNavigate?.('contact', { topic: 'partner' })}
                    className="tuf-link mt-4 t-small font-semibold text-brand"
                  >
                    Start a conversation
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter onNavigate={onNavigate} />
    </div>
  )
}

export const args = {
  step: 'choose',
  frequency: 'one-time',
}

export const argTypes = {
  step: { control: 'radio', options: ['choose', 'details', 'thanks'] },
  frequency: { control: 'radio', options: ['one-time', 'monthly'] },
}

function Field({
  id,
  label,
  value,
  onChange,
  error,
  type = 'text',
  autoComplete,
}: {
  id: string
  label: string
  value: string
  onChange: (v: string) => void
  error?: string
  type?: string
  autoComplete?: string
}) {
  return (
    <div>
      <label htmlFor={id} className="block t-small font-semibold text-navy">
        {label}
      </label>
      <input
        id={id}
        type={type}
        autoComplete={autoComplete}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-err` : undefined}
        className={`tuf-input mt-1.5 min-h-12 w-full rounded-md border px-4 text-base ${
          error ? 'border-danger' : 'border-line-strong'
        }`}
      />
      <FieldError id={`${id}-err`} message={error} />
    </div>
  )
}
