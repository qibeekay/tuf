import React from 'react'
import { ArrowUpRight, Clock, MapPin } from 'lucide-react'

import { MediaFrame } from './MediaFrame'
import { EVENT_MEDIA, STORY_MEDIA } from './media'
import { programmeName, type EventItem, type Story } from './site'

export function EventCard({ event, onOpen }: { event: EventItem; onOpen?: () => void }) {
  const mediaId = EVENT_MEDIA[event.slug] ?? 'outreach-oyo'
  return (
    <article className="group relative flex flex-col">
      <div className="overflow-hidden rounded-lg border border-line/70">
        <MediaFrame
          id={mediaId}
          ratio="3 / 2"
          hoverZoom
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px"
        />
      </div>
      <div className="mt-5 flex items-start gap-4">
        <div className="flex w-14 shrink-0 flex-col items-center rounded-md border border-line bg-sand-50 py-2 text-center">
          <span className="t-caption font-semibold text-brand">{event.month}</span>
          <span className="t-h4 text-navy">{event.day}</span>
        </div>
        <div className="min-w-0">
          <p className="t-caption font-medium text-muted">
            {event.state} State · {event.upcoming ? 'Upcoming' : 'Past'}
          </p>
          <h3 className="mt-1 t-h4 text-navy">
            <button
              onClick={onOpen}
              className="text-left transition-colors duration-200 after:absolute after:inset-0 group-hover:text-brand"
            >
              {event.title}
            </button>
          </h3>
          <p className="mt-2 flex items-center gap-1.5 t-small text-muted">
            <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden />
            <span>{event.venue}</span>
          </p>
          <p className="mt-0.5 flex items-center gap-1.5 t-small text-muted">
            <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden />
            <span>{event.time}</span>
          </p>
        </div>
      </div>
    </article>
  )
}

export function StoryCard({ story, onOpen, large = false }: { story: Story; onOpen?: () => void; large?: boolean }) {
  const mediaId = STORY_MEDIA[story.slug] ?? 'story-special-needs'
  return (
    <article className="group relative flex h-full flex-col">
      <div className="overflow-hidden rounded-lg border border-line/70">
        <MediaFrame
          id={mediaId}
          ratio={large ? '16 / 10' : '4 / 3'}
          hoverZoom
          sizes={
            large
              ? '(max-width: 1024px) 100vw, 680px'
              : '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 380px'
          }
        />
      </div>
      <p className="mt-4 t-caption font-semibold text-brand">
        {programmeName(story.programme)} · {story.state}
      </p>
      <h3 className={`mt-1.5 text-navy ${large ? 't-h3' : 't-h4'}`}>
        <button
          onClick={onOpen}
          className="text-left transition-colors duration-200 after:absolute after:inset-0 group-hover:text-brand"
        >
          {story.headline}
        </button>
      </h3>
      <p className="mt-2 t-small text-muted">{story.outcome}</p>
      <div className="mt-auto pt-5">
        <p className="flex items-center justify-between gap-3 border-t border-line pt-3.5 t-small font-semibold text-navy">
          <span>{story.figure}</span>
          <ArrowUpRight
            className="h-4 w-4 shrink-0 text-brand transition-transform duration-300 ease-tuf group-hover:-translate-y-0.5 group-hover:translate-x-1 motion-reduce:transform-none"
            aria-hidden
          />
        </p>
      </div>
    </article>
  )
}
