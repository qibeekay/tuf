import React from 'react'
import { ArrowLeft, CalendarDays, Clock, ExternalLink, MapPin, Users } from 'lucide-react'

import { SiteHeader } from '../shared/tuf/SiteHeader'
import { SiteFooter } from '../shared/tuf/SiteFooter'
import { MediaFrame } from '../shared/tuf/MediaFrame'
import { Button } from '../shared/tuf/Button'
import { EVENT_MEDIA } from '../shared/tuf/media'
import { Reveal } from '../shared/tuf/motion'
import { usePageMeta } from '../shared/tuf/usePageMeta'
import { EVENTS, type Navigate } from '../shared/tuf/site'

type Props = Partial<typeof args> & { onNavigate?: Navigate }

export default function EventDetail(props: Props) {
  const { slug, onNavigate } = { ...args, ...props }
  const ev = EVENTS.find((e) => e.slug === slug) ?? EVENTS[0]
  const mediaId = EVENT_MEDIA[ev.slug] ?? 'outreach-oyo'

  usePageMeta(
    `${ev.title} (${ev.state} State) — Tosin Umoren Foundation`,
    ev.summary
  )

  return (
    <div className="min-h-full bg-white text-ink">
      <SiteHeader current="event" onNavigate={onNavigate} />
      <main id="main">
        <article className="mx-auto max-w-7xl px-5 pb-20 pt-8 sm:px-8 lg:pt-12">
          <button
            onClick={() => onNavigate?.('events')}
            className="tuf-link min-h-11 t-small font-semibold text-brand"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden /> All events
          </button>

          <div className="mt-6 grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-14">
            <Reveal>
              <p className="t-small font-semibold text-brand">
                {ev.state} State · {ev.upcoming ? 'Upcoming' : 'Past event'}
              </p>
              <h1 className="mt-3 t-h1 text-navy">{ev.title}</h1>
              <p className="mt-5 measure t-lead text-muted">{ev.summary}</p>
              <div className="mt-10 overflow-hidden rounded-xl border border-line/70">
                <MediaFrame
                  id={mediaId}
                  ratio="3 / 2"
                  priority
                  sizes="(max-width: 1024px) 100vw, 720px"
                />
              </div>
              <div className="mt-10 measure space-y-5 t-body">
                <h2 className="t-h3 text-navy">What to expect</h2>
                <p>
                  [Full description entered by staff: the programme for the day, who it is for, what to bring.]
                </p>
                <h2 className="t-h3 text-navy">Accessibility</h2>
                <p>
                  [Venue access notes, quiet space for children who need a break, language support.]
                </p>
              </div>
            </Reveal>

            <aside className="lg:sticky lg:top-24 lg:self-start">
              <div className="rounded-lg border border-line bg-sand-50/60 p-6">
                <dl className="space-y-4">
                  <div className="flex gap-3">
                    <CalendarDays className="mt-0.5 h-5 w-5 shrink-0 text-brand" aria-hidden />
                    <div>
                      <dt className="sr-only">Date</dt>
                      <dd className="t-body font-semibold text-navy">{ev.date}</dd>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <Clock className="mt-0.5 h-5 w-5 shrink-0 text-brand" aria-hidden />
                    <div>
                      <dt className="sr-only">Time</dt>
                      <dd className="t-body text-ink">{ev.time}</dd>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand" aria-hidden />
                    <div>
                      <dt className="sr-only">Venue</dt>
                      <dd className="t-body text-ink">
                        {ev.venue}
                        <br />
                        <button
                          type="button"
                          onClick={() => onNavigate?.('contact', { topic: 'question' })}
                          className="tuf-link t-small font-semibold text-brand"
                        >
                          Ask for directions
                        </button>
                      </dd>
                    </div>
                  </div>
                </dl>
                {ev.upcoming ? (
                  <div className="mt-6 flex flex-col gap-3">
                    <Button size="lg" onClick={() => onNavigate?.('contact', { topic: 'question' })}>
                      RSVP <ExternalLink className="h-4 w-4" aria-hidden />
                    </Button>
                    <Button
                      size="lg"
                      variant="secondary"
                      onClick={() => onNavigate?.('contact', { topic: 'volunteer' })}
                    >
                      <Users className="h-4 w-4" aria-hidden /> Volunteer at this event
                    </Button>
                  </div>
                ) : (
                  <div className="mt-6 rounded-md border border-line bg-white p-4 t-small text-muted">
                    This event has finished.{' '}
                    <button onClick={() => onNavigate?.('stories')} className="tuf-link font-semibold text-brand">
                      Read the story from the day
                    </button>
                    .
                  </div>
                )}
              </div>
              <p className="mt-4 t-small text-muted">
                Want your organisation to sponsor an outreach like this?{' '}
                <button
                  onClick={() => onNavigate?.('contact', { topic: 'sponsor' })}
                  className="tuf-link font-semibold text-brand"
                >
                  Talk to us
                </button>
                .
              </p>
            </aside>
          </div>
        </article>
      </main>
      <SiteFooter onNavigate={onNavigate} />
    </div>
  )
}

export const args = {
  slug: 'community-health-outreach-oyo',
}

export const argTypes = {
  slug: {
    control: 'select',
    options: [
      'community-health-outreach-oyo',
      'parent-support-circle-lagos',
      'awareness-talk-osun',
      'elders-welfare-visit-ekiti',
    ],
  },
}
