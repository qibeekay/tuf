import React from 'react'
import { ArrowRight, Download, FileText, ShieldCheck } from 'lucide-react'

import { SiteHeader } from '../shared/tuf/SiteHeader'
import { SiteFooter } from '../shared/tuf/SiteFooter'
import { MediaFrame } from '../shared/tuf/MediaFrame'
import { TeamAvatar } from '../shared/tuf/TeamAvatar'
import { Button } from '../shared/tuf/Button'
import { Reveal, StaggerGroup, StaggerItem } from '../shared/tuf/motion'
import { usePageMeta } from '../shared/tuf/usePageMeta'
import { CONTACT, type Navigate } from '../shared/tuf/site'

type Props = Partial<typeof args> & { onNavigate?: Navigate }

export default function About(props: Props) {
  const { showBoard, onNavigate } = { ...args, ...props }

  usePageMeta(
    'About — Tosin Umoren Foundation',
    'Learn about the Tosin Umoren Foundation, our family-first approach, our team and trustees, and our CAC registration and accountability documents.'
  )

  return (
    <div className="min-h-full bg-white text-ink">
      <SiteHeader current="about" onNavigate={onNavigate} />
      <main id="main">
        <section className="mx-auto grid max-w-7xl gap-10 px-5 pb-16 pt-12 sm:px-8 lg:grid-cols-[1.1fr_1fr] lg:items-end lg:pt-20">
          <Reveal>
            <p className="t-small font-semibold text-brand">About Tosin Umoren Foundation</p>
            <h1 className="mt-3 t-h1 text-navy">A Nigerian foundation making room for every kind of mind</h1>
            <p className="mt-6 measure t-lead text-muted">
              We support children with special needs, empower the parents and carers who raise them, bring basic care to communities, and stand up for the dignity of older citizens.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="overflow-hidden rounded-xl border border-line/70">
            <MediaFrame
              id="about-team-outreach"
              ratio="3 / 2"
              priority
              sizes="(max-width: 1024px) 100vw, 560px"
            />
          </Reveal>
        </section>

        {/* Mission & approach — editorial, not tiles */}
        <section className="border-t border-line">
          <div className="mx-auto grid max-w-7xl gap-10 px-5 py-[var(--tuf-section)] sm:px-8 lg:grid-cols-[1fr_1.6fr]">
            <Reveal>
              <h2 className="t-h2 text-navy">Why we exist</h2>
            </Reveal>
            <Reveal delay={0.08} className="measure space-y-5 t-body text-ink">
              <p>
                Too many children with autism, ADHD, dyslexia and other developmental differences in Nigeria go unseen. Families are left without answers, and stigma keeps children out of classrooms and community life.
              </p>
              <p className="text-muted">
                [Founding story — TUF to provide: who started the foundation, when, and why. Two or three short paragraphs in the founder’s own words.]
              </p>
              <div className="grid gap-6 border-t border-line pt-6 sm:grid-cols-3">
                {APPROACH.map((a) => (
                  <div key={a.title}>
                    <h3 className="t-h4 text-navy">{a.title}</h3>
                    <p className="mt-1.5 t-small text-muted">{a.body}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* Meet the team — neutral initials avatars (no stock/generated faces) */}
        <section id="team" aria-labelledby="team-h" className="border-t border-line bg-sand-50">
          <div className="mx-auto max-w-7xl px-5 py-[var(--tuf-section)] sm:px-8">
            <Reveal>
              <h2 id="team-h" className="t-h2 text-navy">Meet the team</h2>
              <p className="mt-2 measure t-body text-muted">
                The people who plan every outreach and answer every message. Real staff names and portraits will be added here by TUF.
              </p>
            </Reveal>
            <StaggerGroup className="mt-10 grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-3 lg:grid-cols-4">
              {TEAM.map((t, i) => (
                <StaggerItem key={t.role} className="flex flex-col">
                  <TeamAvatar initials={t.initials} role={t.role} tone={i % 2 ? 'blue' : 'sand'} />
                  <h3 className="mt-4 t-h4 text-navy">[Full name]</h3>
                  <p className="t-small text-muted">{t.role}</p>
                </StaggerItem>
              ))}
            </StaggerGroup>

            {showBoard && (
              <Reveal className="mt-16 border-t border-line pt-10">
                <h3 className="t-h3 text-navy">Board of trustees</h3>
                <ul className="mt-6 grid gap-x-8 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
                  {['Chair', 'Trustee', 'Trustee', 'Trustee', 'Treasurer', 'Secretary'].map((r, i) => (
                    <li key={i} className="flex items-baseline justify-between gap-4 border-b border-line pb-3">
                      <span className="t-body font-medium text-navy">[Trustee name]</span>
                      <span className="t-small text-muted">{r}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            )}
          </div>
        </section>

        {/* Accountability */}
        <section id="accountability" aria-labelledby="acc-h" className="mx-auto max-w-7xl px-5 py-[var(--tuf-section)] sm:px-8">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
            <Reveal>
              <h2 id="acc-h" className="t-h2 text-navy">Accountability you can check</h2>
              <p className="mt-3 measure t-body text-muted">
                Donors, partners and journalists can verify who we are and how we spend.
              </p>
              <p className="mt-6 flex items-start gap-3 rounded-md border border-line bg-sand-50 p-4 t-small">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-brand" aria-hidden />
                <span>
                  <span className="block font-semibold text-navy">Registered with the Corporate Affairs Commission</span>
                  <span className="text-muted">Reg. no. {CONTACT.regNo}</span>
                </span>
              </p>
            </Reveal>
            <Reveal delay={0.08}>
              <ul className="divide-y divide-line border-y border-line">
                {DOCS.map((d) => (
                  <li key={d.title}>
                    <a
                      href="#accountability"
                      className="group flex min-h-16 items-center gap-4 py-4 transition-colors duration-200 hover:bg-sand-50 sm:px-3"
                    >
                      <FileText className="h-5 w-5 shrink-0 text-navy-500" aria-hidden />
                      <span className="min-w-0 flex-1">
                        <span className="block t-body font-semibold text-navy group-hover:text-brand">{d.title}</span>
                        <span className="t-caption text-muted">{d.meta}</span>
                      </span>
                      <Download className="h-5 w-5 shrink-0 text-brand" aria-hidden />
                    </a>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>

        <section className="border-t border-line bg-sand-50">
          <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-16 sm:px-8 md:flex-row md:items-center md:justify-between">
            <h2 className="max-w-xl t-h2 text-navy">Want to see the work for yourself?</h2>
            <div className="flex flex-wrap gap-3">
              <Button size="lg" onClick={() => onNavigate?.('events')}>
                Visit an outreach <ArrowRight className="tuf-arrow h-4 w-4" aria-hidden />
              </Button>
              <Button variant="secondary" size="lg" onClick={() => onNavigate?.('contact', { topic: 'partner' })}>
                Talk to us about partnering
              </Button>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter onNavigate={onNavigate} />
    </div>
  )
}

export const args = {
  showBoard: true,
}

export const argTypes = {
  showBoard: { control: 'boolean' },
}

const APPROACH = [
  { title: 'Family first', body: 'We support the whole family, not just the child.' },
  { title: 'Local and present', body: 'Our outreaches go to communities, not the other way round.' },
  { title: 'Dignity always', body: 'We share stories only with consent, and never at a person’s expense.' },
]

const TEAM = [
  { initials: 'ED', role: 'Founder & Executive Director' },
  { initials: 'OM', role: 'Operations Manager' },
  { initials: 'PL', role: 'Programmes Lead, Special Needs' },
  { initials: 'OC', role: 'Community Outreach Coordinator' },
]

const DOCS = [
  { title: 'Annual report [year]', meta: 'PDF · [size] · Programmes, finances and outcomes' },
  { title: 'Certificate of registration', meta: 'PDF · [size] · CAC registration' },
  { title: 'Safeguarding and consent policy', meta: 'PDF · [size] · How we protect children and families' },
]
