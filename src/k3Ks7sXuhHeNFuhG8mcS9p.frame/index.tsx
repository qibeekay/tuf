import React, { useState } from 'react'
import { ArrowLeft, Check, Share2, ShieldCheck } from 'lucide-react'

import { SiteHeader } from '../shared/tuf/SiteHeader'
import { SiteFooter } from '../shared/tuf/SiteFooter'
import { MediaFrame } from '../shared/tuf/MediaFrame'
import { StoryCard } from '../shared/tuf/Cards'
import { Button } from '../shared/tuf/Button'
import { STORY_MEDIA } from '../shared/tuf/media'
import { Reveal } from '../shared/tuf/motion'
import { usePageMeta } from '../shared/tuf/usePageMeta'
import { programmeName, STORIES, type Navigate } from '../shared/tuf/site'

type Props = Partial<typeof args> & { onNavigate?: Navigate; onOpenStory?: (slug: string) => void }

export default function StoryDetail(props: Props) {
  const { slug, anonymised, onNavigate, onOpenStory } = { ...args, ...props }
  const story = STORIES.find((s) => s.slug === slug) ?? STORIES[0]
  const related = STORIES.filter((s) => s.slug !== story.slug).slice(0, 3)
  const mediaId = STORY_MEDIA[story.slug] ?? 'story-special-needs'
  const [shared, setShared] = useState(false)

  usePageMeta(
    `${story.headline} — Tosin Umoren Foundation`,
    `${programmeName(story.programme)} story from ${story.state} State. ${story.outcome}`
  )

  const handleShare = async () => {
    const url = window.location.href
    try {
      if (navigator.share) {
        await navigator.share({ title: story.headline, url })
        return
      }
      await navigator.clipboard.writeText(url)
    } catch {
      // ignore cancelled share
    }
    setShared(true)
    window.setTimeout(() => setShared(false), 2400)
  }

  return (
    <div className="min-h-full bg-white text-ink">
      <SiteHeader current="story" onNavigate={onNavigate} />
      <main id="main">
        <article>
          <header className="mx-auto max-w-4xl px-5 pt-8 sm:px-8 lg:pt-14">
            <button
              onClick={() => onNavigate?.('stories')}
              className="tuf-link min-h-11 t-small font-semibold text-brand"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden /> All stories
            </button>
            <p className="mt-6 t-small font-semibold text-brand">
              {programmeName(story.programme)} · {story.state} State · {story.date}
            </p>
            <h1 className="mt-3 t-h1 text-navy">{story.headline}</h1>
            <p className="mt-5 measure t-lead text-muted">{story.outcome}</p>
          </header>

          <div className="mx-auto mt-10 max-w-6xl px-5 sm:px-8">
            <div className="overflow-hidden rounded-xl border border-line/70">
              <MediaFrame
                id={mediaId}
                ratio="16 / 9"
                priority
                sizes="(max-width: 1024px) 100vw, 1120px"
              />
            </div>
          </div>

          <div className="mx-auto grid max-w-6xl gap-12 px-5 py-14 sm:px-8 lg:grid-cols-[1fr_300px]">
            <Reveal className="measure space-y-5 t-body">
              <p>
                [Story body, written by TUF staff in the admin. Open with the person and the situation before TUF met them, in two or three sentences.]
              </p>
              <p>[What TUF did: the programme, the people involved, how long it took.]</p>
              <blockquote className="border-l-2 border-brand pl-5 t-h4 font-semibold text-navy">
                “[A quote from the parent or participant, used only with their consent.]”
                <footer className="mt-2 t-small font-normal text-muted">
                  — {anonymised ? 'A parent in ' + story.state + ' (name changed)' : '[Name], parent'}
                </footer>
              </blockquote>
              <p>[What changed, in concrete terms. What comes next for the family.]</p>
              <div className="grid grid-cols-2 gap-4 pt-4 sm:grid-cols-3">
                <div className="overflow-hidden rounded-md border border-line/70">
                  <MediaFrame id="outreach-lagos" ratio="1 / 1" sizes="220px" />
                </div>
                <div className="overflow-hidden rounded-md border border-line/70">
                  <MediaFrame id="outreach-oyo" ratio="1 / 1" sizes="220px" />
                </div>
                <div className="hidden overflow-hidden rounded-md border border-line/70 sm:block">
                  <MediaFrame id="outreach-ekiti" ratio="1 / 1" sizes="220px" />
                </div>
              </div>
            </Reveal>

            <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
              <div className="rounded-lg border border-line bg-sand-50 p-6">
                <h2 className="t-caption font-semibold text-brand">Outcome</h2>
                <p className="mt-2 font-display text-2xl font-bold text-navy">{story.figure}</p>
                <p className="mt-3 t-small text-muted">
                  Figures recorded by TUF staff at the time of the programme.
                </p>
              </div>
              <p className="flex gap-2.5 t-small text-muted">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-success" aria-hidden />
                Shared with consent from the family{anonymised ? '. Names have been changed.' : '.'}
              </p>
              <div className="flex flex-col gap-3">
                <Button onClick={() => onNavigate?.('donate')}>Fund more stories like this</Button>
                <Button variant="secondary" onClick={handleShare}>
                  {shared ? (
                    <>
                      <Check className="h-4 w-4 text-success" aria-hidden /> Link copied
                    </>
                  ) : (
                    <>
                      <Share2 className="h-4 w-4" aria-hidden /> Share this story
                    </>
                  )}
                </Button>
              </div>
            </aside>
          </div>
        </article>

        <section aria-labelledby="more-h" className="border-t border-line bg-sand-50">
          <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
            <h2 id="more-h" className="t-h3 text-navy">More stories</h2>
            <div className="mt-8 grid gap-8 md:grid-cols-3">
              {related.map((s) => (
                <StoryCard key={s.slug} story={s} onOpen={() => onOpenStory?.(s.slug)} />
              ))}
            </div>
          </div>
        </section>
      </main>
      <SiteFooter onNavigate={onNavigate} />
    </div>
  )
}

export const args = {
  slug: 'story-special-needs-lagos',
  anonymised: true,
}

export const argTypes = {
  slug: {
    control: 'select',
    options: ['story-special-needs-lagos', 'story-outreach-oyo', 'story-parents-osun', 'story-elders-ekiti'],
  },
  anonymised: { control: 'boolean' },
}
