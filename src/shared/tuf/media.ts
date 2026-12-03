/**
 * Single media manifest for the Tosin Umoren Foundation (TUF) website.
 *
 * Every visual marked `demo: true` is a placeholder until TUF supplies real
 * photography and footage. To swap in a real TUF asset, update its entry here
 * and set `demo: false`.
 *
 * Rules:
 * - Demo images are NEVER captioned as real TUF events or named individuals.
 * - Team portraits use neutral initials avatars (see TeamAvatar.tsx), never
 *   stock or generated faces.
 */

export type MediaId =
  | 'hero'
  | 'prog-special-needs'
  | 'prog-parents'
  | 'prog-outreach'
  | 'prog-older-citizens'
  | 'prog-awareness'
  | 'outreach-lagos'
  | 'outreach-oyo'
  | 'outreach-ekiti'
  | 'elders-home'
  | 'story-special-needs'
  | 'story-outreach'
  | 'story-parents'
  | 'story-elders'
  | 'event-oyo'
  | 'event-lagos'
  | 'event-osun'
  | 'about-team-outreach'

export interface MediaAsset {
  id: MediaId
  src: string
  srcSm: string
  srcSet: string
  width: number
  height: number
  aspectRatio: string
  focalPoint: string
  placeholderColor: string
  alt: string
  demo: true
  license: string
  credit: string
  sourceUrl?: string
}

export interface VideoAsset {
  id: string
  src: string
  posterId: MediaId
  durationSeconds: number
  demo: true
  license: string
  credit: string
}

export const LOCAL_LOGO_SRC = '/assets/tuf-logo.png'

const entry = (
  id: MediaId,
  width: number,
  height: number,
  aspectRatio: string,
  focalPoint: string,
  placeholderColor: string,
  alt: string,
  license: string,
  credit: string,
  sourceUrl?: string
): MediaAsset => ({
  id,
  src: `/assets/media/${id}.webp`,
  srcSm: `/assets/media/${id}-sm.webp`,
  srcSet: `/assets/media/${id}-sm.webp 640w, /assets/media/${id}.webp ${width}w`,
  width,
  height,
  aspectRatio,
  focalPoint,
  placeholderColor,
  alt,
  demo: true,
  license,
  credit,
  sourceUrl,
})

export const MEDIA: Record<MediaId, MediaAsset> = {
  hero: entry(
    'hero',
    1200,
    896,
    '4 / 3',
    '50% 35%',
    '#92785a',
    'A mother and young child seated together at a sunlit table with wooden learning blocks and a picture book',
    'AI-generated demo visual (Antigravity / Imagen) — royalty-free placeholder for TUF prototype only; replace with real TUF photography',
    'Generated demo visual'
  ),
  'prog-special-needs': entry(
    'prog-special-needs',
    1024,
    683,
    '5 / 4',
    '50% 35%',
    '#967b61',
    'A facilitator guiding a young learner during an individual support session in Nigeria',
    'CC BY-SA 2.0 (Creative Commons Attribution-ShareAlike 2.0)',
    'DFID — UK Department for International Development',
    'https://live.staticflickr.com/7234/7138904383_89db6ce679_b.jpg'
  ),
  'prog-parents': entry(
    'prog-parents',
    1024,
    768,
    '5 / 4',
    '50% 35%',
    '#978d73',
    'Mothers and caregivers gathered together for a community guidance and support session in Nigeria',
    'CC BY-SA 2.0 (Creative Commons Attribution-ShareAlike 2.0)',
    'DFID — UK Department for International Development',
    'https://live.staticflickr.com/8211/8406369172_48ea51681e_b.jpg'
  ),
  'prog-outreach': entry(
    'prog-outreach',
    1024,
    683,
    '5 / 4',
    '50% 35%',
    '#7c6550',
    'Community volunteers and local families gathering at an outdoor outreach in Nigeria',
    'CC BY 2.0 (Creative Commons Attribution 2.0)',
    'USAID Digital Development (Nigeria)',
    'https://live.staticflickr.com/65535/48128361378_0d182eda16_b.jpg'
  ),
  'prog-older-citizens': entry(
    'prog-older-citizens',
    1024,
    944,
    '5 / 4',
    '50% 25%',
    '#6f6f6f',
    'A warm natural-light portrait of an older woman in a community setting',
    'CC BY-SA 2.0 (Creative Commons Attribution-ShareAlike 2.0)',
    'Rod Waddington',
    'https://live.staticflickr.com/1508/24271258359_e12e95ac06_b.jpg'
  ),
  'prog-awareness': entry(
    'prog-awareness',
    1200,
    896,
    '5 / 4',
    '50% 35%',
    '#7c6952',
    'A facilitator speaking with attentive local teachers and parents in a sunlit community school hall',
    'AI-generated demo visual (Antigravity / Imagen) — royalty-free placeholder for TUF prototype only; replace with real TUF photography',
    'Generated demo visual'
  ),
  'outreach-lagos': entry(
    'outreach-lagos',
    1024,
    683,
    '4 / 3',
    '50% 35%',
    '#a19386',
    'Students seated in a bright classroom during a learning and awareness session in Nigeria',
    'CC BY-SA 2.0 (Creative Commons Attribution-ShareAlike 2.0)',
    'DFID — UK Department for International Development',
    'https://live.staticflickr.com/7263/7138907393_7d12c592b3_b.jpg'
  ),
  'outreach-oyo': entry(
    'outreach-oyo',
    1024,
    683,
    '3 / 2',
    '50% 35%',
    '#5b564d',
    'Community outreach workers engaging with families outdoors in Nigeria',
    'CC BY 2.0 (Creative Commons Attribution 2.0)',
    'USAID Digital Development (Nigeria)',
    'https://live.staticflickr.com/65535/48128375891_95f7b8cac6_b.jpg'
  ),
  'outreach-ekiti': entry(
    'outreach-ekiti',
    1024,
    1024,
    '1 / 1',
    '50% 40%',
    '#83765e',
    'Three community volunteers packing staple food and hygiene care boxes outdoors in warm morning light',
    'AI-generated demo visual (Antigravity / Imagen) — royalty-free placeholder for TUF prototype only; replace with real TUF photography',
    'Generated demo visual'
  ),
  'elders-home': entry(
    'elders-home',
    1024,
    683,
    '3 / 2',
    '50% 30%',
    '#c7d4da',
    'A community care worker speaking warmly with an older citizen',
    'Public Domain Mark 1.0 (CC0 / Public Domain)',
    'agilemktg1 via Openverse',
    'https://live.staticflickr.com/8877/29095571713_eb20065354_b.jpg'
  ),
  'story-special-needs': entry(
    'story-special-needs',
    1024,
    683,
    '16 / 10',
    '50% 30%',
    '#8e7f71',
    'A smiling learner engaged in a classroom activity in Nigeria',
    'CC BY-SA 2.0 (Creative Commons Attribution-ShareAlike 2.0)',
    'DFID — UK Department for International Development',
    'https://live.staticflickr.com/7194/7138906747_b631bb5c7d_b.jpg'
  ),
  'story-outreach': entry(
    'story-outreach',
    1024,
    683,
    '4 / 3',
    '50% 30%',
    '#98887c',
    'Mothers and children taking part in a neighbourhood community outreach in Nigeria',
    'CC BY 2.0 (Creative Commons Attribution 2.0)',
    'USAID Digital Development (Nigeria)',
    'https://live.staticflickr.com/65535/48128404958_529b8ded22_b.jpg'
  ),
  'story-parents': entry(
    'story-parents',
    1024,
    768,
    '4 / 3',
    '50% 30%',
    '#799ca9',
    'A mother holding her young child during a community care visit in Nigeria',
    'CC BY-SA 2.0 (Creative Commons Attribution-ShareAlike 2.0)',
    'DFID — UK Department for International Development',
    'https://live.staticflickr.com/8495/8379199175_e5be62d5c8_b.jpg'
  ),
  'story-elders': entry(
    'story-elders',
    1024,
    669,
    '4 / 3',
    '50% 30%',
    '#9a7864',
    'A community member smiling in warm natural light during a local support visit in Nigeria',
    'CC BY-SA 2.0 (Creative Commons Attribution-ShareAlike 2.0)',
    'DFID — UK Department for International Development',
    'https://live.staticflickr.com/7177/6993156776_6503ffe81e_b.jpg'
  ),
  'event-oyo': entry(
    'event-oyo',
    1024,
    684,
    '3 / 2',
    '50% 35%',
    '#806b5f',
    'Community health workers preparing supplies for a local family outreach in Nigeria',
    'CC BY 2.0 (Creative Commons Attribution 2.0)',
    'USAID Digital Development (Nigeria)',
    'https://live.staticflickr.com/65535/48128414737_f1cc336d66_b.jpg'
  ),
  'event-lagos': entry(
    'event-lagos',
    1024,
    683,
    '3 / 2',
    '50% 30%',
    '#97806d',
    'Mothers and caregivers talking together in a calm community care session in Nigeria',
    'CC BY 2.0 (Creative Commons Attribution 2.0)',
    'DFID — UK Department for International Development',
    'https://live.staticflickr.com/5230/5567857707_b5a5cf94c4_b.jpg'
  ),
  'event-osun': entry(
    'event-osun',
    1024,
    683,
    '3 / 2',
    '50% 35%',
    '#90745d',
    'Educators and community facilitators sharing practical guidance in a Nigerian classroom',
    'CC BY-SA 2.0 (Creative Commons Attribution-ShareAlike 2.0)',
    'DFID — UK Department for International Development',
    'https://live.staticflickr.com/8024/7138905897_5f89701443_b.jpg'
  ),
  'about-team-outreach': entry(
    'about-team-outreach',
    1024,
    683,
    '3 / 2',
    '50% 35%',
    '#9c9a96',
    'Community volunteers collaborating during a local outreach gathering in Nigeria',
    'CC BY 2.0 (Creative Commons Attribution 2.0)',
    'USAID Digital Development (Nigeria)',
    'https://live.staticflickr.com/65535/48128313928_c9f53aa1b0_b.jpg'
  ),
}

export const HERO_VIDEO: VideoAsset = {
  id: 'hero-demo-video',
  src: '/assets/media/hero-demo.mp4',
  posterId: 'hero',
  durationSeconds: 12,
  demo: true,
  license: 'Composite muted demo reel from demo assets above — replace with real TUF outreach footage (10–15s, muted, < 2 MB)',
  credit: 'TUF demo reel (generated + USAID CC BY 2.0)',
}

/** Map programme IDs to their manifest image IDs */
export const PROGRAMME_MEDIA: Record<string, MediaId> = {
  'special-needs': 'prog-special-needs',
  parents: 'prog-parents',
  outreach: 'prog-outreach',
  'older-citizens': 'prog-older-citizens',
  awareness: 'prog-awareness',
}

/** Map story slugs to their manifest image IDs */
export const STORY_MEDIA: Record<string, MediaId> = {
  'story-special-needs-lagos': 'story-special-needs',
  'story-outreach-oyo': 'story-outreach',
  'story-parents-osun': 'story-parents',
  'story-elders-ekiti': 'story-elders',
}

/** Map event slugs to their manifest image IDs */
export const EVENT_MEDIA: Record<string, MediaId> = {
  'community-health-outreach-oyo': 'event-oyo',
  'parent-support-circle-lagos': 'event-lagos',
  'awareness-talk-osun': 'event-osun',
  'elders-welfare-visit-ekiti': 'elders-home',
}

/** Map south-west Nigerian states to representative demo imagery */
export const STATE_MEDIA: Record<string, MediaId> = {
  Lagos: 'outreach-lagos',
  Oyo: 'outreach-oyo',
  Osun: 'prog-awareness',
  Ekiti: 'outreach-ekiti',
}

/** Gallery items using our demo manifest (neutral descriptive labels, never claiming real TUF events) */
export const GALLERY_MEDIA: { id: MediaId; label: string; state: 'Lagos' | 'Oyo' | 'Osun' | 'Ekiti' }[] = [
  { id: 'hero', label: 'Family learning and play materials (demo)', state: 'Lagos' },
  { id: 'outreach-oyo', label: 'Community outreach support (demo)', state: 'Oyo' },
  { id: 'prog-parents', label: 'Parent and caregiver discussion (demo)', state: 'Osun' },
  { id: 'elders-home', label: 'Older citizens welfare visit (demo)', state: 'Ekiti' },
  { id: 'outreach-ekiti', label: 'Preparing community care packages (demo)', state: 'Ekiti' },
  { id: 'prog-awareness', label: 'School and community awareness session (demo)', state: 'Osun' },
  { id: 'prog-outreach', label: 'Families at a neighbourhood outreach (demo)', state: 'Oyo' },
  { id: 'outreach-lagos', label: 'Inclusive classroom learning (demo)', state: 'Lagos' },
  { id: 'about-team-outreach', label: 'Volunteers coordinating an outreach (demo)', state: 'Lagos' },
]
