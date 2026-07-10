import { isGenericDesc, isThinDesc, plainDescWords } from './format.js'
import { contentForType } from './byType.js'
import { DESC_OVERRIDES } from './overrides.js'
import { specificDescForSrc } from './specific.js'
import { uniqueSlotsForGame } from './unique.js'
import { editorialSlotsForGame, padSlotsForMinWords } from './editorial.js'
import {
  COMPOSE_MARKER,
  composeGameDesc,
  slotsFromDescHtml,
} from './compose.js'

/** Minimum substantive words — no filler padding to hit a quota. */
export const MIN_GAME_DESC_WORDS = 80

/**
 * @param {Record<string, string | string[] | undefined>[]} parts
 */
function mergeSlots(...parts) {
  const out = /** @type {Record<string, string[]>} */ ({})
  for (const part of parts) {
    if (!part) continue
    for (const [key, value] of Object.entries(part)) {
      if (!value) continue
      const arr = Array.isArray(value) ? value : [value]
      const clean = arr.filter((p) => typeof p === 'string' && p.trim())
      if (!clean.length) continue
      out[key] = out[key] ? [...out[key], ...clean] : clean
    }
  }
  return out
}

/** @param {string} html */
function normalizeOverrideHtml(html) {
  return html.includes(COMPOSE_MARKER) ? html : `${COMPOSE_MARKER}${html}`
}

/**
 * @param {object} game
 * @param {Record<string, string | string[] | undefined>} baseSlots
 */
function buildGameDesc(game, baseSlots) {
  let slots = mergeSlots(
    baseSlots,
    uniqueSlotsForGame(game),
    editorialSlotsForGame(game),
  )

  let desc = composeGameDesc(game, slots)
  const words = plainDescWords(desc)
  if (words < MIN_GAME_DESC_WORDS) {
    slots = mergeSlots(slots, padSlotsForMinWords(game, MIN_GAME_DESC_WORDS - words))
    desc = composeGameDesc(game, slots)
  }

  return desc
}

/**
 * Replace generic source copy with composed, per-game editorial descriptions.
 * @param {object[]} games
 * @returns {object[]}
 */
export function enrichGameDescriptions(games) {
  return games.map((game) => {
    let baseSlots = {}

    const handWritten = DESC_OVERRIDES[game.src] || specificDescForSrc(game.src)
    if (handWritten) {
      baseSlots = slotsFromDescHtml(normalizeOverrideHtml(handWritten))
    } else if (isGenericDesc(game.desc) || isThinDesc(game.desc, MIN_GAME_DESC_WORDS)) {
      const type = game.type || 'Casual'
      baseSlots = contentForType(type, game.name, game)
    } else {
      baseSlots = slotsFromDescHtml(game.desc)
    }

    return { ...game, desc: buildGameDesc(game, baseSlots) }
  })
}

export { DESC_OVERRIDES } from './overrides.js'
export { SPECIFIC_DESC, specificDescForSrc } from './specific.js'
export { contentForType, descForType } from './byType.js'
export { isGenericDesc, isThinDesc } from './format.js'
export { composeGameDesc, slotsFromDescHtml, COMPOSE_MARKER } from './compose.js'
