import React, { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import {
  ArrowRight,
  Download,
  FileCheck2,
  Handshake,
  Heart,
  LifeBuoy,
  MapPin,
  ShieldCheck,
  Users,
} from 'lucide-react'

import { SiteHeader } from '../shared/tuf/SiteHeader'
import { SiteFooter } from '../shared/tuf/SiteFooter'
import { HeroVideo } from '../shared/tuf/HeroVideo'
import { MediaFrame } from '../shared/tuf/MediaFrame'
import { Button } from '../shared/tuf/Button'
import { Counter, DUR, EASE, Reveal, StaggerGroup, StaggerItem } from '../shared/tuf/motion'
import { EventCard, StoryCard } from '../shared/tuf/Cards'
import { CardSkeletons, EmptyState, ErrorState, type LoadState } from '../shared/tuf/ContentStates'
import { PROGRAMME_MEDIA } from '../shared/tuf/media'
import { usePageMeta } from '../shared/tuf/usePageMeta'
import {
  CONTACT,
  DONATION_TIERS,
  EVENTS,
  formatNaira,
  IMPACT_STATS,
  PROGRAMMES,
  STORIES,
  type Navigate,
} from '../shared/tuf/site'
import { WhereWeWork } from './components/WhereWeWork'

type Props = Partial<typeof args> & {
  onNavigate?: Navigate
  onOpenStory?: (slug: string) => void
  onOpenEvent?: (slug: string) => void
}

export default function Home(props: Props) {
  const { storiesState, eventsState, onNavigate, onOpenStory, onOpenEvent } = { ...args, ...props }
  const reduce = useReducedMotion()
  const [retry, setRetry] = useState<{ stories?: LoadState; events?: LoadState }>({})
  const sState = (retry.stories ?? storiesState) as LoadState
  const eState = (retry.events ?? eventsState) as LoadState

  usePageMeta(
    'Tosin Umoren Foundation — Supporting children with special needs and families in Nigeria',
    'Supporting children with autism, ADHD, dyslexia and other learning differences, their parents and caregivers, community outreach and older citizens in Lagos, Oyo, Osun and Ekiti States.'
  )

  const heroLine = (i: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 24 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: DUR.hero, ease: EASE, delay: 0.06 + i * DUR.stagger },
        }

  return (
    <div className="min-h-full bg-white text-ink">
      <SiteHeader current="home" onNavigate={onNavigate} />
      <main id="main" className="overflow-x-clip">
        {/* ---------- Hero (white) ---------- */}
        <section className="mx-auto max-w-7xl px-5 pb-14 pt-10 sm:px-8 lg:pb-24 lg:pt-16">
          <div className="grid gap-10 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:gap-14">
            <div>
              <h1 className="t-display text-navy">
                <motion.span className="block" {...heroLine(0)}>Every child</motion.span>
                <motion.span className="block" {...heroLine(1)}>can thrive with</motion.span>
                <motion.span className="block text-brand" {...heroLine(2)}>the right support.</motion.span>
              </h1>
              <motion.p className="mt-6 measure t-lead text-muted" {...heroLine(3)}>
                Tosin Umoren Foundation supports children with autism, ADHD, dyslexia and other learning differences, equips their parents and carers, and brings care to communities and older citizens in Lagos, Oyo, Osun and Ekiti States.
              </motion.p>
              <motion.div className="mt-8 flex flex-wrap gap-3" {...heroLine(4)}>
                <Button size="lg" onClick={() => onNavigate?.('donate')}>
                  <Heart className="h-4 w-4" aria-hidden /> Donate
                </Button>
                <Button size="lg" variant="secondary" onClick={() => onNavigate?.('contact', { topic: 'support' })}>
                  Get support for your child
                </Button>
              </motion.div>
            </div>
            <HeroVideo />
          </div>
        </section>

        {/* ---------- Slim trust strip (warm sand) ---------- */}
        <section aria-label="Why you can trust us" className="border-y border-line bg-sand-50">
          <ul className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-line px-5 sm:grid-cols-2 sm:divide-y-0 sm:px-8 lg:grid-cols-4 lg:divide-x">
            <li className="flex items-start gap-3 py-5 lg:pr-6">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-brand" aria-hidden />
              <p className="t-small">
                <span className="block font-semibold text-navy">Registered non-profit</span>
                <span className="text-muted">Reg. no. {CONTACT.regNo}</span>
              </p>
            </li>
            <li className="flex items-start gap-3 py-5 lg:px-6">
              <FileCheck2 className="mt-0.5 h-5 w-5 shrink-0 text-brand" aria-hidden />
              <p className="t-small">
                <span className="block font-semibold text-navy">Annual report [year]</span>
                <button
                  onClick={() => onNavigate?.('about')}
                  className="tuf-link font-medium text-brand"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden /> View report &amp; filings
                </button>
              </p>
            </li>
            <li className="flex items-start gap-3 py-5 lg:px-6">
              <Users className="mt-0.5 h-5 w-5 shrink-0 text-brand" aria-hidden />
              <p className="t-small">
                <span className="block font-semibold text-navy">The people behind TUF</span>
                <button onClick={() => onNavigate?.('about')} className="tuf-link font-medium text-brand">
                  Meet the team and board
                </button>
              </p>
            </li>
            <li className="flex items-start gap-3 py-5 lg:pl-6">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand" aria-hidden />
              <p className="t-small">
                <span className="block font-semibold text-navy">On the ground</span>
                <span className="text-muted">Lagos, Oyo, Osun and Ekiti</span>
              </p>
            </li>
          </ul>
        </section>

        {/* ---------- Programmes: image-led editorial list (white) ---------- */}
        <section aria-labelledby="prog-h" className="mx-auto max-w-7xl px-5 py-[var(--tuf-section)] sm:px-8">
          <Reveal className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="t-small font-semibold text-brand">What we do</p>
              <h2 id="prog-h" className="mt-2 max-w-2xl t-h2 text-navy">
                Five programmes, one family-centred approach
              </h2>
            </div>
            <button
              onClick={() => onNavigate?.('programmes')}
              className="tuf-link min-h-11 self-start t-small font-semibold text-brand md:self-auto"
            >
              Explore all programmes <ArrowRight className="h-4 w-4" aria-hidden />
            </button>
          </Reveal>

          <div className="mt-12 divide-y divide-line border-t border-line">
            {PROGRAMMES.map((p, i) => (
              <Reveal key={p.id}>
                <article className="group grid gap-6 py-10 md:grid-cols-[1.05fr_1fr] md:items-center lg:gap-14 lg:py-12">
                  <div className={i % 2 === 1 ? 'md:order-2' : ''}>
                    <div className="overflow-hidden rounded-lg border border-line/70">
                      <MediaFrame
                        id={PROGRAMME_MEDIA[p.id]}
                        ratio="16 / 10"
                        hoverZoom
                        sizes="(max-width: 768px) 100vw, 560px"
                      />
                    </div>
                  </div>
                  <div>
                    <p className="t-caption font-semibold text-brand">
                      0{i + 1} · {p.name}
                    </p>
                    <h3 className="mt-2 t-h3 text-navy">{p.headline}</h3>
                    <p className="mt-3 measure t-body text-muted">{p.body}</p>
                    <ul className="mt-5 space-y-2 border-t border-line pt-4">
                      {p.does.map((d) => (
                        <li key={d} className="flex gap-3 t-small text-ink">
                          <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                    <button
                      onClick={() => onNavigate?.('programmes')}
                      className="tuf-link mt-5 min-h-11 t-small font-semibold text-brand"
                    >
                      More about {p.short.toLowerCase()} <ArrowRight className="h-4 w-4" aria-hidden />
                    </button>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ---------- Impact numbers: single calm navy band ---------- */}
        <section aria-labelledby="impact-h" className="bg-navy text-white">
          <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
            <Reveal className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <p className="t-small font-semibold text-brand-300">Our reach</p>
                <h2 id="impact-h" className="mt-2 max-w-xl t-h2 text-white">
                  What your support has made possible so far
                </h2>
              </div>
              <button
                onClick={() => onNavigate?.('stories')}
                className="tuf-link self-start t-small font-semibold text-white lg:self-auto"
              >
                See the stories behind the numbers <ArrowRight className="h-4 w-4" aria-hidden />
              </button>
            </Reveal>

            <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
              {IMPACT_STATS.map((s) => (
                <div key={s.key} className="border-t border-navy-700 pt-5">
                  <dt className="t-small text-navy-300">{s.label}</dt>
                  <dd
                    className={`mt-2 font-display font-bold tracking-tight ${
                      s.value === null ? 'text-xl text-navy-300 sm:text-2xl' : 'text-5xl text-white sm:text-6xl'
                    }`}
                  >
                    <Counter value={s.value} />
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-10 t-caption text-navy-300">
              Figures last updated [date] by TUF staff. Methodology in the annual report.
            </p>
          </div>
        </section>

        {/* ---------- Stories: one featured + two smaller (white) ---------- */}
        <section aria-labelledby="stories-h" className="mx-auto max-w-7xl px-5 py-[var(--tuf-section)] sm:px-8">
          <Reveal className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="t-small font-semibold text-brand">From the communities</p>
              <h2 id="stories-h" className="mt-2 t-h2 text-navy">Impact stories</h2>
            </div>
            <button
              onClick={() => onNavigate?.('stories')}
              className="tuf-link min-h-11 t-small font-semibold text-brand"
            >
              All stories <ArrowRight className="h-4 w-4" aria-hidden />
            </button>
          </Reveal>

          <StaggerGroup className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-[1.45fr_1fr_1fr]">
            {sState === 'loading' && <CardSkeletons count={3} />}
            {sState === 'error' && (
              <ErrorState what="our latest stories" onRetry={() => setRetry((r) => ({ ...r, stories: 'populated' }))} />
            )}
            {sState === 'empty' && (
              <EmptyState
                title="New stories are on their way"
                body="Our team is writing up the latest outreach. Subscribe and we’ll send them to you first."
                action={<Button onClick={() => onNavigate?.('programmes')}>See what we do</Button>}
              />
            )}
            {sState === 'populated' &&
              STORIES.slice(0, 3).map((s, i) => (
                <StaggerItem key={s.slug} className={i === 0 ? 'md:col-span-2 lg:col-span-1' : ''}>
                  <StoryCard story={s} large={i === 0} onOpen={() => onOpenStory?.(s.slug)} />
                </StaggerItem>
              ))}
          </StaggerGroup>
        </section>

        {/* ---------- Where we work (warm sand) ---------- */}
        <WhereWeWork onNavigate={onNavigate} />

        {/* ---------- Upcoming events (white) ---------- */}
        <section aria-labelledby="events-h" className="border-t border-line bg-white">
          <div className="mx-auto max-w-7xl px-5 py-[var(--tuf-section)] sm:px-8">
            <Reveal className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2 id="events-h" className="t-h2 text-navy">Upcoming outreaches and events</h2>
                <p className="mt-2 measure t-body text-muted">
                  Come along, volunteer for a day, or sponsor the next one.
                </p>
              </div>
              <button
                onClick={() => onNavigate?.('events')}
                className="tuf-link min-h-11 t-small font-semibold text-brand"
              >
                All events <ArrowRight className="h-4 w-4" aria-hidden />
              </button>
            </Reveal>

            <StaggerGroup className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {eState === 'loading' && <CardSkeletons count={3} ratio="3 / 2" />}
              {eState === 'error' && (
                <ErrorState what="upcoming events" onRetry={() => setRetry((r) => ({ ...r, events: 'populated' }))} />
              )}
              {eState === 'empty' && (
                <EmptyState
                  title="Our next outreach is being planned"
                  body="Dates are confirmed with each community first. Sponsor the next outreach, or volunteer and we’ll tell you when it’s set."
                  action={<Button onClick={() => onNavigate?.('contact', { topic: 'sponsor' })}>Sponsor an outreach</Button>}
                  secondary={<Button variant="secondary" onClick={() => onNavigate?.('contact', { topic: 'volunteer' })}>Volunteer</Button>}
                />
              )}
              {eState === 'populated' &&
                EVENTS.filter((e) => e.upcoming).map((e) => (
                  <StaggerItem key={e.slug}>
                    <EventCard event={e} onOpen={() => onOpenEvent?.(e.slug)} />
                  </StaggerItem>
                ))}
            </StaggerGroup>
          </div>
        </section>

        {/* ---------- Donate & Get involved band (warm sand — keeping navy for impact + footer) ---------- */}
        <section aria-labelledby="give-h" className="border-t border-line bg-sand-50">
          <div className="mx-auto max-w-7xl px-5 py-[var(--tuf-section)] sm:px-8">
            <div className="grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:items-start lg:gap-16">
              <Reveal>
                <p className="t-small font-semibold text-brand">Support the work</p>
                <h2 id="give-h" className="mt-2 t-h1 text-navy">See what your gift does</h2>
                <p className="mt-4 measure t-lead text-muted">
                  Every naira goes to a named programme. Choose an amount to see what it funds, or get involved directly with our team.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Button size="lg" onClick={() => onNavigate?.('donate')}>
                    <Heart className="h-4 w-4" aria-hidden /> Donate now
                  </Button>
                  <Button size="lg" variant="secondary" onClick={() => onNavigate?.('contact', { topic: 'volunteer' })}>
                    Volunteer with us <ArrowRight className="tuf-arrow h-4 w-4" aria-hidden />
                  </Button>
                </div>
                <p className="mt-4 t-caption text-subtle">
                  Tiers shown are illustrative until confirmed by TUF.
                </p>
              </Reveal>

              <Reveal delay={0.08}>
                <ul className="divide-y divide-line border-y border-line">
                  {DONATION_TIERS.map((t) => (
                    <li key={t.amount}>
                      <button
                        onClick={() => onNavigate?.('donate')}
                        className="group flex w-full items-center gap-5 py-4.5 text-left transition-colors duration-200 hover:bg-sand-100/70 sm:px-3"
                      >
                        <span className="w-28 shrink-0 font-display text-xl font-bold text-navy sm:text-2xl">
                          {formatNaira(t.amount)}
                        </span>
                        <span className="min-w-0 flex-1 t-body text-muted group-hover:text-navy">
                          {t.funds}
                        </span>
                        <ArrowRight
                          className="h-5 w-5 shrink-0 text-brand transition-transform duration-300 ease-tuf group-hover:translate-x-1"
                          aria-hidden
                        />
                      </button>
                    </li>
                  ))}
                </ul>

                <div className="mt-10 grid gap-6 border-t border-line pt-8 sm:grid-cols-3">
                  {WAYS.map((w) => (
                    <button
                      key={w.title}
                      onClick={() => onNavigate?.(w.page, w.topic ? { topic: w.topic } : undefined)}
                      className="group flex flex-col items-start text-left"
                    >
                      <w.icon className="h-5 w-5 text-brand" aria-hidden />
                      <span className="mt-2.5 t-h4 text-navy group-hover:text-brand">{w.title}</span>
                      <span className="mt-1 t-small text-muted">{w.body}</span>
                    </button>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter onNavigate={onNavigate} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(SCHEMA) }} />
    </div>
  )
}

export const args = {
  storiesState: 'populated',
  eventsState: 'populated',
}

export const argTypes = {
  storiesState: { control: 'select', options: ['populated', 'loading', 'empty', 'error'] },
  eventsState: { control: 'select', options: ['populated', 'loading', 'empty', 'error'] },
}

const SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'NGO',
  name: 'Tosin Umoren Foundation',
  alternateName: 'TUF',
  url: 'https://www.tosinumorenfoundation.org/',
  logo: 'https://www.tosinumorenfoundation.org/assets/tuf-logo.png',
  email: CONTACT.email,
  telephone: CONTACT.phone,
  nonprofitStatus: 'Nonprofit',
  identifier: CONTACT.regNo,
  areaServed: ['Lagos State', 'Oyo State', 'Osun State', 'Ekiti State'].map((n) => ({
    '@type': 'AdministrativeArea',
    name: n,
  })),
  address: { '@type': 'PostalAddress', streetAddress: CONTACT.address, addressCountry: 'NG' },
}

const WAYS = [
  {
    icon: LifeBuoy,
    title: 'Get support',
    body: 'Parents and carers: tell us what your child needs.',
    page: 'contact' as const,
    topic: 'support' as const,
  },
  {
    icon: Users,
    title: 'Volunteer',
    body: 'Join an outreach or share a professional skill.',
    page: 'contact' as const,
    topic: 'volunteer' as const,
  },
  {
    icon: Handshake,
    title: 'Partner or fund',
    body: 'Sponsor a community outreach or programme.',
    page: 'contact' as const,
    topic: 'partner' as const,
  },
]
