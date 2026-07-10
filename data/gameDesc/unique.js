import { SITE_DOMAIN, GAME_PLAY_DOMAIN } from '../../src/config/site.js'

/** Per-game slot content (headings assigned in compose.js). */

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

/** @param {string} [tag] */
function parseTags(tag) {
  if (!tag) return []
  return tag
    .split(',')
    .map((t) => t.trim())
    .filter(Boolean)
}

const TAG_BLURBS = {
  Action: 'expect enemy pressure, dodging, and score chasing rather than slow turn-based pacing',
  Adventure: 'stages often hide optional collectibles or alternate routes worth a second run',
  Casual: 'rounds stay short with forgiving restarts when you mis-click',
  Puzzle: 'success comes from planning two or three moves ahead instead of reflex speed',
  Eliminate: 'look for chain reactions and special tiles that clear rows or clusters',
  Shooting: 'positioning matters as much as firing speed when waves get dense',
  Driving: 'lane discipline and braking timing usually beat raw acceleration',
  Clicker: 'rhythmic tapping and upgrade timing create most of your score spikes',
  Agile: 'memorize hazard rhythms after a few failures—the patterns repeat',
  Leisure: 'there is rarely a hard fail state; progress is about completion and vibe',
  Card: 'hand management and when to commit chips matter more than luck alone',
  Sports: 'aim, power, and release timing decide whether shots curve into the goal',
  Car: 'vehicle handling and obstacle spacing define how far you can push a run',
  HOT: 'this title is featured because it loads quickly and reads well on first launch',
  hotPage: 'popular with returning players who want a familiar loop with fresh daily scores',
}

/**
 * @param {object} game
 * @returns {Record<string, string | string[]>}
 */
export function uniqueSlotsForGame(game) {
  const name = game.name || 'This title'
  const type = game.type || 'Casual'
  const tags = parseTags(game.tag)
  const seed = hashString(game.src || name)
  const primaryTags = tags.filter((t) => t !== type && t !== 'HOT' && t !== 'hotPage').slice(0, 4)

  const tagNotes = primaryTags
    .map((t) => {
      const blurb = TAG_BLURBS[t]
      return blurb ? `${t}: ${blurb}.` : null
    })
    .filter(Boolean)

  const tagFocus =
    tagNotes.length > 0
      ? [
          `Beyond the core ${type.toLowerCase()} loop, ${name} leans on ${primaryTags.join(', ')}. ${tagNotes[0]}${tagNotes[1] ? ` ${tagNotes[1]}` : ''}`,
          primaryTags.length > 2
            ? `When browsing similar games, compare how ${name} handles ${primaryTags[2].toLowerCase()} mechanics versus other titles in the same row on Nextupdates Games.`
            : null,
        ].filter(Boolean)
      : [
          `${name} is listed under ${type} on Nextupdates Games. Use the category filters if you want more games with the same pace and control scheme.`,
        ]

  const tipVariants = [
    `Spend the first minute in ${name} watching how the fail state triggers—many HTML5 builds introduce a timer, lives counter, or board lock only after the tutorial screen.`,
    `If ${name} feels stiff on mobile, rotate to landscape when the play screen suggests it; shooters and racers often assume extra horizontal space for thumbs.`,
    `Mute browser tabs you are not using while playing ${name}; audio stutter sometimes comes from background tabs competing for the same device speakers.`,
    `After a good run in ${name}, screenshot your score before refreshing—some embeds reset local progress when the iframe reloads.`,
    `When ${name} loads a black canvas, wait eight to ten seconds on slower networks before quitting; asset bundles often stream after the shell appears.`,
    `Try ${name} with hardware acceleration enabled in your browser settings if animation drops frames; WebGL titles benefit more than pure DOM puzzles.`,
  ]

  const metaParts = []
  if (game.Developer) metaParts.push(`Developer credit in-game: ${game.Developer}.`)
  if (game.Rating && game.Votes) {
    metaParts.push(
      `Community snapshot shown on the card: ${game.Rating} stars from roughly ${game.Votes} votes—treat it as social proof, not a guarantee you will match that difficulty curve.`,
    )
  } else if (game.Rating) {
    metaParts.push(`Listed rating: ${game.Rating}—useful as a quick quality signal before you commit to a longer session.`)
  }
  if (game.Technology) metaParts.push(`Runs as ${game.Technology}; keep your browser updated for the best frame rate.`)
  if (game.Platforms) metaParts.push(`Supported environments: ${game.Platforms}.`)
  if (game.Released || game.LastUpdated) {
    metaParts.push(`Build information on file: ${game.LastUpdated || game.Released}.`)
  }

  const meta =
    metaParts.length > 0
      ? metaParts
      : [
          `${name} is served as a browser embed on Nextupdates Games; no local install is required, and you can return to the overview page anytime without losing site navigation.`,
        ]

  const site = [
    pick(
      [
        `Open ${name} from its card preview, read this overview, then tap Play to launch the full embed. Related and recommended titles sit below if you want a second ${type.toLowerCase()} game in the same sitting.`,
        `You found ${name} through our free catalog—use the side menu or search if you want to jump to another genre after this session. Cookie and ad settings are available in the site footer before you start play.`,
        `This page is the canonical ${name} detail URL on Nextupdates Games: share it with friends, or use the back control to return to your previous category without reloading the whole home grid.`,
      ],
      seed,
    ),
  ]

  const hookVariants = [
    `If you only have a few minutes, ${name} is a worthwhile ${type.toLowerCase()} stop on Nextupdates Games—load it from the card, skim this page, then hit Play when you are ready.`,
    `${name} lands in our ${type} aisle with tags like ${primaryTags.slice(0, 3).join(', ') || type}; treat this write-up as a preview before you commit to a longer run.`,
    `Looking for something playable without a download? ${name} opens in the browser and pairs well with the related titles we list at the bottom of this page.`,
    `We keep ${name} in the catalog because it starts quickly and explains itself on the first screen—read on for controls, pacing, and who it suits best.`,
  ]

  const supplementVariants = [
    `${name} loads in an iframe on ${SITE_DOMAIN}, so allow a few seconds for assets on first launch and use the back button on this page if you want to pick another ${type.toLowerCase()} title.`,
    `Scores and unlock pacing in ${name} follow the embedded build you launch from Nextupdates Games—if progress seems reset, avoid refreshing the iframe unless you are okay losing the current run.`,
    `We refresh catalog copy when mechanics or tags change; if ${name} feels different from this text, the in-game tutorial is the final authority for controls and win conditions.`,
  ]

  return {
    hook: [pick(hookVariants, seed)],
    tagFocus,
    tips: [pick(tipVariants, seed)],
    meta,
    site,
    supplement: [pick(supplementVariants, seed + 3)],
  }
}
