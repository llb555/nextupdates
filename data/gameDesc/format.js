/**
 * @param {string} text
 */
export function plainDescWords(text) {
  if (!text) return 0
  return text
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .split(' ')
    .filter(Boolean).length
}

/** @param {string | string[] | undefined} body */
function sectionParagraphs(body) {
  if (!body) return []
  const parts = Array.isArray(body) ? body : [body]
  return parts.filter((p) => typeof p === 'string' && p.trim())
}

/** @typedef {{ heading: string, paragraphs: string | string[] }} DescBlock */

/**
 * Build HTML from ordered blocks (headings vary per game).
 * @param {DescBlock[]} blocks
 */
export function descHtmlBlocks(blocks) {
  return blocks
    .filter((b) => sectionParagraphs(b.paragraphs).length)
    .map((b) => {
      const paragraphs = sectionParagraphs(b.paragraphs)
        .map((p) => `<p>${p}</p>`)
        .join('')
      return `<h3 class='mb-2'>${b.heading}</h3>${paragraphs}`
    })
    .join('')
}

/** Maps normalized h3 labels → slot keys when parsing legacy HTML. */
const HEADING_SLOT_MAP = {
  'game overview': 'overview',
  'how to play': 'gameplay',
  controls: 'controls',
  "who it's for": 'audience',
  'who its for': 'audience',
  highlights: 'features',
  'bottom line': 'verdict',
  'what to expect': 'tagFocus',
  'details & compatibility': 'meta',
  'play on site': 'site',
  'details compatibility': 'meta',
  'our take': 'editorial',
  'editorial note': 'editorial',
  'playgoha games review': 'editorial',
  'before you play': 'catalogNote',
}

/**
 * @param {string} html
 * @returns {Record<string, string[]>}
 */
export function htmlToDescSlots(html) {
  if (!html) return {}
  const slots = /** @type {Record<string, string[]>} */ ({})
  const re = /<h3[^>]*>([^<]+)<\/h3>((?:<p>[\s\S]*?<\/p>)*)/gi
  let match
  while ((match = re.exec(html))) {
    const rawHeading = match[1].replace(/&amp;/g, '&').trim()
    const norm = rawHeading.toLowerCase()
    let slot = HEADING_SLOT_MAP[norm]
    if (!slot && norm.startsWith('tips for ')) slot = 'tips'
    if (!slot) slot = `extra_${norm.replace(/[^a-z0-9]+/g, '_').slice(0, 40)}`

    const paragraphs = []
    const pRe = /<p>([\s\S]*?)<\/p>/gi
    let pm
    while ((pm = pRe.exec(match[2]))) {
      const text = pm[1].replace(/&amp;/g, '&').trim()
      if (text) paragraphs.push(text)
    }
    if (paragraphs.length) {
      slots[slot] = slots[slot] ? [...slots[slot], ...paragraphs] : paragraphs
    }
  }
  return slots
}

/**
 * @param {Record<string, string | string[] | undefined>} sections
 * @param {Array<[string, string | string[] | undefined]>} [extraOrder] append headings after defaults
 */
export function descHtml(sections, extraOrder = []) {
  const order = [
    ['Game Overview', sections.overview],
    ['How to Play', sections.gameplay],
    ['Controls', sections.controls],
    ['Who It\'s For', sections.audience],
    ['Highlights', sections.features],
    ['Bottom Line', sections.verdict],
    ...extraOrder,
  ]
  return descHtmlBlocks(
    order
      .filter(([, body]) => sectionParagraphs(body).length)
      .map(([heading, body]) => ({ heading, paragraphs: body })),
  )
}

/** @param {string} [desc] @param {number} [minWords] */
export function isThinDesc(desc, minWords = 300) {
  return plainDescWords(desc) < minWords
}

const GENERIC_MARKERS = [
  'Jumping into',
  'felt fresh-it',
  'every level threw something different',
  'Playing ',
  ' was a nice surprise',
  'I gave ',
  ' a shot and it turned out',
  "<h3 class='mb-3'>Description</h3>",
  'Dive into ',
  ' a Shooting game where every session feels fresh',
]

/** True when `desc` is an auto-generated placeholder. */
export function isGenericDesc(desc) {
  if (!desc || typeof desc !== 'string') return true
  if (GENERIC_MARKERS.some((m) => desc.includes(m))) return true
  // Plain paragraph dumps without our structured sections
  if (desc.includes('<!--llgame-desc-v3-->')) return false
  if (!desc.includes('Game Overview') && !desc.includes('How to Play')) {
    const slotCount = Object.keys(htmlToDescSlots(desc)).length
    if (slotCount < 3) return true
  }
  return false
}
