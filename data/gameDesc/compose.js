import { descHtmlBlocks, htmlToDescSlots } from './format.js'
import { pickLayoutForGame, formatLayoutHeading } from './layouts.js'

export const COMPOSE_MARKER = '<!--llgame-desc-v3-->'

/** Slots appended after the per-game layout when content exists. */
const TRAILING_SEQUENCE = [
  { slot: 'editorial', heading: 'Our Take' },
  { slot: 'catalogNote', heading: 'Before You Play' },
]

/** @param {string} s */
function hashString(s) {
  let h = 2166136261
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return h >>> 0
}

/**
 * @param {readonly string[]} headings
 * @param {number} seed
 * @param {number} stepIndex
 * @param {string} name
 */
function pickHeading(headings, seed, stepIndex, name) {
  const template = headings[(seed + stepIndex) % headings.length]
  return formatLayoutHeading(template, name)
}

/**
 * @param {Record<string, string | string[] | undefined>} slots
 * @param {object} game
 */
export function composeGameDesc(game, slots) {
  const name = game?.name || 'This game'
  const layout = pickLayoutForGame(game)
  const seed = hashString(game?.src || name)
  const blocks = []
  const usedSlots = new Set()

  for (let i = 0; i < layout.sequence.length; i++) {
    const step = layout.sequence[i]
    const body = slots[step.slot]
    if (!body || (Array.isArray(body) && body.length === 0)) continue
    usedSlots.add(step.slot)
    blocks.push({
      heading: pickHeading(step.headings, seed, i, name),
      paragraphs: body,
    })
  }

  for (const step of TRAILING_SEQUENCE) {
    if (usedSlots.has(step.slot)) continue
    const body = slots[step.slot]
    if (!body || (Array.isArray(body) && body.length === 0)) continue
    blocks.push({ heading: step.heading, paragraphs: body })
  }

  return `${COMPOSE_MARKER}${descHtmlBlocks(blocks)}`
}

/**
 * Append extra slot content without reshuffling existing HTML.
 * @param {string} html
 * @param {Record<string, string | string[] | undefined>} slots
 * @param {object} game
 */
export function appendDescSlots(html, slots, game = {}) {
  const extra = composeGameDesc(game, slots).replace(COMPOSE_MARKER, '')
  if (!extra) return html
  return `${html}${extra}`
}

/**
 * Parse legacy HTML (overrides or old templates) into slot map.
 * @param {string} html
 */
export function slotsFromDescHtml(html) {
  return htmlToDescSlots(html)
}

/** @param {string} html */
export function isComposedDesc(html) {
  return Boolean(html && html.includes(COMPOSE_MARKER))
}
