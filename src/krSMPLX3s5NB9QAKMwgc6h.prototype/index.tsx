import React, { Suspense, lazy, useEffect } from 'react'
import {
  BrowserRouter,
  Navigate as RouterNavigate,
  Route,
  Routes,
  useLocation,
  useNavigate,
  useParams,
  useSearchParams,
} from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'

// Self-hosted fonts (Plus Jakarta Sans 600/700 + Inter 400/500/600)
import '@fontsource/plus-jakarta-sans/600.css'
import '@fontsource/plus-jakarta-sans/700.css'
import '@fontsource/inter/400.css'
import '@fontsource/inter/500.css'
import '@fontsource/inter/600.css'

import { PageTransition } from '../shared/tuf/motion'
import { DevMediaBanner } from '../shared/tuf/DevMediaBanner'
import { buildPath, type Navigate, type PageKey, type Topic } from '../shared/tuf/site'

// Code-split every page route
const Home = lazy(() => import('../6mCoiBPjWsrERjBxVTkGHK.frame'))
const About = lazy(() => import('../a9xc21NphFgN5PoA8j5hWm.frame'))
const Programmes = lazy(() => import('../pznw38qKZ4sMeiQMDikfun.frame'))
const Stories = lazy(() => import('../5LAMMt6kPo2VXwfuK1Hn6o.frame'))
const StoryDetail = lazy(() => import('../k3Ks7sXuhHeNFuhG8mcS9p.frame'))
const Events = lazy(() => import('../qnPdihp5x1oTuaRV9qnHgu.frame'))
const EventDetail = lazy(() => import('../en7rjaHqE4CgkQNfw9E9DB.frame'))
const Gallery = lazy(() => import('../bJYjuVSWZVaD5PDMWSxBb7.frame'))
const Donate = lazy(() => import('../troxQytfLWYNL4w82v1599.frame'))
const Contact = lazy(() => import('../fuVwhC7vbdUjzg57v5ib4f.frame'))

const FRAME_TO_PATH: Record<string, string> = {
  '6mCoiBPjWsrERjBxVTkGHK': '/',
  a9xc21NphFgN5PoA8j5hWm: '/about',
  pznw38qKZ4sMeiQMDikfun: '/programmes',
  '5LAMMt6kPo2VXwfuK1Hn6o': '/impact',
  k3Ks7sXuhHeNFuhG8mcS9p: '/impact/story-special-needs-lagos',
  qnPdihp5x1oTuaRV9qnHgu: '/events',
  en7rjaHqE4CgkQNfw9E9DB: '/events/community-health-outreach-oyo',
  bJYjuVSWZVaD5PDMWSxBb7: '/gallery',
  troxQytfLWYNL4w82v1599: '/donate',
  fuVwhC7vbdUjzg57v5ib4f: '/contact',
}

/** The size every frame draws at, unless one exports its own. */
export const viewport = 'web'

export const args = {
  contentState: 'populated',
}

export const argTypes = {
  contentState: { control: 'select', options: ['populated', 'loading', 'empty', 'error'] },
}

export const folders = [
  { id: 'main', name: 'Main pages', frames: ['6mCoiBPjWsrERjBxVTkGHK', 'a9xc21NphFgN5PoA8j5hWm', 'pznw38qKZ4sMeiQMDikfun'] },
  { id: 'impact', name: 'Impact & events', frames: ['5LAMMt6kPo2VXwfuK1Hn6o', 'k3Ks7sXuhHeNFuhG8mcS9p', 'qnPdihp5x1oTuaRV9qnHgu', 'en7rjaHqE4CgkQNfw9E9DB', 'bJYjuVSWZVaD5PDMWSxBb7'] },
  { id: 'convert', name: 'Give & contact', frames: ['troxQytfLWYNL4w82v1599', 'fuVwhC7vbdUjzg57v5ib4f'] },
]

type Props = Partial<typeof args> & { start?: string }

function ScrollToTop() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1))
      if (el) {
        el.scrollIntoView()
        return
      }
    }
    window.scrollTo({ top: 0, left: 0 })
  }, [pathname, hash])
  return null
}

function PageFallback() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-white text-muted" aria-busy="true">
      <span className="t-small">Loading…</span>
    </div>
  )
}

function StoryDetailRoute({ onNavigate, openStory }: { onNavigate: Navigate; openStory: (slug: string) => void }) {
  const { slug } = useParams<{ slug: string }>()
  return <StoryDetail onNavigate={onNavigate} slug={slug} onOpenStory={openStory} />
}

function EventDetailRoute({ onNavigate }: { onNavigate: Navigate }) {
  const { slug } = useParams<{ slug: string }>()
  return <EventDetail onNavigate={onNavigate} slug={slug} />
}

function StoriesRoute({ onNavigate, openStory, cs }: { onNavigate: Navigate; openStory: (slug: string) => void; cs: 'populated' }) {
  const [params] = useSearchParams()
  const programme = params.get('programme') ?? undefined
  return <Stories onNavigate={onNavigate} state={cs} programme={programme} onOpenStory={openStory} />
}

function ContactRoute({ onNavigate }: { onNavigate: Navigate }) {
  const [params] = useSearchParams()
  const topic = (params.get('topic') as Topic | null) ?? undefined
  return <Contact key={topic ?? 'none'} onNavigate={onNavigate} {...(topic ? { topic } : {})} />
}

function AppRoutes({ contentState, start }: { contentState: string; start?: string }) {
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    if (start && FRAME_TO_PATH[start] && location.pathname === '/') {
      navigate(FRAME_TO_PATH[start], { replace: true })
    }
  }, [start, location.pathname, navigate])

  const onNavigate: Navigate = (page: PageKey, opts) => {
    navigate(buildPath(page, opts))
  }
  const openStory = (slug: string) => navigate(`/impact/${slug}`)
  const openEvent = (slug: string) => navigate(`/events/${slug}`)
  const cs = contentState as 'populated'

  return (
    <>
      <ScrollToTop />
      <Suspense fallback={<PageFallback />}>
        <AnimatePresence mode="wait">
          <PageTransition routeKey={location.pathname}>
            <Routes location={location}>
              <Route path="/" element={<Home onNavigate={onNavigate} storiesState={cs} eventsState={cs} onOpenStory={openStory} onOpenEvent={openEvent} />} />
              <Route path="/about" element={<About onNavigate={onNavigate} />} />
              <Route path="/programmes" element={<Programmes onNavigate={onNavigate} />} />
              <Route path="/impact" element={<StoriesRoute onNavigate={onNavigate} openStory={openStory} cs={cs} />} />
              <Route path="/impact/:slug" element={<StoryDetailRoute onNavigate={onNavigate} openStory={openStory} />} />
              <Route path="/events" element={<Events onNavigate={onNavigate} state={cs} onOpenEvent={openEvent} />} />
              <Route path="/events/:slug" element={<EventDetailRoute onNavigate={onNavigate} />} />
              <Route path="/gallery" element={<Gallery onNavigate={onNavigate} state={cs} />} />
              <Route path="/donate" element={<Donate onNavigate={onNavigate} />} />
              <Route path="/contact" element={<ContactRoute onNavigate={onNavigate} />} />
              <Route path="*" element={<RouterNavigate to="/" replace />} />
            </Routes>
          </PageTransition>
        </AnimatePresence>
      </Suspense>
      <DevMediaBanner />
    </>
  )
}

export default function PublicWebsite(props: Props) {
  const { contentState, start } = { ...args, ...props }
  return (
    <BrowserRouter>
      <AppRoutes contentState={contentState} start={start} />
    </BrowserRouter>
  )
}
