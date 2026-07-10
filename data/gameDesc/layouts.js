/**
 * Per-game description layouts: different section order and heading labels.
 * @typedef {{ slot: string, headings: string[] }} LayoutStep
 * @typedef {{ id: string, sequence: LayoutStep[] }} DescLayout
 */

/** @type {DescLayout[]} */
export const DESC_LAYOUTS = [
  {
    id: 'story',
    sequence: [
      { slot: 'overview', headings: ['About {name}', 'Introducing {name}', 'What {name} Is'] },
      { slot: 'tagFocus', headings: ['Themes & Tags', 'Flavor of the Game', 'Genre Notes'] },
      { slot: 'gameplay', headings: ['How a Session Plays Out', 'Core Loop', 'Progression'] },
      { slot: 'tips', headings: ['Practical Notes', 'Before You Start', 'Session Advice'] },
      { slot: 'controls', headings: ['Controls', 'Input Guide', 'How to Steer'] },
      { slot: 'features', headings: ['Standout Details', 'Highlights', 'What You Get'] },
      { slot: 'audience', headings: ['Who Will Enjoy It', 'Best For', 'Player Fit'] },
      { slot: 'meta', headings: ['Credits & Tech', 'Behind the Build', 'Compatibility'] },
      { slot: 'site', headings: ['Play on Nextupdates Games', 'Start Here', 'From This Page'] },
      { slot: 'verdict', headings: ["Editor's Take", 'Our Verdict', 'Final Word'] },
      { slot: 'supplement', headings: ['More About {name}', 'Extra Context', 'Keep in Mind'] },
    ],
  },
  {
    id: 'guide',
    sequence: [
      { slot: 'overview', headings: ['Quick Intro', 'At a Glance', '{name} — Snapshot'] },
      { slot: 'gameplay', headings: ['Goals & Rules', 'How You Win', 'Session Flow'] },
      { slot: 'controls', headings: ['Controls Cheat Sheet', 'Inputs', 'On Screen Controls'] },
      { slot: 'tips', headings: ['Tips & Tricks', 'Try This First', 'Helpful Hints'] },
      { slot: 'features', headings: ['Why It Stands Out', 'Notable Features', 'Key Points'] },
      { slot: 'tagFocus', headings: ['Tags & Category', 'How We Classify It', 'Related Themes'] },
      { slot: 'audience', headings: ['Ideal Player', 'Who Should Play', 'Audience'] },
      { slot: 'verdict', headings: ['Bottom Line', 'Summary', 'Wrap-Up'] },
      { slot: 'meta', headings: ['Technical Notes', 'Specs', 'Release Info'] },
      { slot: 'site', headings: ['Finding {name} on Nextupdates Games', 'On This Site', 'Launch From Nextupdates Games'] },
      { slot: 'supplement', headings: ['Note From the Catalog', 'Before You Go', 'One More Thing'] },
    ],
  },
  {
    id: 'player',
    sequence: [
      { slot: 'overview', headings: ['{name} in Brief', 'First Look', 'Overview'] },
      { slot: 'audience', headings: ['Is It for You?', 'Who It Suits', 'Pick This If…'] },
      { slot: 'gameplay', headings: ['How It Plays', 'Gameplay Breakdown', 'What You Do'] },
      { slot: 'tagFocus', headings: ['Mechanics & Mood', 'Tag Breakdown', 'What to Expect'] },
      { slot: 'controls', headings: ['Getting Comfortable', 'Control Scheme', 'Inputs'] },
      { slot: 'tips', headings: ['From the Community', 'Player Notes', 'Quick Advice'] },
      { slot: 'features', headings: ['Feature List', 'Highlights', 'Selling Points'] },
      { slot: 'site', headings: ['Play Free on Nextupdates Games', 'Open & Play', 'Your Next Step'] },
      { slot: 'meta', headings: ['Developer & Platform', 'Details', 'Tech Sheet'] },
      { slot: 'verdict', headings: ['Worth a Try?', 'Recommendation', 'Closing Thoughts'] },
      { slot: 'supplement', headings: ['Extra Detail', 'FYI', 'Context'] },
    ],
  },
  {
    id: 'compact',
    sequence: [
      { slot: 'overview', headings: ['Snapshot', '{name} — Summary', 'The Short Version'] },
      { slot: 'features', headings: ['Highlights', 'Bullet Points', 'Notable Bits'] },
      { slot: 'gameplay', headings: ['Loop & Objectives', 'How It Works', 'Play Pattern'] },
      { slot: 'tips', headings: ['Good to Know', 'Heads-Up', 'Minor Tips'] },
      { slot: 'controls', headings: ['Controls', 'How to Move', 'Input'] },
      { slot: 'verdict', headings: ['Verdict', 'Takeaway', 'In Short'] },
      { slot: 'tagFocus', headings: ['Category Context', 'Tags', 'Shelf Placement'] },
      { slot: 'audience', headings: ['Audience', 'Best Matched For', 'Who Plays'] },
      { slot: 'meta', headings: ['Meta & Ratings', 'Catalog Info', 'Extra Details'] },
      { slot: 'site', headings: ['Nextupdates Games Entry Point', 'How to Launch', 'From Catalog to Play'] },
      { slot: 'supplement', headings: ['More About {name}', 'Catalog Note', 'Remember'] },
    ],
  },
  {
    id: 'deep',
    sequence: [
      { slot: 'tagFocus', headings: ['Where It Fits', 'Category & Tags', 'Context on Nextupdates Games'] },
      { slot: 'overview', headings: ['Deep Dive Intro', 'About {name}', 'Game Profile'] },
      { slot: 'gameplay', headings: ['Mechanics Explained', 'How Sessions Run', 'Gameplay'] },
      { slot: 'audience', headings: ['Player Profile', 'Who Will Stick With It', 'Fit'] },
      { slot: 'controls', headings: ['Mastering Inputs', 'Control Notes', 'Interface'] },
      { slot: 'features', headings: ['Feature Spotlight', 'What Makes It Tick', 'Highlights'] },
      { slot: 'tips', headings: ['Advanced Tips', 'Optimization', 'Pro Tips'] },
      { slot: 'meta', headings: ['Ratings & Technology', 'Build Facts', 'Compatibility'] },
      { slot: 'verdict', headings: ['Final Assessment', 'Our Rating of the Experience', 'Conclusion'] },
      { slot: 'site', headings: ['Playing via Nextupdates Games', 'Site Navigation', 'Start Playing'] },
      { slot: 'supplement', headings: ['Additional Note', 'Heads-Up', 'Fine Print'] },
    ],
  },
  {
    id: 'faq',
    sequence: [
      { slot: 'overview', headings: ['What is {name}?', 'Game Summary', 'Intro'] },
      { slot: 'gameplay', headings: ['How do you play?', 'Objectives', 'Rules of Thumb'] },
      { slot: 'controls', headings: ['What are the controls?', 'Input Overview', 'Controls'] },
      { slot: 'tips', headings: ['Any tips?', 'Starter Advice', 'Good Habits'] },
      { slot: 'audience', headings: ['Who is it for?', 'Target Player', 'Audience'] },
      { slot: 'features', headings: ['What stands out?', 'Features', 'Reasons to Try'] },
      { slot: 'meta', headings: ['Tech & ratings', 'Developer Info', 'Facts'] },
      { slot: 'tagFocus', headings: ['How is it categorized?', 'Tags Explained', 'Genre Notes'] },
      { slot: 'verdict', headings: ['Should you play it?', 'Recommendation', 'Verdict'] },
      { slot: 'site', headings: ['How to play on Nextupdates Games', 'Launch Guide', 'On Nextupdates Games'] },
      { slot: 'supplement', headings: ['More on {name}', 'Extra', 'Note'] },
    ],
  },
  {
    id: 'review',
    sequence: [
      { slot: 'hook', headings: ['Why Try {name}', 'Worth Opening', 'Quick Pitch'] },
      { slot: 'overview', headings: ['Review Snapshot', 'The Experience', 'In Summary'] },
      { slot: 'gameplay', headings: ['How It Feels', 'Moment-to-Moment Play', 'Loop'] },
      { slot: 'features', headings: ['Standouts', 'Memorable Bits', 'Hooks'] },
      { slot: 'tips', headings: ['Before You Queue', 'Starter Tip', 'Note'] },
      { slot: 'tagFocus', headings: ['Shelf & Tags', 'Where It Lives', 'Classification'] },
      { slot: 'verdict', headings: ['Scorecard', 'Recommendation', 'Parting Thought'] },
      { slot: 'site', headings: ['Play Now', 'Open on Nextupdates Games', 'Jump In'] },
      { slot: 'meta', headings: ['Credits', 'Tech', 'Info'] },
      { slot: 'supplement', headings: ['Side Note', 'Remember', 'Context'] },
    ],
  },
  {
    id: 'walkthrough',
    sequence: [
      { slot: 'hook', headings: ['Start Here', 'New Player Hook', 'First Visit'] },
      { slot: 'controls', headings: ['Step 1 — Controls', 'Hands On', 'Input First'] },
      { slot: 'gameplay', headings: ['Step 2 — Objectives', 'Win Conditions', 'Progress'] },
      { slot: 'tips', headings: ['Step 3 — Tips', 'Coach Notes', 'Advice'] },
      { slot: 'overview', headings: ['Big Picture', 'Context', 'About the Game'] },
      { slot: 'audience', headings: ['Who Keeps Playing', 'Fit Check', 'Match'] },
      { slot: 'features', headings: ['Extras', 'Bonus Bits', 'Perks'] },
      { slot: 'meta', headings: ['Reference', 'Factsheet', 'Data'] },
      { slot: 'site', headings: ['Launch {name}', 'Play Link', 'Nextupdates Games'] },
      { slot: 'supplement', headings: ['Wrapping Up', 'Extra', 'Note'] },
    ],
  },
  {
    id: 'catalog',
    sequence: [
      { slot: 'tagFocus', headings: ['Catalog Entry', 'Listed As', 'Filed Under'] },
      { slot: 'hook', headings: ['One-Line Pitch', 'Hook', 'Why It Is Here'] },
      { slot: 'overview', headings: ['Description', 'Overview', 'Blurb'] },
      { slot: 'meta', headings: ['Listing Details', 'Card Data', 'Metadata'] },
      { slot: 'gameplay', headings: ['Play Summary', 'Mechanics', 'Session'] },
      { slot: 'verdict', headings: ['Curator Note', 'Pick or Skip', 'Take'] },
      { slot: 'tips', headings: ['Hint', 'Tip', 'FYI'] },
      { slot: 'site', headings: ['Open Page', 'Play Entry', 'Catalog → Play'] },
      { slot: 'supplement', headings: ['More Info', 'FYI', 'Note'] },
    ],
  },
  {
    id: 'casual',
    sequence: [
      { slot: 'hook', headings: ['{name} — Quick Take', 'Tap-In Title', 'Short Hook'] },
      { slot: 'overview', headings: ['Relax & Play', 'Easy Read', 'Intro'] },
      { slot: 'tips', headings: ['Comfort Tips', 'Chill Advice', 'Soft Tips'] },
      { slot: 'gameplay', headings: ['What You Do', 'Simple Loop', 'Play'] },
      { slot: 'site', headings: ['Free on Nextupdates Games', 'No Install', 'Browser Play'] },
      { slot: 'audience', headings: ['Great When…', 'Mood Match', 'Vibe'] },
      { slot: 'features', headings: ['Nice Touches', 'Perks', 'Bits'] },
      { slot: 'verdict', headings: ['Worth a Tap?', 'Try It', 'Done'] },
      { slot: 'supplement', headings: ['Extra', 'Note', 'FYI'] },
    ],
  },
  {
    id: 'spotlight',
    sequence: [
      { slot: 'overview', headings: ['Spotlight', '{name} Highlight', 'Feature'] },
      { slot: 'features', headings: ['Why It Shines', 'Bright Spots', 'Details'] },
      { slot: 'tagFocus', headings: ['Genre Angle', 'Tag Lens', 'Category'] },
      { slot: 'gameplay', headings: ['On the Floor', 'Live Play', 'Action'] },
      { slot: 'controls', headings: ['Hands-On', 'Controls', 'Feel'] },
      { slot: 'tips', headings: ['Pro Move', 'Insider Tip', 'Trick'] },
      { slot: 'meta', headings: ['Fine Print', 'Specs', 'Numbers'] },
      { slot: 'audience', headings: ['Crowd', 'Fans', 'Players'] },
      { slot: 'site', headings: ['Your Turn', 'Play {name}', 'Go'] },
      { slot: 'supplement', headings: ['More About {name}', 'Note', 'Context'] },
    ],
  },
  {
    id: 'minimal',
    sequence: [
      { slot: 'hook', headings: ['TL;DR', 'Quick', 'Fast Read'] },
      { slot: 'gameplay', headings: ['Play', 'Loop', 'Rules'] },
      { slot: 'verdict', headings: ['Verdict', 'End', 'Out'] },
      { slot: 'tips', headings: ['Tip', 'Note', 'Hint'] },
      { slot: 'site', headings: ['Play', 'Start', 'Nextupdates Games'] },
      { slot: 'overview', headings: ['More Context', 'Background', 'About'] },
      { slot: 'meta', headings: ['Info', 'Data', 'Tech'] },
      { slot: 'supplement', headings: ['Extra', 'FYI', 'Note'] },
    ],
  },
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

const TYPE_LAYOUT_IDS = {
  Action: ['spotlight', 'guide', 'walkthrough', 'story'],
  Shooting: ['spotlight', 'review', 'guide', 'story'],
  Puzzle: ['player', 'faq', 'compact', 'story'],
  Eliminate: ['guide', 'compact', 'casual', 'story'],
  Adventure: ['story', 'walkthrough', 'player', 'deep'],
  Casual: ['casual', 'compact', 'player', 'minimal'],
  Clicker: ['minimal', 'review', 'casual', 'compact'],
  Driving: ['spotlight', 'guide', 'story', 'review'],
  Agile: ['walkthrough', 'spotlight', 'guide', 'review'],
  Leisure: ['casual', 'player', 'minimal', 'story'],
  Card: ['faq', 'deep', 'review', 'catalog'],
  Sports: ['spotlight', 'guide', 'review', 'story'],
  Car: ['spotlight', 'guide', 'story', 'review'],
}

/**
 * Pick a per-game layout so section order and headings differ across titles.
 * @param {object} game
 */
export function pickLayoutForGame(game) {
  const type = game?.type || 'Casual'
  const ids = TYPE_LAYOUT_IDS[type] || ['story', 'guide', 'player', 'compact']
  const seed = hashString(game?.src || game?.name || '')
  const id = ids[seed % ids.length]
  return DESC_LAYOUTS.find((layout) => layout.id === id) || DESC_LAYOUTS[0]
}

/**
 * @param {string} template
 * @param {string} name
 */
export function formatLayoutHeading(template, name) {
  return template.replace(/\{name\}/g, name)
}
