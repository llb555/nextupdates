/** Editorial categories for filters, related articles, and badges. */
export const ARTICLE_CATEGORIES = [
  { id: 'guides', label: 'Guides & How-To' },
  { id: 'industry', label: 'Industry & Trends' },
  { id: 'reviews', label: 'Reviews & Stories' },
]

/** @type {Record<string, string>} */
export const ARTICLE_CATEGORY_BY_SLUG = {
  "action-games-cheer-up-low-mood": "guides",
  "autumn-harvest-themed-games": "guides",
  "backlog-anxiety-why-is-our-game-library-full": "industry",
  "basketball-shooting-fixed-angle-guide": "guides",
  "billiards-cue-force-angle-calculation": "guides",
  "blindly-using-game-hints-harms-skill": "guides",
  "block-unwanted-game-recommendations": "guides",
  "browser-background-play-idle-games": "guides",
  "car-parking-reversing-positioning": "guides",
  "change-nickname-avatar-free": "guides",
  "common-wrong-habits-slow-clearance": "guides",
  "cozy-weekend-indoor-stay-home-games": "guides",
  "digital-legacy-where-will-your-steam-inventory": "industry",
  "enable-dark-mode-protect-eyes-night": "guides",
  "from-souls-like-to-metroidvania": "industry",
  "fruit-cutting-combo-bomb-avoidance": "guides",
  "game-difficulty-misjudgments-new-players": "guides",
  "game-rewards-fail-to-arrive": "guides",
  "game-star-rating-perfect-operation-myth": "guides",
  "game-tags-accurate-search-skills": "guides",
  "games-and-mental-health-when-my-therapist-recommends": "reviews",
  "historical-game-records-replay-levels": "guides",
  "hoarding-game-props-casual-games": "guides",
  "house-decoration-cost-effective-layout": "guides",
  "ignored-game-settings-affect-scores": "guides",
  "install-a-gaming-pc-in-2025-graphics-cards": "industry",
  "introvert-solitary-leisure-games": "guides",
  "jigsaw-puzzle-fast-sorting-strategy": "guides",
  "kids-focus-concentration-games": "guides",
  "match3-advanced-combo-skills": "guides",
  "more-than-a-game-how-roblox-and-fortnite-become": "industry",
  "network-misoperations-game-disconnection": "guides",
  "nextupdates-editors-choice-how-we-pick-2026-06": "guides",
  "nextupdates-eliminate-row-picks-2026-07": "guides",
  "nextupdates-food-lover-big-battle-2026-06": "reviews",
  "nextupdates-game-cdn-split-2026-06": "industry",
  "nextupdates-golf-garden-calm-2026-06": "reviews",
  "nextupdates-intentional-browser-break-checklist-2026-07": "guides",
  "nextupdates-leisure-evening-calm-2026-07": "guides",
  "nextupdates-note-taking-after-play-2026-07": "guides",
  "nextupdates-shared-tablet-play-2026-07": "guides",
  "quick-2-minute-fragmented-time-games": "guides",
  "replaying-one-level-higher-scores-myth": "guides",
  "report-bug-games-bonus-rewards": "guides",
  "rescue-puzzle-optimal-operation-order": "guides",
  "rushing-operation-speed-more-failures": "guides",
  "skateboard-parkour-stunt-landing-tips": "guides",
  "snake-growth-boundary-collision-avoidance": "guides",
  "spring-green-themed-mini-games": "guides",
  "stress-relief-destruction-games": "guides",
  "summer-cool-blue-toned-mini-games": "guides",
  "web-fullscreen-mode-pros-cons": "guides",
  "weekly-ranking-board-hidden-rules": "guides",
  "wrong-click-postures-mobile-errors": "guides",
  "zero-ad-distraction-free-games": "guides",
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
