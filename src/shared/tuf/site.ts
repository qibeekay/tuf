// One sitemap, used by both the header and the footer. No dead links.
export type PageKey =
  | 'home'
  | 'about'
  | 'programmes'
  | 'stories'
  | 'story'
  | 'events'
  | 'event'
  | 'gallery'
  | 'donate'
  | 'contact'

export type Topic = 'volunteer' | 'partner' | 'sponsor' | 'question' | 'support'

export type Navigate = (page: PageKey, opts?: { topic?: Topic; programme?: string }) => void

export const SITEMAP: { key: PageKey; label: string }[] = [
  { key: 'about', label: 'About' },
  { key: 'programmes', label: 'Programmes' },
  { key: 'stories', label: 'Impact & Stories' },
  { key: 'events', label: 'Events' },
  { key: 'gallery', label: 'Gallery' },
  { key: 'contact', label: 'Contact' },
]

export const LOGO_URL = '/assets/tuf-logo.png'

export const PAGE_PATHS: Record<PageKey, string> = {
  home: '/',
  about: '/about',
  programmes: '/programmes',
  stories: '/impact',
  story: '/impact',
  events: '/events',
  event: '/events',
  gallery: '/gallery',
  donate: '/donate',
  contact: '/contact',
}

export function buildPath(page: PageKey, opts?: { topic?: Topic; programme?: string; slug?: string }): string {
  if (page === 'story' && opts?.slug) return `/impact/${opts.slug}`
  if (page === 'event' && opts?.slug) return `/events/${opts.slug}`
  const base = PAGE_PATHS[page] ?? '/'
  const params = new URLSearchParams()
  if (opts?.topic) params.set('topic', opts.topic)
  if (opts?.programme) params.set('programme', opts.programme)
  const qs = params.toString()
  return qs ? `${base}?${qs}` : base
}

export const STATES = ['Lagos', 'Oyo', 'Osun', 'Ekiti'] as const
export type StateName = (typeof STATES)[number]

export const PROGRAMMES = [
  {
    id: 'special-needs',
    name: 'Special needs support',
    short: 'Special needs',
    headline: 'Support for children who learn and grow differently',
    body: 'We help children with autism, ADHD, dyslexia and other learning or developmental differences get the attention, tools and understanding they need to thrive at home and in school.',
    does: ['Early screening and referral to specialists', 'Learning materials adapted to each child', 'Inclusive play and learning sessions'],
    photo: 'A child working one-to-one with a TUF volunteer',
  },
  {
    id: 'parents',
    name: 'Parent and caregiver support',
    short: 'Parents & caregivers',
    headline: 'No parent should have to figure it out alone',
    body: 'Raising a child with special needs takes knowledge, patience and community. We give parents and caregivers practical guidance, peer support and a place to be heard.',
    does: ['Parent support circles', 'Practical training on care and learning at home', 'Signposting to health and education services'],
    photo: 'Parents and caregivers in a TUF support session',
  },
  {
    id: 'outreach',
    name: 'Community outreach',
    short: 'Community outreach',
    headline: 'Healthcare, food and essentials, brought to the community',
    body: 'Our outreaches bring basic healthcare checks, food and essential supplies directly to families in Lagos, Oyo, Osun and Ekiti States.',
    does: ['Basic health checks', 'Food packs for families', 'Essential supplies for children and households'],
    photo: 'Volunteers handing out food packs at a community outreach',
  },
  {
    id: 'older-citizens',
    name: 'Older citizens',
    short: 'Older citizens',
    headline: 'Welfare and dignity for our elders',
    body: 'Older citizens deserve care, respect and company. We visit, support and advocate for the welfare of older people in the communities we serve.',
    does: ['Welfare visits and care packages', 'Health checks for older people', 'Advocacy for dignity in later life'],
    photo: 'A TUF volunteer sitting with an older woman at home',
  },
  {
    id: 'awareness',
    name: 'Public awareness',
    short: 'Public awareness',
    headline: 'Changing how society talks about special needs',
    body: 'Stigma keeps children out of classrooms and families out of community life. We campaign, teach and speak up so that difference is understood, not feared.',
    does: ['Community and school talks', 'Awareness campaigns and media', 'Training for teachers and faith leaders'],
    photo: 'A TUF awareness talk with parents in a community hall',
  },
] as const

export type ProgrammeId = (typeof PROGRAMMES)[number]['id']

// Headline figures — values come from the admin "Impact numbers" screen.
export const IMPACT_STATS = [
  { key: 'children', label: 'Children supported', value: null as number | null },
  { key: 'families', label: 'Families reached', value: null as number | null },
  { key: 'outreaches', label: 'Outreaches held', value: null as number | null },
  { key: 'states', label: 'States covered', value: 4 as number | null },
]

export type EventItem = {
  slug: string
  title: string
  state: StateName
  venue: string
  date: string
  day: string
  month: string
  time: string
  summary: string
  upcoming: boolean
  photo: string
}

// Sample entries showing how staff-entered events will appear.
export const EVENTS: EventItem[] = [
  {
    slug: 'community-health-outreach-oyo',
    title: 'Community health and food outreach',
    state: 'Oyo',
    venue: '[Venue name], Ibadan',
    date: '[Saturday, date]',
    day: '[DD]',
    month: '[MON]',
    time: '9:00am – 2:00pm',
    summary: 'Free basic health checks, food packs and essential supplies for families. Volunteers welcome.',
    upcoming: true,
    photo: 'Families queueing at a TUF outreach tent in Ibadan',
  },
  {
    slug: 'parent-support-circle-lagos',
    title: 'Parent and caregiver support circle',
    state: 'Lagos',
    venue: '[Venue name], Lagos',
    date: '[Saturday, date]',
    day: '[DD]',
    month: '[MON]',
    time: '10:00am – 12:30pm',
    summary: 'A calm, guided session for parents of children with special needs. Bring questions; leave with a plan.',
    upcoming: true,
    photo: 'Parents seated in a circle during a support session',
  },
  {
    slug: 'awareness-talk-osun',
    title: 'Special needs awareness talk for schools',
    state: 'Osun',
    venue: '[School name], Osogbo',
    date: '[Weekday, date]',
    day: '[DD]',
    month: '[MON]',
    time: '11:00am – 1:00pm',
    summary: 'Practical training for teachers on spotting and supporting learning differences in the classroom.',
    upcoming: true,
    photo: 'Teachers listening to a TUF facilitator in a classroom',
  },
  {
    slug: 'elders-welfare-visit-ekiti',
    title: 'Older citizens welfare visit',
    state: 'Ekiti',
    venue: '[Community], Ado-Ekiti',
    date: '[Past date]',
    day: '[DD]',
    month: '[MON]',
    time: '10:00am – 3:00pm',
    summary: 'Care packages, health checks and time spent with older citizens in their homes.',
    upcoming: false,
    photo: 'A volunteer greeting an elderly man outside his home',
  },
]

export type Story = {
  slug: string
  headline: string
  programme: ProgrammeId
  state: StateName
  date: string
  outcome: string
  figure: string
  photo: string
  featured?: boolean
}

export const STORIES: Story[] = [
  {
    slug: 'story-special-needs-lagos',
    headline: '[Story headline about a child’s progress]',
    programme: 'special-needs',
    state: 'Lagos',
    date: '[Month Year]',
    outcome: '[One-sentence outcome written by TUF staff, e.g. what changed for the child and family.]',
    figure: '[add real number] children assessed',
    photo: 'A child and parent at a TUF session (consent confirmed)',
    featured: true,
  },
  {
    slug: 'story-outreach-oyo',
    headline: '[Story headline from a community outreach]',
    programme: 'outreach',
    state: 'Oyo',
    date: '[Month Year]',
    outcome: '[One-sentence outcome written by TUF staff.]',
    figure: '[add real number] families reached',
    photo: 'Volunteers and families at the outreach',
  },
  {
    slug: 'story-parents-osun',
    headline: '[Story headline about parents and caregivers]',
    programme: 'parents',
    state: 'Osun',
    date: '[Month Year]',
    outcome: '[One-sentence outcome written by TUF staff.]',
    figure: '[add real number] parents trained',
    photo: 'Parents at a support circle',
  },
  {
    slug: 'story-elders-ekiti',
    headline: '[Story headline about older citizens]',
    programme: 'older-citizens',
    state: 'Ekiti',
    date: '[Month Year]',
    outcome: '[One-sentence outcome written by TUF staff.]',
    figure: '[add real number] older citizens visited',
    photo: 'An older citizen receiving a care package',
  },
]

// Illustrative tiers — to be confirmed by TUF in the admin.
export const DONATION_TIERS = [
  { amount: 5000, funds: 'Learning materials for one child for a term', note: 'Illustrative' },
  { amount: 15000, funds: 'A food and essentials pack for one family', note: 'Illustrative' },
  { amount: 50000, funds: 'Health checks for a community outreach morning', note: 'Illustrative' },
  { amount: 150000, funds: 'A full parent and caregiver training session', note: 'Illustrative' },
]

export const CONTACT = {
  email: 'hello@[tufdomain].org',
  phone: '+234 [phone number]',
  address: '[Office address], Lagos, Nigeria',
  regNo: 'CAC/IT/[registration number]',
}

export const programmeName = (id: string) => PROGRAMMES.find((p) => p.id === id)?.name ?? id

export const formatNaira = (n: number) => '₦' + n.toLocaleString('en-NG')
