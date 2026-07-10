/**
 * Article images: thematic stock from Unsplash / Pexels (safe, non-violent).
 */
const U = (photoId) =>
  `https://images.unsplash.com/photo-${photoId}?auto=format&fit=crop&w=800&q=80`

const P = (id) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=800&h=450&fit=crop`

/** @type {Record<string, { cover: { url: string, credit: string, alt?: string }, sectionImages?: Record<string, { url: string, credit: string, alt?: string }> }>} */
export const ARTICLE_MEDIA = {
  "nextupdates-note-taking-after-play-2026-07": {
    cover: {
      url: "https://images.pexels.com/photos/5905716/pexels-photo-5905716.jpeg?auto=compress&cs=tinysrgb&w=800&h=450&fit=crop",
      credit: "Photo: Pexels",
      alt: "Person writing notes beside a laptop during an online session",
    },
  },
  "nextupdates-intentional-browser-break-checklist-2026-07": {
    cover: {
      url: "https://images.pexels.com/photos/5699456/pexels-photo-5699456.jpeg?auto=compress&cs=tinysrgb&w=800&h=450&fit=crop",
      credit: "Photo: Pexels",
      alt: "Person writing notes on a clipboard in a calm indoor setting",
    },
  },
  "nextupdates-shared-tablet-play-2026-07": {
    cover: {
      url: "https://images.pexels.com/photos/4426198/pexels-photo-4426198.jpeg?auto=compress&cs=tinysrgb&w=800&h=450&fit=crop",
      credit: "Photo: August de Richelieu / Pexels",
      alt: "Family gathered around a tablet together on a couch",
    },
  },
  "nextupdates-eliminate-row-picks-2026-07": {
    cover: {
      url: "https://images.pexels.com/photos/6147357/pexels-photo-6147357.jpeg?auto=compress&cs=tinysrgb&w=800&h=450&fit=crop",
      credit: "Photo: Diva Plavalaguna / Pexels",
      alt: "Several people holding oversized puzzle-piece shapes against the light",
    },
  },
    "nextupdates-leisure-evening-calm-2026-07": {
    cover: {
      url: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=800&h=450&q=80",
      credit: "Photo: Unsplash",
      alt: "Soft evening desk lighting for a low-stimulation browser game session",
    },
  },
    "nextupdates-golf-garden-calm-2026-06": {
    cover: {
      url: "/images/articles/daily-covers-2026-06-30/nextupdates-golf-garden-calm-2026-06.png",
      credit: "Nextupdates Games Editorial Illustration",
      alt: "Stylized calm golf browser session cover illustration for Nextupdates Games",
    },
  },
  "nextupdates-game-cdn-split-2026-06": {
    cover: {
      url: "https://images.pexels.com/photos/208961/pexels-photo-208961.jpeg?auto=compress&cs=tinysrgb&w=800&h=450&fit=crop",
      credit: "Photo: Pexels",
      alt: "Two laptop screens side by side, one showing a portal site and one loading a game",
    },
  },
  "nextupdates-editors-choice-how-we-pick-2026-06": {
    cover: {
      url: "https://images.pexels.com/photos/5054213/pexels-photo-5054213.jpeg?auto=compress&cs=tinysrgb&w=800&h=450&fit=crop",
      credit: "Photo: Pexels",
      alt: "Notebook and laptop used for planning an editorial list",
    },
  },
  "nextupdates-food-lover-big-battle-2026-06": {
    cover: {
      url: "https://images.pexels.com/photos/5198267/pexels-photo-5198267.jpeg?auto=compress&cs=tinysrgb&w=800&h=450&fit=crop",
      credit: "Photo: Ella Olsson / Pexels",
      alt: "Colorful vegetables and bowls on a kitchen counter",
    },
  },
  'digital-legacy-where-will-your-steam-inventory': {
    cover: {
      url: '/images/articles/poster1.png',
      credit: 'Illustration: Nextupdates Games',
      alt: 'Steam game library on a desktop monitor',
    },
  },
  'more-than-a-game-how-roblox-and-fortnite-become': {
    cover: {
      url: '/images/articles/poster2.png',
      credit: 'Illustration: Nextupdates Games',
      alt: 'Teens playing colorful online games together',
    },
  },
  'backlog-anxiety-why-is-our-game-library-full': {
    cover: {
      url: '/images/articles/poster3.png',
      credit: 'Illustration: Nextupdates Games',
      alt: 'Overwhelming grid of unplayed game icons',
    },
  },
  'install-a-gaming-pc-in-2025-graphics-cards': {
    cover: {
      url: '/images/articles/poster4.png',
      credit: 'Illustration: Nextupdates Games',
      alt: 'Gaming PC components laid out for assembly',
    },
  },
  'from-souls-like-to-metroidvania': {
    cover: {
      url: '/images/articles/poster5.png',
      credit: 'Illustration: Nextupdates Games',
      alt: 'Game genre tags on a digital storefront',
    },
  },
  'games-and-mental-health-when-my-therapist-recommends': {
    cover: {
      url: '/images/articles/poster6.png',
      credit: 'Illustration: Nextupdates Games',
      alt: 'Calm single-player game scene on a laptop',
    },
  },
  'enable-dark-mode-protect-eyes-night': {
    cover: {
      url: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=800&q=80',
      credit: 'Photo: Glenn Carstens-Peters / Unsplash',
      alt: 'Person using laptop in dim room with warm screen glow',
    },
  },
  'report-bug-games-bonus-rewards': {
    cover: {
      url: 'https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=800&h=450&fit=crop',
      credit: 'Photo: ThisIsEngineering / Pexels',
      alt: 'Developer reviewing code on screen for bug fixes',
    },
  },
  'weekly-ranking-board-hidden-rules': {
    cover: {
      url: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
      credit: 'Photo: Luke Chesser / Unsplash',
      alt: 'Analytics dashboard with charts and rankings',
    },
  },
  'block-unwanted-game-recommendations': {
    cover: {
      url: 'https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=800&h=450&fit=crop',
      credit: 'Photo: fauxels / Pexels',
      alt: 'Team browsing content on a shared tablet',
    },
  },
  'game-rewards-fail-to-arrive': {
    cover: {
      url: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&w=800&q=80',
      credit: 'Photo: CardMapr.nl / Unsplash',
      alt: 'Mobile phone showing payment or reward confirmation',
    },
  },
  'change-nickname-avatar-free': {
    cover: {
      url: 'https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=800&h=450&fit=crop',
      credit: 'Photo: fauxels / Pexels',
      alt: 'Person customizing profile on a laptop',
    },
  },
  'game-tags-accurate-search-skills': {
    cover: {
      url: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80',
      credit: 'Photo: Carlos Muza / Unsplash',
      alt: 'Search and filter interface on a laptop screen',
    },
  },
  'browser-background-play-idle-games': {
    cover: {
      url: 'https://images.pexels.com/photos/442576/pexels-photo-442576.jpeg?auto=compress&cs=tinysrgb&w=800&h=450&fit=crop',
      credit: 'Photo: Kaboompics.com / Pexels',
      alt: 'Multiple browser tabs open on a desktop monitor',
    },
  },
  'historical-game-records-replay-levels': {
    cover: {
      url: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=800&q=80',
      credit: 'Photo: Florian Olivo / Unsplash',
      alt: 'Gaming keyboard with colorful backlight',
    },
  },
  'web-fullscreen-mode-pros-cons': {
    cover: {
      url: 'https://images.pexels.com/photos/7915257/pexels-photo-7915257.jpeg?auto=compress&cs=tinysrgb&w=800&h=450&fit=crop',
      credit: 'Photo: cottonbro studio / Pexels',
      alt: 'Fullscreen video game on a wide monitor',
    },
  },
  'match3-advanced-combo-skills': {
    cover: {
      url: 'https://images.pexels.com/photos/669996/pexels-photo-669996.jpeg?auto=compress&cs=tinysrgb&w=800&h=450&fit=crop',
      credit: 'Photo: Arvind shakya / Pexels',
      alt: 'Colorful candy match puzzle on a bright background',
    },
  },
  'car-parking-reversing-positioning': {
    cover: {
      url: 'https://images.pexels.com/photos/3802752/pexels-photo-3802752.jpeg?auto=compress&cs=tinysrgb&w=800&h=450&fit=crop',
      credit: 'Photo: Erik Mclean / Pexels',
      alt: 'Top-down view of a car in a parking lot',
    },
  },
  'jigsaw-puzzle-fast-sorting-strategy': {
    cover: {
      url: 'https://images.pexels.com/photos/6620980/pexels-photo-6620980.jpeg?auto=compress&cs=tinysrgb&w=800&h=450&fit=crop',
      credit: 'Photo: cottonbro studio / Pexels',
      alt: 'Jigsaw puzzle pieces spread on a wooden table',
    },
  },
  'basketball-shooting-fixed-angle-guide': {
    cover: {
      url: 'https://images.pexels.com/photos/1752757/pexels-photo-1752757.jpeg?auto=compress&cs=tinysrgb&w=800&h=450&fit=crop',
      credit: 'Photo: David McEachan / Pexels',
      alt: 'Basketball hoop against a blue sky',
    },
  },
  'rescue-puzzle-optimal-operation-order': {
    cover: {
      url: 'https://images.pexels.com/photos/3826670/pexels-photo-3826670.jpeg?auto=compress&cs=tinysrgb&w=800&h=450&fit=crop',
      credit: 'Photo: cottonbro studio / Pexels',
      alt: 'Hands working through a logic puzzle on a desk',
    },
  },
  'skateboard-parkour-stunt-landing-tips': {
    cover: {
      url: 'https://images.pexels.com/photos/1632451/pexels-photo-1632451.jpeg?auto=compress&cs=tinysrgb&w=800&h=450&fit=crop',
      credit: 'Photo: Jeswin Thomas / Pexels',
      alt: 'Skateboard on concrete at a skate park',
    },
  },
  'fruit-cutting-combo-bomb-avoidance': {
    cover: {
      url: 'https://images.pexels.com/photos/1132040/pexels-photo-1132040.jpeg?auto=compress&cs=tinysrgb&w=800&h=450&fit=crop',
      credit: 'Photo: Daria Shevtsova / Pexels',
      alt: 'Fresh sliced fruit on a bright kitchen counter',
    },
  },
  'house-decoration-cost-effective-layout': {
    cover: {
      url: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=800&h=450&fit=crop',
      credit: 'Photo: Max Vakhtbovych / Pexels',
      alt: 'Cozy living room interior with sofa and decor',
    },
  },
  'snake-growth-boundary-collision-avoidance': {
    cover: {
      url: 'https://images.pexels.com/photos/2838784/pexels-photo-2838784.jpeg?auto=compress&cs=tinysrgb&w=800&h=450&fit=crop',
      credit: 'Photo: cottonbro studio / Pexels',
      alt: 'Retro handheld game device on a table',
    },
  },
  'billiards-cue-force-angle-calculation': {
    cover: {
      url: 'https://images.pexels.com/photos/262508/pexels-photo-262508.jpeg?auto=compress&cs=tinysrgb&w=800&h=450&fit=crop',
      credit: 'Photo: Pixabay / Pexels',
      alt: 'Pool table with balls arranged for a shot',
    },
  },
  'spring-green-themed-mini-games': {
    cover: {
      url: 'https://images.pexels.com/photos/1523343/pexels-photo-1523343.jpeg?auto=compress&cs=tinysrgb&w=800&h=450&fit=crop',
      credit: 'Photo: Lisa Fotios / Pexels',
      alt: 'Green spring meadow with soft sunlight',
    },
  },
  'quick-2-minute-fragmented-time-games': {
    cover: {
      url: 'https://images.pexels.com/photos/4056723/pexels-photo-4056723.jpeg?auto=compress&cs=tinysrgb&w=800&h=450&fit=crop',
      credit: 'Photo: Karolina Grabowska / Pexels',
      alt: 'Person checking phone during a short break',
    },
  },
  'cozy-weekend-indoor-stay-home-games': {
    cover: {
      url: 'https://images.pexels.com/photos/4260321/pexels-photo-4260321.jpeg?auto=compress&cs=tinysrgb&w=800&h=450&fit=crop',
      credit: 'Photo: August de Richelieu / Pexels',
      alt: 'Cozy blanket and cushions on a weekend couch',
    },
  },
  'kids-focus-concentration-games': {
    cover: {
      url: 'https://images.pexels.com/photos/8613089/pexels-photo-8613089.jpeg?auto=compress&cs=tinysrgb&w=800&h=450&fit=crop',
      credit: 'Photo: Katerina Holmes / Pexels',
      alt: 'Child concentrating on a puzzle at a table',
    },
  },
  'summer-cool-blue-toned-mini-games': {
    cover: {
      url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80',
      credit: 'Photo: Sean O. / Unsplash',
      alt: 'Blue ocean waves on a sunny summer day',
    },
  },
  'stress-relief-destruction-games': {
    cover: {
      url: 'https://images.pexels.com/photos/3769021/pexels-photo-3769021.jpeg?auto=compress&cs=tinysrgb&w=800&h=450&fit=crop',
      credit: 'Photo: cottonbro studio / Pexels',
      alt: 'Bubble wrap being popped for stress relief',
    },
  },
  'introvert-solitary-leisure-games': {
    cover: {
      url: 'https://images.pexels.com/photos/7688460/pexels-photo-7688460.jpeg?auto=compress&cs=tinysrgb&w=800&h=450&fit=crop',
      credit: 'Photo: cottonbro studio / Pexels',
      alt: 'Quiet solo reading nook by a window',
    },
  },
  'action-games-cheer-up-low-mood': {
    cover: {
      url: 'https://images.pexels.com/photos/4679183/pexels-photo-4679183.jpeg?auto=compress&cs=tinysrgb&w=800&h=450&fit=crop',
      credit: 'Photo: cottonbro studio / Pexels',
      alt: 'Fast-paced arcade-style game on a phone',
    },
  },
  'autumn-harvest-themed-games': {
    cover: {
      url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=800&q=80',
      credit: 'Photo: Timothy Eberly / Unsplash',
      alt: 'Autumn leaves and harvest pumpkins outdoors',
    },
  },
  'zero-ad-distraction-free-games': {
    cover: {
      url: 'https://images.pexels.com/photos/7109469/pexels-photo-7109469.jpeg?auto=compress&cs=tinysrgb&w=800&h=450&fit=crop',
      credit: 'Photo: SHVETS production / Pexels',
      alt: 'Clean laptop screen without distracting pop-ups',
    },
  },
  'common-wrong-habits-slow-clearance': {
    cover: {
      url: 'https://images.pexels.com/photos/1024311/pexels-photo-1024311.jpeg?auto=compress&cs=tinysrgb&w=800&h=450&fit=crop',
      credit: 'Photo: cottonbro studio / Pexels',
      alt: 'Hands on keyboard playing a casual browser game',
    },
  },
  'blindly-using-game-hints-harms-skill': {
    cover: {
      url: 'https://images.pexels.com/photos/574071/pexels-photo-574071.jpeg?auto=compress&cs=tinysrgb&w=800&h=450&fit=crop',
      credit: 'Photo: cottonbro studio / Pexels',
      alt: 'Lightbulb idea moment while playing a puzzle',
    },
  },
  'game-difficulty-misjudgments-new-players': {
    cover: {
      url: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80',
      credit: 'Photo: Scott Graham / Unsplash',
      alt: 'Difficulty levels listed on a notepad',
    },
  },
  'hoarding-game-props-casual-games': {
    cover: {
      url: 'https://images.pexels.com/photos/3945689/pexels-photo-3945689.jpeg?auto=compress&cs=tinysrgb&w=800&h=450&fit=crop',
      credit: 'Photo: cottonbro studio / Pexels',
      alt: 'Game inventory items laid out on a desk',
    },
  },
  'wrong-click-postures-mobile-errors': {
    cover: {
      url: 'https://images.pexels.com/photos/607812/pexels-photo-607812.jpeg?auto=compress&cs=tinysrgb&w=800&h=450&fit=crop',
      credit: 'Photo: Lisa Fotios / Pexels',
      alt: 'Thumb tapping a smartphone touchscreen',
    },
  },
  'replaying-one-level-higher-scores-myth': {
    cover: {
      url: 'https://images.pexels.com/photos/3165335/pexels-photo-3165335.jpeg?auto=compress&cs=tinysrgb&w=800&h=450&fit=crop',
      credit: 'Photo: MART PRODUCTION / Pexels',
      alt: 'Score screen on a mobile casual game',
    },
  },
  'ignored-game-settings-affect-scores': {
    cover: {
      url: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80',
      credit: 'Photo: Markus Spiske / Unsplash',
      alt: 'Settings panel on a laptop screen',
    },
  },
  'rushing-operation-speed-more-failures': {
    cover: {
      url: 'https://images.pexels.com/photos/7772574/pexels-photo-7772574.jpeg?auto=compress&cs=tinysrgb&w=800&h=450&fit=crop',
      credit: 'Photo: cottonbro studio / Pexels',
      alt: 'Hands moving quickly on a game controller',
    },
  },
  'game-star-rating-perfect-operation-myth': {
    cover: {
      url: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=800&q=80',
      credit: 'Photo: Campaign Creators / Unsplash',
      alt: 'Three-star rating concept on sticky notes',
    },
  },
  'network-misoperations-game-disconnection': {
    cover: {
      url: 'https://images.pexels.com/photos/325229/pexels-photo-325229.jpeg?auto=compress&cs=tinysrgb&w=800&h=450&fit=crop',
      credit: 'Photo: Pixabay / Pexels',
      alt: 'Wi-Fi router and stable home network setup',
    },
  },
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
