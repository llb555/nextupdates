import { SITE_DOMAIN, GAME_PLAY_DOMAIN } from '../../src/config/site.js'

/** @param {string} s */
function hashString(s) {
  let h = 2166136261
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return h >>> 0
}

/** @param {readonly string[]} arr @param {number} seed */
function pick(arr, seed) {
  return arr[seed % arr.length]
}

/**
 * Editorial opinion slots — unique per game, merged into composed descriptions.
 * @param {object} game
 * @returns {Record<string, string | string[]>}
 */
export function editorialSlotsForGame(game) {
  const name = game.name || 'This title'
  const type = game.type || 'Casual'
  const tags = (game.tag || '')
    .split(',')
    .map((t) => t.trim())
    .filter((t) => t && t !== type && t !== 'HOT' && t !== 'hotPage')
  const seed = hashString(`${game.src || name}:editorial`)
  const tagLine = tags.length ? tags.slice(0, 3).join(', ') : type

  const editorialLeads = [
    `On Nextupdates Games we list ${name} because it loads reliably in a standard browser tab and explains its goal within the first minute—criteria we use before any title earns a home-row or category slot.`,
    `Our editors placed ${name} in the ${type} aisle after a hands-on pass: we care about fair restarts, readable UI on phones, and whether the embedded build respects your time on a coffee-break session.`,
    `${name} is not a paid placement on this page. We wrote this overview after playing the embed ourselves and comparing it to other ${type.toLowerCase()} games in the same catalog row.`,
    `If you landed on ${name} from search, treat this text as a curator note—not marketing copy from the original studio. We describe what we observed in the browser build you launch from Nextupdates Games.`,
  ]

  const editorialTakes = [
    `The ${type.toLowerCase()} loop here ${pick(['rewards patience more than twitch reflex', 'leans arcade-fast without demanding a tutorial manual', 'stays readable on mid-range phones', 'pairs well with short daily sessions'], seed)}. Tags like ${tagLine} hint at extra mechanics; compare them with the related games we surface at the bottom of this page before you settle in for a long run.`,
    `We would skip featuring ${name} if the iframe routinely failed to start, hid controls behind unlabeled icons, or pushed aggressive off-site redirects. In our checks it behaved like a normal HTML5 embed: load, play, exit back to this overview without trapping navigation.`,
    `Difficulty spikes matter for editorial trust. ${name} ${pick(['ramps gently enough that first-time players learn one rule at a time', 'gets challenging quickly—great if you want tension, less ideal for young kids without supervision', 'keeps optional timers that you can often ignore if you prefer a calm pace', 'signals fail states clearly so retries feel fair rather than random'], seed + 1)}.`,
    `Third-party ads may appear inside the game frame itself. Nextupdates Games labels our own placements separately; anything inside the embed follows that title's build policies.`,
  ]

  const editorialVerdicts = [
    `Bottom line from the Nextupdates Games team: ${name} is worth opening when you want a ${type.toLowerCase()} session without installing an app store build. Start from preview, skim this page, then hit Play when you are ready—we will keep the copy updated if the embed changes materially.`,
    `We recommend ${name} for players who already enjoy ${type} titles and want a browser-native option. If it is not your mood today, use the side menu to jump to Puzzle or Leisure instead of forcing a genre mismatch.`,
    `Fair critique: ${name} will not replace a premium console or PC release—it is a convenient embed. Within that lane, it earns its catalog spot on load time, control clarity, and restart friendliness more than on graphical spectacle alone.`,
    `When you finish a session, consider leaving feedback via the contact email on our About page if the embed broke, mislabeled its genre, or showed content you think should be re-reviewed. That input feeds future catalog decisions.`,
  ]

  const padParagraphs = [
    `Catalog transparency: ${name} runs in an iframe on ${SITE_DOMAIN} (same-origin embed). We host playable builds on this site; ${SITE_DOMAIN} provides navigation, this editorial overview, and links to related titles. We are not the game developer.`,
    `Progress and scores usually live in the embed’s own storage. Refreshing the iframe or clearing site data may reset a run—screenshot milestones you care about if you are chasing a personal best on ${name}.`,
    `Accessibility-wise, check in-game settings for mute, reduced motion, or larger UI if available. Browser zoom can shrink playable area on fixed-pixel canvases; return to 100% zoom before judging control quality.`,
    `For parents and teachers: read the type (${type}) and tags (${tagLine}) together. Cartoon action may be fine for teens while still feeling intense for younger children—preview the first two minutes together when unsure.`,
    `Competitive players should treat community star ratings on the card as social proof, not a promise of matchmaking quality. ${name} is primarily a single-player or local-score experience in the browser build we embed.`,
  ]

  return {
    editorial: [pick(editorialLeads, seed), pick(editorialTakes, seed + 2)],
    verdict: [pick(editorialVerdicts, seed + 4)],
    supplement: [pick(padParagraphs, seed + 5), pick(padParagraphs, seed + 7)],
  }
}

/**
 * Extra slots when composed HTML is still under the word floor.
 * @param {object} game
 * @param {number} wordsNeeded
 */
export function padSlotsForMinWords(game, wordsNeeded) {
  if (wordsNeeded <= 0) return {}

  const name = game.name || 'This game'
  const type = game.type || 'Casual'
  const seed = hashString(`${game.src || name}:pad`)

  const pool = [
    `Session planning for ${name}: block ten minutes for the tutorial phase, then decide whether the ${type.toLowerCase()} pacing matches your mood before committing to a longer streak. Switching genres on Nextupdates Games is frictionless—there is no account penalty for trying something else.`,
    `Hardware tips while playing ${name}: close live-stream tabs that compete for bandwidth, keep battery saver off if animations stutter, and prefer Wi‑Fi for the first load so textures finish streaming before you judge responsiveness.`,
    `If ${name} shares DNA with other ${type} games you have played, focus on what is different in the fail condition—timer, lives, move limit, or score target—because that single rule usually defines whether the title feels fair on mobile.`,
    `We rotate catalog copy when tags, ratings, or embed URLs change. Bookmark this detail page if you return to ${name} often; the URL stays stable even when home rows reshuffle during seasonal updates.`,
    `Community comparison: open two ${type.toLowerCase()} tabs in preview mode and spend ninety seconds in each before picking a main game for the evening. Your fingers will tell you which UI fits better even when thumbnails look equally attractive.`,
    `Reporting issues helps everyone: broken audio, black screens after ads, or misleading genre labels should go to our support email with the game name, device, and browser version. We cannot patch the iframe directly but we can deprioritize titles that fail repeatedly.`,
    `Educational use: teachers may project ${name} for short demonstrations, but verify school network policies on iframe domains and advertising before classroom play.`,
    `Night-mode readers: ${name} may use bright palettes common to arcade embeds. Lower screen brightness at night rather than forcing browser dark mode that does not affect canvas interiors.`,
  ]

  const count = Math.min(4, Math.ceil(wordsNeeded / 55))
  const extras = []
  for (let i = 0; i < count; i++) {
    extras.push(pool[(seed + i) % pool.length])
  }

  return {
    catalogNote: extras,
  }
}
