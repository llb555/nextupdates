/** Site brand — single source of truth for UI, SEO, and share copy. */
export const SITE_NAME = 'Nextupdates Games'
/** Footer copyright line (matches nextupdates.org). */
export const SITE_COPYRIGHT_BRAND = 'Nextupdates Game'
export const SITE_EDITORIAL_TEAM = 'Nextupdates Editorial Team'
/** Matches `--header-bg` — logo plate is keyed to this in scripts/harmonize-logo-bg.mjs */
export const SITE_NAV_BG = '#0b1020'

export const SITE_LOGO = '/images/logo/logo.png'
/** Favicon / apple-touch — matches nextupdates.org favicon.ico. */
export const SITE_LOGO_ICON = '/favicon.ico'
/** Open Graph — wordmark flattened on nav black. */
export const SITE_LOGO_OG = '/images/logo/logo-og.png'
export const SITE_TAGLINE = 'Free Online Games'
/** Home featured articles block — matches nextupdates.org "Editor's Choice Articles". */
export const HOME_ARTICLES_SECTION_TITLE = "Editor's Choice Articles"
export const HOME_ARTICLES_SECTION_TAGLINE =
  'Hand-picked reads from our team—genre spotlights, session tips, and browser gaming trends worth your time.'
export const SITE_DEFAULT_TITLE = SITE_NAME
export const SITE_DOMAIN = 'nextupdates.org'
export const SITE_URL_DEFAULT = `https://${SITE_DOMAIN}`

export const CONTACT_EMAIL = 'contact@Nextupdatesgames.com'
export const SUPPORT_EMAIL = CONTACT_EMAIL
export const PRIVACY_EMAIL = CONTACT_EMAIL
export const LEGAL_EMAIL = CONTACT_EMAIL

/**
 * Game iframe base URL. Empty string = same-origin (local dev with public/{slug}/).
 * Production: set VITE_GAME_EMBED_BASE=https://games.nextupdates.org in .env.production
 * (see docs/GAME-CDN.md — pack-deploy strips game folders from the main site bundle).
 */
export const GAME_EMBED_DEFAULT = ''
/** Recommended production game host (build via VITE_GAME_EMBED_BASE). */
export const GAME_EMBED_CDN = 'https://games.nextupdates.org'
/** Hostname shown in player-facing copy when embeds are same-origin. */
export const GAME_PLAY_DOMAIN = SITE_DOMAIN
