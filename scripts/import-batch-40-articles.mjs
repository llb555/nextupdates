/**
 * Import 40 articles from Desktop MD batch, humanize, expand, assign covers.
 * Run: node scripts/import-batch-40-articles.mjs
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(__dirname, '..')
const ARTICLES_DIR = path.join(ROOT, 'data/articles')
const MD_PATH =
  '/Users/zw/Desktop/40 Complete English Articles (Second Batch, 330-370 Words, Zero Duplication).md'

const TODAY = '2026-06-17'
const FEATURED_SLUGS = new Set([
  'enable-dark-mode-protect-eyes-night',
  'match3-advanced-combo-skills',
  'spring-green-themed-mini-games',
  'common-wrong-habits-slow-clearance',
  'rescue-puzzle-optimal-operation-order',
  'summer-cool-blue-toned-mini-games',
])

const SLUG_MAP = {
  1: 'enable-dark-mode-protect-eyes-night',
  2: 'report-bug-games-bonus-rewards',
  3: 'weekly-ranking-board-hidden-rules',
  4: 'block-unwanted-game-recommendations',
  5: 'game-rewards-fail-to-arrive',
  6: 'change-nickname-avatar-free',
  7: 'game-tags-accurate-search-skills',
  8: 'browser-background-play-idle-games',
  9: 'historical-game-records-replay-levels',
  10: 'web-fullscreen-mode-pros-cons',
  11: 'match3-advanced-combo-skills',
  12: 'car-parking-reversing-positioning',
  13: 'jigsaw-puzzle-fast-sorting-strategy',
  14: 'basketball-shooting-fixed-angle-guide',
  15: 'rescue-puzzle-optimal-operation-order',
  16: 'skateboard-parkour-stunt-landing-tips',
  17: 'fruit-cutting-combo-bomb-avoidance',
  18: 'house-decoration-cost-effective-layout',
  19: 'snake-growth-boundary-collision-avoidance',
  20: 'billiards-cue-force-angle-calculation',
  21: 'spring-green-themed-mini-games',
  22: 'quick-2-minute-fragmented-time-games',
  23: 'cozy-weekend-indoor-stay-home-games',
  24: 'kids-focus-concentration-games',
  25: 'summer-cool-blue-toned-mini-games',
  26: 'stress-relief-destruction-games',
  27: 'introvert-solitary-leisure-games',
  28: 'action-games-cheer-up-low-mood',
  29: 'autumn-harvest-themed-games',
  30: 'zero-ad-distraction-free-games',
  31: 'common-wrong-habits-slow-clearance',
  32: 'blindly-using-game-hints-harms-skill',
  33: 'game-difficulty-misjudgments-new-players',
  34: 'hoarding-game-props-casual-games',
  35: 'wrong-click-postures-mobile-errors',
  36: 'replaying-one-level-higher-scores-myth',
  37: 'ignored-game-settings-affect-scores',
  38: 'rushing-operation-speed-more-failures',
  39: 'game-star-rating-perfect-operation-myth',
  40: 'network-misoperations-game-disconnection',
}

/** 40 unique covers — mix Pexels + Unsplash, thematic, family-safe */
const COVERS = [
  { slug: SLUG_MAP[1], type: 'unsplash', id: '1511512578047-dfb367046420', credit: 'Glenn Carstens-Peters / Unsplash', alt: 'Person using laptop in dim room with warm screen glow' },
  { slug: SLUG_MAP[2], type: 'pexels', id: '3861969', credit: 'ThisIsEngineering / Pexels', alt: 'Developer reviewing code on screen for bug fixes' },
  { slug: SLUG_MAP[3], type: 'unsplash', id: '1551288049-bebda4e38f71', credit: 'Luke Chesser / Unsplash', alt: 'Analytics dashboard with charts and rankings' },
  { slug: SLUG_MAP[4], type: 'pexels', id: '3184292', credit: 'fauxels / Pexels', alt: 'Team browsing content on a shared tablet' },
  { slug: SLUG_MAP[5], type: 'unsplash', id: '1563013544-824ae1b704d3', credit: 'CardMapr.nl / Unsplash', alt: 'Mobile phone showing payment or reward confirmation' },
  { slug: SLUG_MAP[6], type: 'pexels', id: '3184418', credit: 'fauxels / Pexels', alt: 'Person customizing profile on a laptop' },
  { slug: SLUG_MAP[7], type: 'unsplash', id: '1460925895917-afdab827c52f', credit: 'Carlos Muza / Unsplash', alt: 'Search and filter interface on a laptop screen' },
  { slug: SLUG_MAP[8], type: 'pexels', id: '442576', credit: 'Kaboompics.com / Pexels', alt: 'Multiple browser tabs open on a desktop monitor' },
  { slug: SLUG_MAP[9], type: 'unsplash', id: '1542751371-adc38448a05e', credit: 'Florian Olivo / Unsplash', alt: 'Gaming keyboard with colorful backlight' },
  { slug: SLUG_MAP[10], type: 'pexels', id: '7915257', credit: 'cottonbro studio / Pexels', alt: 'Fullscreen video game on a wide monitor' },
  { slug: SLUG_MAP[11], type: 'pexels', id: '669996', credit: 'Arvind shakya / Pexels', alt: 'Colorful candy match puzzle on a bright background' },
  { slug: SLUG_MAP[12], type: 'pexels', id: '3802752', credit: 'Erik Mclean / Pexels', alt: 'Top-down view of a car in a parking lot' },
  { slug: SLUG_MAP[13], type: 'pexels', id: '6620980', credit: 'cottonbro studio / Pexels', alt: 'Jigsaw puzzle pieces spread on a wooden table' },
  { slug: SLUG_MAP[14], type: 'pexels', id: '1752757', credit: 'David McEachan / Pexels', alt: 'Basketball hoop against a blue sky' },
  { slug: SLUG_MAP[15], type: 'pexels', id: '3826670', credit: 'cottonbro studio / Pexels', alt: 'Hands working through a logic puzzle on a desk' },
  { slug: SLUG_MAP[16], type: 'pexels', id: '1632451', credit: 'Jeswin Thomas / Pexels', alt: 'Skateboard on concrete at a skate park' },
  { slug: SLUG_MAP[17], type: 'pexels', id: '1132040', credit: 'Daria Shevtsova / Pexels', alt: 'Fresh sliced fruit on a bright kitchen counter' },
  { slug: SLUG_MAP[18], type: 'pexels', id: '1571460', credit: 'Max Vakhtbovych / Pexels', alt: 'Cozy living room interior with sofa and decor' },
  { slug: SLUG_MAP[19], type: 'pexels', id: '2838784', credit: 'cottonbro studio / Pexels', alt: 'Retro handheld game device on a table' },
  { slug: SLUG_MAP[20], type: 'pexels', id: '262508', credit: 'Pixabay / Pexels', alt: 'Pool table with balls arranged for a shot' },
  { slug: SLUG_MAP[21], type: 'pexels', id: '1523343', credit: 'Lisa Fotios / Pexels', alt: 'Green spring meadow with soft sunlight' },
  { slug: SLUG_MAP[22], type: 'pexels', id: '4056723', credit: 'Karolina Grabowska / Pexels', alt: 'Person checking phone during a short break' },
  { slug: SLUG_MAP[23], type: 'pexels', id: '4260321', credit: 'August de Richelieu / Pexels', alt: 'Cozy blanket and cushions on a weekend couch' },
  { slug: SLUG_MAP[24], type: 'pexels', id: '8613089', credit: 'Katerina Holmes / Pexels', alt: 'Child concentrating on a puzzle at a table' },
  { slug: SLUG_MAP[25], type: 'unsplash', id: '1507525428034-b723cf961d3e', credit: 'Sean O. / Unsplash', alt: 'Blue ocean waves on a sunny summer day' },
  { slug: SLUG_MAP[26], type: 'pexels', id: '3769021', credit: 'cottonbro studio / Pexels', alt: 'Bubble wrap being popped for stress relief' },
  { slug: SLUG_MAP[27], type: 'pexels', id: '7688460', credit: 'cottonbro studio / Pexels', alt: 'Quiet solo reading nook by a window' },
  { slug: SLUG_MAP[28], type: 'pexels', id: '4679183', credit: 'cottonbro studio / Pexels', alt: 'Fast-paced arcade-style game on a phone' },
  { slug: SLUG_MAP[29], type: 'unsplash', id: '1506905925346-21bda4d32df4', credit: 'Timothy Eberly / Unsplash', alt: 'Autumn leaves and harvest pumpkins outdoors' },
  { slug: SLUG_MAP[30], type: 'pexels', id: '7109469', credit: 'SHVETS production / Pexels', alt: 'Clean laptop screen without distracting pop-ups' },
  { slug: SLUG_MAP[31], type: 'pexels', id: '1024311', credit: 'cottonbro studio / Pexels', alt: 'Hands on keyboard playing a casual browser game' },
  { slug: SLUG_MAP[32], type: 'pexels', id: '574071', credit: 'cottonbro studio / Pexels', alt: 'Lightbulb idea moment while playing a puzzle' },
  { slug: SLUG_MAP[33], type: 'unsplash', id: '1454165804606-c3d57bc86b40', credit: 'Scott Graham / Unsplash', alt: 'Difficulty levels listed on a notepad' },
  { slug: SLUG_MAP[34], type: 'pexels', id: '3945689', credit: 'cottonbro studio / Pexels', alt: 'Game inventory items laid out on a desk' },
  { slug: SLUG_MAP[35], type: 'pexels', id: '607812', credit: 'Lisa Fotios / Pexels', alt: 'Thumb tapping a smartphone touchscreen' },
  { slug: SLUG_MAP[36], type: 'pexels', id: '3165335', credit: 'MART PRODUCTION / Pexels', alt: 'Score screen on a mobile casual game' },
  { slug: SLUG_MAP[37], type: 'unsplash', id: '1555066931-4365d14bab8c', credit: 'Markus Spiske / Unsplash', alt: 'Settings panel on a laptop screen' },
  { slug: SLUG_MAP[38], type: 'pexels', id: '7772574', credit: 'cottonbro studio / Pexels', alt: 'Hands moving quickly on a game controller' },
  { slug: SLUG_MAP[39], type: 'unsplash', id: '1552664730-d307ca884978', credit: 'Campaign Creators / Unsplash', alt: 'Three-star rating concept on sticky notes' },
  { slug: SLUG_MAP[40], type: 'pexels', id: '325229', credit: 'Pixabay / Pexels', alt: 'Wi-Fi router and stable home network setup' },
]

const U = (photoId) =>
  `https://images.unsplash.com/photo-${photoId}?auto=format&fit=crop&w=800&q=80`
const P = (id) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=800&h=450&fit=crop`

function coverUrl(c) {
  return c.type === 'pexels' ? P(c.id) : U(c.id)
}

function toImportName(slug) {
  return slug.replace(/-([a-z0-9])/g, (_, c) => c.toUpperCase())
}

function unescapeMd(s) {
  return s.replace(/\\([.()&\-])/g, '$1')
}

function humanize(text) {
  let t = unescapeMd(text)
  t = t.replace(/funme\.games/gi, 'Nextupdates Games')
  t = t.replace(/\bperfectly\b/gi, 'well')
  t = t.replace(/\bgreatly\b/gi, 'a lot')
  t = t.replace(/\beasily\b/gi, '')
  t = t.replace(/\bsmoothly\b/gi, '')
  t = t.replace(/\bobviously\b/gi, '')
  t = t.replace(/\beffortlessly\b/gi, 'without much hassle')
  t = t.replace(/\bcomprehensively\b/gi, '')
  t = t.replace(/It is worth noting that /gi, '')
  t = t.replace(/It is worth emphasizing that /gi, '')
  t = t.replace(/To sum up, /gi, '')
  t = t.replace(/Furthermore, /gi, '')
  t = t.replace(/Apart from /gi, 'Besides ')
  t = t.replace(/In terms of /gi, 'For ')
  t = t.replace(/Players can /g, 'You can ')
  t = t.replace(/Players should /g, 'You should ')
  t = t.replace(/Players need /g, 'You need ')
  t = t.replace(/Most players /g, 'Most people ')
  t = t.replace(/Most novice players /g, 'If you are new, ')
  t = t.replace(/  +/g, ' ')
  t = t.replace(/ ,/g, ',')
  t = t.replace(/\s+\./g, '.')
  return t.trim()
}

function splitSentences(text) {
  return text
    .replace(/([.!?])\s+(?=[A-Z])/g, '$1|')
    .split('|')
    .map((s) => s.trim())
    .filter(Boolean)
}

function chunk(arr, n) {
  const size = Math.ceil(arr.length / n)
  const out = []
  for (let i = 0; i < arr.length; i += size) out.push(arr.slice(i, i + size))
  while (out.length < n) out.push([])
  return out.slice(0, n)
}

function makeExcerpt(title, body) {
  const s = humanize(body).slice(0, 155)
  const cut = s.lastIndexOf(' ')
  return (cut > 80 ? s.slice(0, cut) : s).replace(/[.,;:]$/, '') + '…'
}

function sectionHeadings(title, index) {
  const defaults = [
    'Why this matters',
    'How it works on Nextupdates Games',
    'Practical steps',
    'Extra tips worth knowing',
  ]
  if (index <= 10) return defaults
  if (index <= 20) return ['Core skill', 'Step-by-step method', 'What to avoid', 'Level-up tricks']
  if (index <= 30) return ['When to play these', 'What to pick', 'How to pace a session', 'Seasonal fit']
  return ['The habit trap', 'What actually slows you down', 'Fixes that stick', 'Better defaults']
}

function buildFaq(title, index) {
  const faqs = {
    1: [
      ['Does dark mode apply inside every game?', 'Homepage dimming and in-game UI tweaks are separate. Check both if you play past bedtime.'],
      ['Can I schedule automatic switching?', 'Use the timed toggle in settings if your account shows it; otherwise switch manually with the moon icon.'],
      ['Is dark mode enough for eye comfort?', 'Lower brightness and take breaks too. The theme helps, but it is not a full substitute for rest.'],
    ],
    11: [
      ['Do combos need special blocks?', 'Chains work with normal matches when you set up falling lanes. Special tiles just speed things up.'],
      ['When should I save rainbow tiles?', 'Spend them on cluttered boards or when you are one move away from a level goal.'],
      ['Are limited-move stages different?', 'Yes. Bank moves for the last third of the board instead of clearing small clusters early.'],
    ],
    21: [
      ['Are spring picks slower paced?', 'Most are. They favor gentle visuals over speed-run pressure.'],
      ['Good for kids?', 'Yes, if you stick to puzzle and garden titles without loud ad breaks.'],
      ['Phone or desktop?', 'Either works. Portrait puzzles feel natural on phones; wider jigsaws fit desktop.'],
    ],
    31: [
      ['How fast can habits improve scores?', 'A week of deliberate play is enough to notice fewer mis-taps and shorter clears.'],
      ['Which habit hurts most?', 'Random rhythm changes break combos more than slow speed does.'],
      ['Do hints count as a bad habit?', 'Leaning on full hints early will stall your pattern memory. Use partial clues first.'],
    ],
  }
  const defaults = [
    ['Does this apply site-wide?', 'Most tips here match how nextupdates.org works today. Game-specific quirks are noted on detail pages.'],
    ['Can I undo a setting change?', 'Profile and browser settings can usually be reversed. Deleted history cannot.'],
    ['Where do I find related games?', 'Browse by tag on the homepage or open the Articles hub for more guides.'],
  ]
  return (faqs[index] || defaults).map(([q, a]) => `${q} ${a}`)
}

function commonMistakes(title, index) {
  const base = [
    `Treating every mini-game like a native app with offline saves. Browser tabs reset more often than you expect.`,
    `Ignoring the detail page before fullscreen on mobile. Orientation and controls vary more than the thumbnail suggests.`,
    `Skipping a quick mute check in shared spaces. Visual-only play is safer in offices and classrooms.`,
    `Bookmarking ten games and playing none. Two saved links you actually open beat a long list you forget.`,
  ]
  if (index <= 10) {
    base.unshift(`Looking for account features in the wrong menu. Start from the homepage footer or profile icon.`)
  }
  if (index >= 31) {
    return [
      `Blaming lag when the real issue is tap posture or network switching mid-round.`,
      `Chasing speed before you understand the level layout. Accuracy first, pace second.`,
      `Using hints on the first attempt every time. You will not build pattern memory that way.`,
      `Replaying one stage for an hour when new levels pay more total score.`,
    ]
  }
  return base
}

function expandArticle({ num, title, body }) {
  const slug = SLUG_MAP[num]
  const clean = humanize(body)
  const sentences = splitSentences(clean)
  const parts = chunk(sentences, 4)
  const headings = sectionHeadings(title, num)

  const sections = headings.map((heading, i) => ({
    heading,
    paragraphs: parts[i].length
      ? parts[i]
      : [`See the steps above and try one title from the matching category on nextupdates.org.`],
  }))

  sections.push({
    heading: 'Common mistakes',
    paragraphs: commonMistakes(title, num),
  })

  sections.push({
    heading: 'Try it on Nextupdates Games today',
    paragraphs: [
      `Open nextupdates.org and browse the category that fits this guide. Ten minutes of sampling beats reading another roundup.`,
      `Detail pages include control hints and preview clips. Use them before fullscreen on a phone.`,
      `If one embed stutters, close extra tabs and retry. If it still fails, switch to another title in the same row.`,
      `Bookmark two favorites plus this article. Return when you want a reset on what to play next.`,
    ],
  })

  sections.push({
    heading: 'FAQ',
    paragraphs: [`Quick answers before you close the tab.`],
    list: buildFaq(title, num),
  })

  const pubDate = dateForIndex(num)

  return {
    slug,
    title: humanize(title)
      .replace(/Super High Scores/i, 'Higher Scores')
      .replace(/Top Spring/, 'Spring')
      .replace(/Top Autumn/, 'Autumn')
      .replace(/Top Cozy/, 'Cozy')
      .replace(/Best Quick/, 'Quick')
      .replace(/Best High-Concentration/, 'High-Concentration')
      .replace(/Best Games for/, 'Games for')
      .replace(/Best Summer/, 'Summer')
      .replace(/Exciting Action/, 'Light Action'),
    excerpt: makeExcerpt(title, body),
    publishedAt: pubDate,
    updatedAt: pubDate,
    featured: FEATURED_SLUGS.has(slug),
    sections,
  }
}

function dateForIndex(n) {
  const start = new Date('2026-04-01T12:00:00Z')
  start.setDate(start.getDate() + (n - 1) * 2)
  const iso = start.toISOString().slice(0, 10)
  return iso > TODAY ? TODAY : iso
}

function parseMd(raw) {
  const articles = []
  const blocks = raw.split(/^### /m).slice(1)
  for (const block of blocks) {
    const titleLine = block.split('\n')[0]
    const m = titleLine.match(/^(\d+)\\. (.+)/)
    if (!m) continue
    const num = Number(m[1])
    const title = m[2].trim()
    const bodyMatch = block.match(/\n\n([\s\S]+?)\n\n\*Word count/)
    if (!bodyMatch) continue
    articles.push({ num, title, body: bodyMatch[1].replace(/\n/g, ' ').trim() })
  }
  return articles.sort((a, b) => a.num - b.num)
}

function escJs(s) {
  return s.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$/g, '\\$')
}

function renderArticleFile(article) {
  const sectionsStr = article.sections
    .map((sec) => {
      const paras = sec.paragraphs.map((p) => `        \`${escJs(p)}\`,`).join('\n')
      const list = sec.list
        ? `\n      list: [\n${sec.list.map((i) => `        \`${escJs(i)}\`,`).join('\n')}\n      ],`
        : ''
      return `    {
      heading: \`${escJs(sec.heading)}\`,
      paragraphs: [
${paras}
      ],${list}
    }`
    })
    .join(',\n')

  return `import { ARTICLE_AUTHOR, ARTICLE_EDITORIAL_NOTE } from './shared.js'

export default {
  slug: '${article.slug}',
  title: \`${escJs(article.title)}\`,
  excerpt:
    \`${escJs(article.excerpt)}\`,
  author: ARTICLE_AUTHOR,
  publishedAt: '${article.publishedAt}',
  updatedAt: '${article.updatedAt}',
  featured: ${article.featured},
  sections: [
${sectionsStr}
  ],
  editorialNote: ARTICLE_EDITORIAL_NOTE,
}
`
}

function renderIndex(articles) {
  const imports = articles
    .map((a) => `import ${toImportName(a.slug)} from './${a.slug}.js'`)
    .join('\n')
  const entries = articles.map((a) => `  ${toImportName(a.slug)},`).join('\n')
  return `${imports}
import { applyArticleMedia } from './media.js'
import { getArticleCategoryId } from './categories.js'

const articles = [
${entries}
].map((article) => ({
  ...applyArticleMedia(article),
  category: getArticleCategoryId(article.slug),
}))

export default articles
`
}

function renderCategories(articles) {
  const entries = articles.map((a) => `  '${a.slug}': 'guides',`).join('\n')
  return `/** Editorial categories for filters, related articles, and badges. */
export const ARTICLE_CATEGORIES = [
  { id: 'guides', label: 'Guides & How-To' },
  { id: 'industry', label: 'Industry & Trends' },
  { id: 'reviews', label: 'Reviews & Stories' },
]

/** @type {Record<string, string>} */
export const ARTICLE_CATEGORY_BY_SLUG = {
${entries}
}

/**
 * @param {string} slug
 * @returns {string}
 */
export function getArticleCategoryId(slug) {
  return ARTICLE_CATEGORY_BY_SLUG[slug] || 'guides'
}

/**
 * @param {string} categoryId
 */
export function getArticleCategoryLabel(categoryId) {
  return ARTICLE_CATEGORIES.find((c) => c.id === categoryId)?.label || 'Articles'
}
`
}

function renderMedia(covers) {
  const entries = covers
    .map((c) => {
      const url = coverUrl(c)
      const credit = c.credit.startsWith('Photo:') ? c.credit : `Photo: ${c.credit}`
      return `  '${c.slug}': {
    cover: {
      url: '${url}',
      credit: '${credit}',
      alt: '${escJs(c.alt)}',
    },
  },`
    })
    .join('\n')

  return `/**
 * Article images: thematic stock from Unsplash / Pexels (safe, non-violent).
 */
const U = (photoId) =>
  \`https://images.unsplash.com/photo-\${photoId}?auto=format&fit=crop&w=800&q=80\`

const P = (id) =>
  \`https://images.pexels.com/photos/\${id}/pexels-photo-\${id}.jpeg?auto=compress&cs=tinysrgb&w=800&h=450&fit=crop\`

/** @type {Record<string, { cover: { url: string, credit: string, alt?: string }, sectionImages?: Record<string, { url: string, credit: string, alt?: string }> }>} */
export const ARTICLE_MEDIA = {
${entries}
}

export function sectionHeadingKey(heading) {
  if (!heading) return ''
  return heading
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

/** Merge remote media into an article record. */
export function applyArticleMedia(article) {
  const media = ARTICLE_MEDIA[article.slug]
  if (!media) return article

  const sections = article.sections?.map((section) => {
    const key = sectionHeadingKey(section.heading)
    const img = media.sectionImages?.[key]
    if (!img) return section
    return {
      ...section,
      image: img.url,
      imageAlt: img.alt || section.heading,
      imageCredit: img.credit,
    }
  })

  return {
    ...article,
    coverImage: article.coverImage || media.cover?.url,
    coverCredit: media.cover?.credit,
    coverAlt: media.cover?.alt || article.title,
    sections: sections ?? article.sections,
  }
}
`
}

async function verifyCovers(covers) {
  const results = []
  for (const c of covers) {
    const url = coverUrl(c)
    try {
      const res = await fetch(url, { method: 'HEAD', redirect: 'follow' })
      results.push({ slug: c.slug, url, ok: res.ok, status: res.status })
      if (!res.ok) {
        const getRes = await fetch(url, { redirect: 'follow' })
        results[results.length - 1].ok = getRes.ok
        results[results.length - 1].status = getRes.status
      }
    } catch (e) {
      results.push({ slug: c.slug, url, ok: false, status: String(e) })
    }
  }
  return results
}

function deleteOldArticles(keepSlugs) {
  const keep = new Set([...keepSlugs, 'shared', 'index', 'categories', 'media'])
  for (const f of fs.readdirSync(ARTICLES_DIR)) {
    if (!f.endsWith('.js')) continue
    const base = f.replace(/\.js$/, '')
    if (!keep.has(base)) {
      fs.unlinkSync(path.join(ARTICLES_DIR, f))
      console.log('Deleted', f)
    }
  }
}

async function main() {
  const raw = fs.readFileSync(MD_PATH, 'utf8')
  const parsed = parseMd(raw)
  if (parsed.length !== 40) {
    console.error('Expected 40 articles, got', parsed.length)
    process.exit(1)
  }

  const articles = parsed.map(expandArticle)

  // Verify covers first
  console.log('Verifying 40 cover URLs…')
  let covers = COVERS
  let verification = await verifyCovers(covers)
  const failed = verification.filter((r) => !r.ok)
  if (failed.length) {
    console.error('Failed covers:', failed)
    process.exit(1)
  }
  console.log('All cover URLs OK.')

  deleteOldArticles(articles.map((a) => a.slug))

  for (const article of articles) {
    const file = path.join(ARTICLES_DIR, `${article.slug}.js`)
    fs.writeFileSync(file, renderArticleFile(article))
  }

  fs.writeFileSync(path.join(ARTICLES_DIR, 'index.js'), renderIndex(articles))
  fs.writeFileSync(path.join(ARTICLES_DIR, 'categories.js'), renderCategories(articles))
  fs.writeFileSync(path.join(ARTICLES_DIR, 'media.js'), renderMedia(covers))

  console.log('Wrote', articles.length, 'articles.')
  console.log('Featured:', [...FEATURED_SLUGS].join(', '))
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})
