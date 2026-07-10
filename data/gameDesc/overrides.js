import { descHtml } from './format.js'

/**
 * Hand-written overviews for homepage / popular / featured titles.
 * Keyed by game `src` (e.g. "/FarmLnvaders").
 * @type {Record<string, string>}
 */
export const DESC_OVERRIDES = {
  '/FarmLnvaders': descHtml({
    overview:
      'Farm Lnvaders is a playful twist on classic space shooters: you defend a cartoon farm from waves of quirky invaders dropping from the sky. Bright art and chunky enemies make each stage easy to read on phone or desktop.',
    gameplay:
      'Move along the bottom line and fire upward to chip away at formations before they reach you. Power-ups may widen your shot or speed your movement—grab them when the lane is safe.',
    controls:
      'Drag or arrow keys to slide left/right; tap/click or spacebar to shoot (exact mapping shown in-game).',
    audience:
      'Great for fans of retro shooters and casual players who want a family-friendly arcade loop.',
    features:
      'Wave-based levels • Readable hitboxes • Short rounds • Works in mobile browsers',
    verdict:
      'A reliable pick for Popular Games: easy to start, satisfying to clear a wave, and built for repeat high-score runs.',
  }),

  '/gwlm': descHtml({
    overview:
      'Monsters Alliance blends light card strategy with match-and-clear pacing. The monster theme looks playful rather than intimidating, and the board stays readable on mobile screens.',
    gameplay:
      'Build momentum by setting up chain clears instead of tapping the first available match. If a round introduces a new blocker, test one interaction first so you know whether to remove or route around it.',
    controls:
      'Tap or click to select and swap adjacent pieces; special cards trigger with a dedicated on-screen button when charged.',
    audience:
      'Great for players who like match games but want a little deck-battle flavor without complicated rules.',
    features:
      'HOT home-row visibility • Chain-combo scoring • Quick retries • Works well on phones',
    verdict:
      'A strong headline Casual/Eliminate title: easy to learn in one minute, with enough combo depth to stay replayable.',
  }),

  '/gldsys': descHtml({
    overview:
      'Grove\'s Laboratory is a bright lab-themed eliminate game focused on fast board reading and clean combo feedback. It is one of the most visible HOT cards, so first-load clarity matters here.',
    gameplay:
      'Prioritize moves that create two-step cascades instead of single clears. Later rounds reward preserving specials for clustered targets rather than firing them instantly.',
    controls:
      'Tap/click swaps with simple one-hand mobile play; restart is quick when a board goes bad.',
    audience:
      'Casual puzzle fans, younger players, and anyone who wants low-friction rounds under ten minutes.',
    features:
      'HOT slot candidate • Lab visual identity • Cascade-focused scoring • Fast rematch loop',
    verdict:
      'Reliable pick for trending rows: clear mechanics, readable UI, and consistent short-session fun.',
  }),

  '/jjllk': descHtml({
    overview:
      'Fun Mahjong is a tile-link puzzle with a relaxed pace: connect matching tiles under simple path rules until the board clears.',
    gameplay:
      'Start with outer layers to open routes into dense centers. If you get stuck, look for pairs that free unique tile shapes first instead of chasing obvious matches.',
    controls:
      'Tap or click two identical tiles to connect; hint and shuffle tools may appear at the bottom depending on mode.',
    audience:
      'Mahjong-link newcomers, commuters, and players who prefer calm puzzle sessions over reflex-heavy action.',
    features:
      'Tile-link logic • Touch-friendly controls • Hint support • Lightweight mobile loading',
    verdict:
      'A dependable Puzzle/Casual option when you want pattern recognition without timers dominating the experience.',
  }),

  '/mmyj': descHtml({
    overview:
      'Meow meow yoga is a cat-themed match game with gentle visuals and short rounds. It is designed as a quick unwind title, not a high-pressure score sprint.',
    gameplay:
      'Look for vertical setups that can trigger follow-up drops. The board often rewards patient placement more than rapid tapping, especially when blockers appear.',
    controls:
      'One-finger tap/swap input on mobile, with the same straightforward click-swap behavior on desktop.',
    audience:
      'Players who enjoy cute presentation and low-stress eliminate mechanics suitable for all ages.',
    features:
      'Cat-themed art • Relaxed pacing • Casual combo chains • Replay-friendly sessions',
    verdict:
      'Good fit for family-facing rows: approachable mechanics, clear goals, and a pleasant visual tone.',
  }),

  '/ssq': descHtml({
    overview:
      'Two-color ball is an agile timing game built around color-state switching and lane awareness. The hook is simple: react correctly before speed ramps punish hesitation.',
    gameplay:
      'Treat it like rhythm practice: keep a steady cadence, switch color only on confirmed cues, and avoid panic taps when obstacles bunch up.',
    controls:
      'Single-tap or keypress timing with minimal UI; most runs are decided by consistency rather than complex input combos.',
    audience:
      'Agile/reflex fans who like compact challenge loops and measurable improvement over repeated attempts.',
    features:
      'Quick restart cycle • Color-switch mechanic • High-score pursuit • Strong mobile responsiveness',
    verdict:
      'A sharp short-session skill game: straightforward concept, high replay value, and clear mastery curve.',
  }),

  '/shengdanpengpengle': descHtml({
    overview:
      'Christmas deer grab the gift is a festive platform challenge: guide a reindeer through holiday-themed stages to collect presents before time runs out.',
    gameplay:
      'Time your jumps across gaps and moving platforms. Gifts may sit off the main path, rewarding a slightly riskier route for bonus points.',
    controls:
      'On-screen arrows or keyboard keys for move/jump; some builds add a dedicated jump button on mobile.',
    audience:
      'Seasonal arcade fans, kids, and anyone who likes light platformers with a cheerful theme.',
    features:
      'Holiday visuals • Collectible goals • Quick restarts • Touch-friendly',
    verdict:
      'Perfect carousel fare—colorful, immediate, and easy to understand in one screenshot.',
  }),

  '/hxdtz': descHtml({
    overview:
      'The big challenge of skiing sends you downhill on a fast slope where trees, jumps, and gaps appear with little warning. The name says it all: stay upright while speed climbs.',
    gameplay:
      'Steer between obstacles and hit jump ramps for style points. One collision can end the run, so wide turns early are safer than last-second panic swerves.',
    controls:
      'Left/right arrows or tilt-style touch steering; hold direction before narrow chutes.',
    audience:
      'Players who enjoy endless runners and winter sports arcade games.',
    features:
      'Increasing speed • Score by distance • One-more-try pacing • Mobile + desktop',
    verdict:
      'A strong Action pick—readable danger, fast feedback, and clear skill growth.',
  }),

  '/ninjas': descHtml({
    overview:
      'Ninja Assault casts you as a swift fighter cutting through enemy ranks with melee strikes and aerial moves. Levels are short combat gauntlets rather than open-world exploration.',
    gameplay:
      'Chain attacks to keep crowds staggered, then use jumps to avoid ground hazards. Boss or elite enemies may need you to learn a simple pattern.',
    controls:
      'Direction pad plus attack/jump buttons; keyboard mirrors with arrows and Z/X or similar.',
    audience:
      'Action fans who like brawlers and ninja themes without complex inventories.',
    features:
      'Combo-friendly combat • Stage-based goals • Fast reload • Arcade pacing',
    verdict:
      'Shows well in a carousel—dynamic poses and constant motion read clearly in thumbnails.',
  }),

  '/3dfkyx': descHtml({
    overview:
      '3D counter-terrorism elite delivers a browser-friendly tactical shooter feel: aim down sights, clear rooms, and progress through mission-style maps.',
    gameplay:
      'Take cover when health is low, prioritize targets that shoot first, and conserve ammo on precision shots. Later maps add more angles and flanking routes.',
    controls:
      'WASD move, mouse aim/shoot on desktop; touch sticks and fire buttons on mobile where supported.',
    audience:
      'Teens and adults who want FPS-style tension in short missions.',
    features:
      '3D environments • Mission flow • Cover use • Replay for better accuracy',
    verdict:
      'A headline Action title for players seeking something heavier than puzzle fillers.',
  }),

  '/fangyuzjz': descHtml({
    overview:
      'Defensive fighting is a lane-defense action game: place or trigger defenses to stop waves before they break through your line.',
    gameplay:
      'Earn resources from defeated enemies to upgrade towers or skills. Learn which unit counters the next wave’s armor or speed trait.',
    controls:
      'Click/tap icons to build or activate skills; drag placements if the mode allows free positioning.',
    audience:
      'Tower-defense fans and strategy-lite players who still want real-time pressure.',
    features:
      'Wave planning • Upgrade paths • Clear telegraphs • Session-based levels',
    verdict:
      'Good for players who like thinking one wave ahead while staying in an action category.',
  }),

  '/demoncastle': descHtml({
    overview:
      'Warcraft Castle (demoncastle) blends fantasy siege visuals with castle defense: hold your walls against escalating demon raids.',
    gameplay:
      'Balance ranged and melee defenders, trigger abilities on cooldown, and patch weak sides before a rush overwhelms you.',
    controls:
      'Tap unit cards or hotkeys to spawn defenders; pinch-zoom on mobile if the map allows.',
    audience:
      'Fantasy fans who enjoy Warcraft-style art and defense puzzles.',
    features:
      'Fantasy theme • Escalating raids • Ability timing • Level unlocks',
    verdict:
      'Stands out in Popular Games thanks to recognizable fantasy framing and clear objectives.',
  }),

  '/fndxhm': descHtml({
    overview:
      'Angry Little Red Riding Hood reimagines the fairy tale as a side-scrolling action run: dash through woods, bounce off enemies, and reach the hut before hazards stack up.',
    gameplay:
      'Platform gaps and patrolling foes force rhythm jumps. Collectibles along high paths reward skilled routing.',
    controls:
      'Run/jump on a virtual D-pad; desktop players use arrow keys with a dedicated jump key.',
    audience:
      'Families and platform fans who like character-driven arcade stages.',
    features:
      'Story flavor • Platform challenge • Short stages • Kid-friendly tone',
    verdict:
      'A character-led Action game that explains itself from the title alone.',
  }),

  '/xjmt': descHtml({
    overview:
      'starry motorbike is a stunt-leaning ride across night skies and ramps—keep balance while chasing distance or star pickups.',
    gameplay:
      'Throttle control matters on hills; landing at the right angle prevents wipeouts. Star clusters often sit above risky jumps.',
    controls:
      'Accelerate/brake buttons plus tilt or lean keys; touch layouts label gas and brake clearly.',
    audience:
      'Driving/Action crossover fans who like bikes more than cars.',
    features:
      'Night aesthetic • Physics lean • Collectibles • Score by distance',
    verdict:
      'Eye-catching in the carousel and distinct from car racers elsewhere on the site.',
  }),

  '/ssrz': descHtml({
    overview:
      'Life and death ninja is a precision platformer about timing jumps between hazards—one mistimed leap sends you back to the checkpoint.',
    gameplay:
      'Memorize trap cycles and use short hops rather than max jumps when ceilings are low. Speedrunners chase flawless routes.',
    controls:
      'Tight digital pad; keyboards benefit from short taps instead of holding jump.',
    audience:
      'Hardcore agile players and ninja-theme fans.',
    features:
      'High precision • Checkpoint restarts • Minimal UI • Skill ceiling',
    verdict:
      'For players who want a challenge, not a gentle tutorial slope.',
  }),

  '/xmyfk': descHtml({
    overview:
      'Panda crazy jumping is a vertical climb: bounce pandas upward through platforms that may crumble, move, or vanish.',
    gameplay:
      'Plan each hop—falling too far ends the run. Spring pads and moving logs add timing puzzles mid-climb.',
    controls:
      'Tilt or left/right with a jump button; some versions auto-jump on landing.',
    audience:
      'Casual platform fans and younger players who like cute characters.',
    features:
      'Cute theme • Endless climb • Quick sessions • Mobile-first layout',
    verdict:
      'Friendly, readable, and ideal for Latest/icon grids.',
  }),

  '/nxpt': descHtml({
    overview:
      'Sad heart Puzzle arranges tile or link challenges around a heartfelt visual theme—clear the board by matching shapes or paths under move limits.',
    gameplay:
      'Read the goal icon before the first move: some levels want you to free a center piece, others to clear a color entirely.',
    controls:
      'Tap to select and swap; drag paths on link-style variants.',
    audience:
      'Puzzle players who like emotional art direction with standard mechanics.',
    features:
      'Move limits • Gentle story tone • Hint-friendly layouts • Calm pacing',
    verdict:
      'A softer Puzzle entry in a row of action-heavy carousel slides.',
  }),

  '/ssdxc': descHtml({
    overview:
      'Arithmetical elimination merges basic math with match-clearing: pick sums or products that hit target numbers before the grid fills.',
    gameplay:
      'Scan for pairs that equal the displayed goal. Chains that clear multiple tiles in one move are worth hunting early.',
    controls:
      'Click/tap numbers or tiles in sequence; undo may be limited per level.',
    audience:
      'Students, parents, and puzzle fans who want light math practice.',
    features:
      'Educational angle • Combo clears • Level targets • Brain warm-up',
    verdict:
      'Useful when you want Eliminate mechanics with a learning hook.',
  }),

  '/sxygs': descHtml({
    overview:
      'The next number is a sequence puzzle: infer the pattern and tap the value that should come next before the timer expires.',
    gameplay:
      'Patterns mix arithmetic, gaps, or alternating rules. Wrong picks cost time or lives depending on mode.',
    controls:
      'Tap answer buttons; keyboard number keys on desktop if enabled.',
    audience:
      'Quick-brain fans and anyone who likes IQ-test style minigames.',
    features:
      'Fast rounds • Pattern variety • Score streaks • One-hand play',
    verdict:
      'Great filler between longer games—sessions stay under a minute.',
  }),

  '/sbd': descHtml({
    overview:
      'Multiplier of numbers asks you to combine values to reach target products—think mental arithmetic under light pressure.',
    gameplay:
      'Choose operations or tile groups that multiply cleanly to the goal. Leftover tiles can block future moves.',
    controls:
      'Tap chains in order; some levels use drag to connect.',
    audience:
      'Puzzle players comfortable with times tables and factors.',
    features:
      'Math focus • Limited moves • Clear targets • Progressive difficulty',
    verdict:
      'Distinct from pure match-three—more classroom, still fun.',
  }),

  '/mml': descHtml({
    overview:
      'Challenge memory flips cards or sequences to find pairs—classic memory rules with themed artwork and shrinking timers.',
    gameplay:
      'Start by revealing corners and edges to anchor positions. Finish with fewer flips for a better rating.',
    controls:
      'Tap cards to flip; keyboard optional on desktop builds.',
    audience:
      'All ages; especially kids and adults training short-term memory.',
    features:
      'Pair matching • Timer modes • Star ratings • Low stress',
    verdict:
      'A dependable Puzzle pick everyone already understands.',
  }),

  '/jellyslice': descHtml({
    overview:
      'cutting jelly slices physics blobs into target sizes—cuts must land within tolerance or the level fails.',
    gameplay:
      'Draw cut lines that split mass evenly. Gravity may shift pieces after the slice, so plan for motion.',
    controls:
      'Swipe or drag a line across the jelly; release to cut.',
    audience:
      'Physics puzzle fans who like satisfying visual feedback.',
    features:
      'Slice mechanic • Physics reactions • Star thresholds • ASMR-style visuals',
    verdict:
      'Stands out visually in category grids and Popular rows.',
  }),

  '/hmk': descHtml({
    overview:
      'Sliding wood block is a sliding-tile/logic puzzle: move blocks along grooves until the key piece exits the board.',
    gameplay:
      'Work backward from the exit: free space first, then shuttle the main block. No diagonal moves—only open lanes count.',
    controls:
      'Swipe blocks in valid directions; click adjacent tiles on desktop.',
    audience:
      'Fans of Rush Hour-style puzzles and calm logic games.',
    features:
      'Spatial reasoning • Few rules • Increasing board size • Undo on some levels',
    verdict:
      'Deep thinking without reflex demands—pure Puzzle.',
  }),

  '/jksz': descHtml({
    overview:
      'Untie the rope presents tangled lines—drag endpoints or nodes until nothing crosses and the knot is solved.',
    gameplay:
      'Untangle from the outside in; crossing lines highlight in red on many builds. Later puzzles add more loops.',
    controls:
      'Drag knots or rope ends; pinch-zoom if the canvas is large.',
    audience:
      'Players who like untangle apps and minimalist logic toys.',
    features:
      'Satisfying “all clear” moment • No timer (usually) • Many stages • Touch-first',
    verdict:
      'A tactile puzzle that feels different from tile matchers.',
  }),

  '/dtsl': descHtml({
    overview:
      'Dynamic vision tests observation: spot the different tile, moving anomaly, or color shift before time runs out.',
    gameplay:
      'Speed matters, but false taps penalize you. Patterns get subtler—size, rotation, or motion deltas.',
    controls:
      'Tap the odd one out; some rounds use swipe to track moving targets.',
    audience:
      'Brain-training fans and competitive friends comparing scores.',
    features:
      'Perception focus • Fast feedback • Score attack • Short rounds',
    verdict:
      'Good contrast to story puzzles—pure reflex reading.',
  }),

  '/msts': descHtml({
    overview:
      'Succeed In Escaping is a room-escape puzzle: combine clues, click hotspots, and unlock the door in as few steps as possible.',
    gameplay:
      'Inventory items interact with objects—if a code panel appears, search the scene for numbers or symbols. Dead ends are rare; try everything once.',
    controls:
      'Point-and-click hotspots; drag items onto targets when highlighted.',
    audience:
      'Escape-room lovers who want a browser version without downloads.',
    features:
      'Hidden objects • Logic gates • Hint-light design • Story snippets',
    verdict:
      'One of the deeper Puzzle experiences on the portal.',
  }),

  '/shuxue': descHtml({
    overview:
      'Freaking Math throws rapid arithmetic at you—only the correct answer keeps the streak alive as seconds tick down.',
    gameplay:
      'Problems escalate from addition to mixed operations. A single wrong tap may end the run, so double-check signs.',
    controls:
      'Tap the right answer chip; keyboard numbers if supported.',
    audience:
      'Anyone who likes mental math duels and leaderboard chasing.',
    features:
      'Speed pressure • Streak scoring • Minimal UI • Competitive feel',
    verdict:
      'Perfect micro-session game between longer titles.',
  }),

  '/zuikuai': descHtml({
    overview:
      'fastest brain bundles quick logic mini-tests—pattern, memory, or reaction—under one score chase.',
    gameplay:
      'Each round switches task type; adapt fast when the prompt changes. High scores come from smooth transitions, not raw speed alone.',
    controls:
      'Follow on-screen prompts; mostly single-tap responses.',
    audience:
      'Players who enjoy brain-age style variety packs.',
    features:
      'Mixed modes • Personal best tracking • Short cycles • Mobile friendly',
    verdict:
      'Keeps Puzzle row fresh when you want variety in one icon.',
  }),

  '/chongyidaoshi': descHtml({
    overview:
      'Close to 10 is a number-balancing puzzle: pick values that land near ten without busting—think blackjack meets tile math.',
    gameplay:
      'Add cards or tiles cautiously; going over the target loses the round. Risk extra draws only when the gap is safe.',
    controls:
      'Tap to play numbers; hold/discard buttons when shown.',
    audience:
      'Casual math fans and card-puzzle crossover players.',
    features:
      'Risk/reward • Quick mental math • Clean UI • Replay friendly',
    verdict:
      'Easy to teach, hard to perfect—good casual depth.',
  }),

  '/1010': descHtml({
    overview:
      'stronger Tetris (1010) drops polyomino blocks into a grid—fill rows and columns to clear space, not just single lines.',
    gameplay:
      'You choose where each three-piece shape lands; there is no gravity fall in classic 1010 style. Plan corners early or you’ll trap yourself.',
    controls:
      'Drag shapes from the tray onto the board; rotate if the mode allows.',
    audience:
      'Tetris fans wanting a planning-heavy variant.',
    features:
      'Grid strategy • No time limit modes • High score chase • Relaxing flow',
    verdict:
      'A flagship Puzzle for players who like spatial packing.',
  }),

  '/blackjack-vegas': descHtml({
    overview:
      'Blackjack Vegas follows standard blackjack rules against a dealer—hit, stand, or double toward 21 without busting.',
    gameplay:
      'Basic strategy helps: stand on 17+, hit soft hands against strong dealer cards. This is entertainment chips only—no real money on Nextupdates Games.',
    controls:
      'Tap action buttons on the felt; chips adjust bet size between hands.',
    audience:
      'Adults who know casino rules and want a quick card fix.',
    features:
      'Vegas skin • Fast deals • Simple UI • Practice strategy',
    verdict:
      'Clear Card category anchor with familiar rules worldwide.',
    catalogNote: [
      '18+ only. For entertainment only: virtual chips and scores on Nextupdates Games have no cash value. No deposits, real-money wagers, or prize redemption are offered on this site.',
      'This title is listed in the Card category only and does not appear on the home page.',
    ],
  }),

  '/tomb-runner': descHtml({
    overview:
      'Tomb Runner is an endless temple dash: sprint, slide, and turn through lanes while hazards accelerate behind you.',
    gameplay:
      'Swipe lanes to collect coins and avoid pits. Power-ups may shield or magnetize loot for short bursts.',
    controls:
      'Swipe left/right/up/down or arrow keys; timing slides under barriers.',
    audience:
      'Endless-runner fans of all ages; great on phones.',
    features:
      'Lane switching • Increasing speed • Collectibles • Instant restart',
    verdict:
      'Classic Adventure carousel material—motion reads instantly.',
  }),

  '/swooop': descHtml({
    overview:
      'Swooop sends a bird or glider diving through narrow caves—tap to climb, release to fall, and thread the gaps.',
    gameplay:
      'Rhythm between rise and drop keeps you centered. Gems along risky lines tempt greedy paths.',
    controls:
      'Hold to rise, release to dive; one-button purity on mobile.',
    audience:
      'Flappy-style fans who want a polished cave skin.',
    features:
      'One-button core • Score by distance • Minimalist art • Hard mastery curve',
    verdict:
      'High retry value in short bursts.',
  }),

  '/great-air-battles': descHtml({
    overview:
      'Great Air Battles is a vertical or horizontal shmup: pilot a fighter through bullet curtains and bomber waves.',
    gameplay:
      'Focus on your hitbox—often smaller than the sprite. Save bombs for boss phases or bullet walls.',
    controls:
      'Drag to move with auto-fire, or arrows plus shoot key on desktop.',
    audience:
      'Shoot-em-up fans and retro arcade collectors.',
    features:
      'Bullet patterns • Power tiers • Boss stages • Score chasing',
    verdict:
      'Fills the Shooting slot with honest arcade intensity.',
  }),

  '/a-dumb-family-die': descHtml({
    overview:
      'A Dumb Family Die is a dark-comedy clicker: trigger slapstick accidents on cue to progress—timing beats spamming.',
    gameplay:
      'Watch the scene, then tap when the hazard aligns. Missing the beat resets the gag; succeeding unlocks the next scenario.',
    controls:
      'Single-tap timing; some scenes need multiple targets in order.',
    audience:
      'Mature-ish humor fans who like Happy Tree Friends-style absurdity (still browser-cartoon).',
    features:
      'Timing puzzles • Comedy scenes • Quick loops • Unexpected outcomes',
    verdict:
      'Clicker category standout—memorable and streamable.',
  }),

  '/chuck-chicken-the-magic-egg': descHtml({
    overview:
      'Chuck Chicken Magic Egg is a shooting gallery with cartoon chickens—aim at targets, eggs, and power-ups across farm skies.',
    gameplay:
      'Lead moving targets slightly; explosive eggs clear clusters. Don’t shoot friendlies when marked.',
    controls:
      'Mouse aim or touch-drag crosshair; tap to fire.',
    audience:
      'Kids and casual shooters who want non-violent cartoon vibes.',
    features:
      'Cartoon art • Target waves • Power eggs • Lighthearted tone',
    verdict:
      'Shooting that stays family-presentable.',
  }),

  '/super-cowboy-run': descHtml({
    overview:
      'Super Cowboy Run is a side-scrolling runner with western flair—jump cacti, duck under signs, and shoot optional bandits.',
    gameplay:
      'Mix platform gaps with quick-draw moments. Coins buy hats or continues on some versions.',
    controls:
      'Run auto-forward; jump/shoot buttons on screen or keyboard.',
    audience:
      'Action runner fans who like theme parks and western tropes.',
    features:
      'Auto-run • Themed obstacles • Score by distance • Mobile ready',
    verdict:
      'Strong carousel action with readable silhouettes.',
  }),

  '/stick-soldier': descHtml({
    overview:
      'Stick Soldier builds bridges with perfect-length sticks—walk across before they tip, or fall into the gap.',
    gameplay:
      'Hold to grow the stick, release to drop. Too short or too long ends the run. Rhythm improves with practice.',
    controls:
      'Press/hold anywhere to extend; release to place.',
    audience:
      'Hyper-casual fans of stick-man minimalism.',
    features:
      'One-mechanic mastery • Instant fail feedback • Endless mode • Addictive timing',
    verdict:
      'Adventure-leaning skill toy with viral appeal.',
  }),

  '/brick-out': descHtml({
    overview:
      'Brick Out is breakout-style: bounce a ball with your paddle, shatter bricks, and catch power-ups without losing the ball.',
    gameplay:
      'Angle matters—steer the paddle to aim rebounds. Multi-ball and widen paddle upgrades change strategy mid-level.',
    controls:
      'Mouse move or drag paddle; touch follow on phones.',
    audience:
      'Retro arcade fans and parents who grew up on Arkanoid.',
    features:
      'Classic loop • Power-ups • Level layouts • Satisfying clears',
    verdict:
      'Timeless Adventure/Puzzle hybrid everyone recognizes.',
  }),

  '/fruit-snake': descHtml({
    overview:
      'Fruit Snake grows the classic snake by eating fruit—avoid walls and your own tail as speed inches up.',
    gameplay:
      'Plan loops that leave escape room; don’t chase fruit into a dead end. Some fruits grant brief invulnerability.',
    controls:
      'Swipe four directions or arrow keys; no diagonal on grid versions.',
    audience:
      'Retro mobile players and kids learning spatial planning.',
    features:
      'Growing tail • High score • Simple rules • Nostalgia hook',
    verdict:
      'Evergreen casual icon for grids and carousels.',
  }),

  '/100-Arrows': descHtml({
    overview:
      '100 Arrows is an aim-and-release puzzler: shoot arrows into a spinning target without hitting shafts already stuck.',
    gameplay:
      'Wait for a gap in the ring—patience beats speed. Later targets spin faster or reverse direction.',
    controls:
      'Tap to fire; timing only, no drag aim on most builds.',
    audience:
      'Casual players who like Ketchapp-style timing games.',
    features:
      'One-tap skill • Clean minimal art • Fast restarts • Score by count',
    verdict:
      'Casual shelf staple with obvious hook from the title.',
  }),

  '/Epic-Hamburger': descHtml({
    overview:
      'Epic Hamburger stacks ingredients in order—drop patties, lettuce, and buns without toppling the tower.',
    gameplay:
      'Align drops over the center; wind or moving bases add challenge on higher levels. Perfect stacks earn combo multipliers.',
    controls:
      'Tap to release the next layer; some modes swipe to position.',
    audience:
      'Food-themed casual fans and younger players.',
    features:
      'Stack physics • Humor • Short levels • Bright colors',
    verdict:
      'Fun Casual/Puzzle crossover with shareable fails.',
  }),

  '/beach-soccer': descHtml({
    overview:
      'Beach Soccer turns penalty kicks into arcade duels—curve shots past a keeper on sand courts with sunny visuals.',
    gameplay:
      'Swipe power and curve; watch keeper patterns. Tournament modes string multiple kicks with rising difficulty.',
    controls:
      'Swipe or drag for shot vector; release timing sets power.',
    audience:
      'Sports fans and party-game groups on one phone.',
    features:
      'Physics shots • Quick matches • Summer theme • Rematch friendly',
    verdict:
      'Sports category anchor—rules obvious from the first kick.',
  }),

  '/electrode': descHtml({
    overview:
      'electrode connects circuit nodes—draw paths so current flows from source to bulb without crossing illegally.',
    gameplay:
      'Fill every required tile; bridges and one-way tiles appear later. Plan route before drawing to avoid trapping yourself.',
    controls:
      'Drag along grid lines; undo last segment if allowed.',
    audience:
      'Logic puzzle fans who like electricity metaphors.',
    features:
      'Path drawing • Increasing constraints • Clean grid • No reflex',
    verdict:
      'Distinct Puzzle mechanic versus match-three clutter.',
  }),

  '/halloween-memory': descHtml({
    overview:
      'Halloween Memory flips spooky cards to find pairs—bats, pumpkins, and ghosts under a timed or move-limited mode.',
    gameplay:
      'Anchor corners first, then work inward. Seasonal art keeps repeats fresh for October playlists.',
    controls:
      'Tap to flip two cards per turn.',
    audience:
      'Kids and families during Halloween; fine year-round as memory practice.',
    features:
      'Themed art • Pair rules • Star ratings • Low violence',
    verdict:
      'Seasonal Puzzle pick with broad appeal.',
  }),

  '/isle-of-the-lost-rush': descHtml({
    overview:
      'Isle of the Lost Rush is a licensed-style endless runner across island ruins—dodge obstacles and collect tokens.',
    gameplay:
      'Lane switches and slides handle traps; power-ups extend runs or shield once. Mission goals add variety beyond distance.',
    controls:
      'Swipe lanes and vertical gestures per on-screen tutorial.',
    audience:
      'Young fans of island adventure brands and runner games.',
    features:
      'Runner template • Collectibles • Mission sets • Colorful worlds',
    verdict:
      'Adventure carousel entry with franchise recognition.',
  }),

  '/Jelly-land': descHtml({
    overview:
      'Jelly land is a soft-body match puzzle—wobble jellies into lines or clusters to clear the tray before moves run out.',
    gameplay:
      'Look for L-shapes and corner clears that trigger cascades. Special jellies may explode rows when matched.',
    controls:
      'Swap adjacent jellies with tap-drag; click-to-swap on desktop.',
    audience:
      'Match-three fans who want bouncy visuals.',
    features:
      'Squishy art • Cascades • Level goals • Relaxing audio',
    verdict:
      'Eliminate/Puzzle hybrid with strong visual identity.',
  }),

  '/playful-kitty': descHtml({
    overview:
      'Playful Kitty is a physics puzzler: knock yarn, break crates, or cut ropes so the cat reaches its cushion.',
    gameplay:
      'Sequence interactions—remove the right support first or the cat misses the bed. Stars reward minimal moves.',
    controls:
      'Tap objects to trigger; drag some items if physics allows.',
    audience:
      'Casual players who like cute animals and Rube Goldberg moments.',
    features:
      'Physics humor • Cute theme • Level stars • Gentle difficulty',
    verdict:
      'Great for family-friendly browsing sessions.',
  }),

  '/ranger-vs-zombies': descHtml({
    overview:
      'Ranger vs Zombies is a side-view shooter: pick off shambling waves, manage ammo, and survive nightly horde spikes.',
    gameplay:
      'Headshots or center mass stops walkers faster; reload during lulls. Barricades may slow but not stop everything.',
    controls:
      'Aim with mouse or twin sticks; fire button on mobile.',
    audience:
      'Zombie shooter fans wanting arcade, not survival crafting.',
    features:
      'Horde waves • Weapon feel • Score survival • Action tension',
    verdict:
      'Shooting row staple with clear fantasy.',
  }),

  '/Solitaire-Split': descHtml({
    overview:
      'Solitaire Split deals classic Klondike-style solitaire with a split tableau twist—build suits up while freeing buried cards.',
    gameplay:
      'Work aces early, then alternate colors on the tableau. Empty columns are precious—use them to move kings.',
    controls:
      'Drag cards or tap-to-auto-move when hints glow.',
    audience:
      'Card traditionalists and office-break players.',
    features:
      'Familiar rules • Undo on some modes • Timer optional • Calm play',
    verdict:
      'Card category must-have for long sessions.',
  }),

  '/street-fight': descHtml({
    overview:
      'Street Fight is a tap-heavy brawler: mash combos on incoming thugs, block high/low, and clear the street before health drops.',
    gameplay:
      'Learn enemy tells—shields break after sustained hits. Special meters unlock when the bar fills.',
    controls:
      'On-screen punch/kick/block; keyboard combos on desktop builds.',
    audience:
      'Fighting fans who want instant arcade, not story mode.',
    features:
      'Combo strings • Wave enemies • Urban theme • Quick rounds',
    verdict:
      'Clicker/Action crossover with clear beat-em-up hook.',
  }),

  '/tank-defender': descHtml({
    overview:
      'Tank Defender places you in a turret stopping armor columns—upgrade damage, fire rate, and armor between waves.',
    gameplay:
      'Prioritize fast movers before they slip past. AoE shells help clustered groups; save cooldowns for bosses.',
    controls:
      'Mouse aim with click fire, or twin-stick on mobile.',
    audience:
      'Shooting fans who like tower-defense pacing.',
    features:
      'Wave defense • Upgrades • Readable tanks • Session progression',
    verdict:
      'Popular Shooting pick with strategic layer.',
  }),

  '/chdzz': descHtml({
    overview:
      'food lover Big battle is a food-themed match battle—line up treats to trigger combos and outscore the rival kitchen.',
    gameplay:
      'Set up four-in-a-row style clears or chain reactions depending on mode. Special tiles clear rows for comeback moments.',
    controls:
      'Swap adjacent items; tap power-ups when charged.',
    audience:
      'Casual eliminate fans and players who like colorful food art.',
    features:
      'HOT label worthy • Bright palette • Combo scoring • Quick matches',
    verdict:
      'Featured Latest card—title and art sell the hook immediately.',
  }),

  '/grfhy': descHtml({
    overview:
      'Golf Garden is a miniature golf putter across garden courses—read slopes, bounce off walls, and sink under par.',
    gameplay:
      'Drag for power and direction; account for curved arrows on the green. Fewer strokes mean more stars.',
    controls:
      'Pull-back aim sling; release to putt—standard golf casual control.',
    audience:
      'Relaxing sports fans and puzzle-golf players.',
    features:
      'Slope physics • Short holes • Star ratings • Calm vibe',
    verdict:
      'Pairs with food lover as a Featured duo—different pace, same accessibility.',
  }),

  '/ppl': descHtml({
    overview:
      'Bubble Dragon is a bubble shooter: aim colored spheres to pop clusters of three or more, clearing the ceiling before it drops.',
    gameplay:
      'Bank shots off walls to reach tight clusters. Drop hanging groups by popping anchors underneath.',
    controls:
      'Move mouse or drag shooter left/right; click/tap to fire angle.',
    audience:
      'Eliminate fans of all ages; classic bubble mechanics.',
    features:
      'Angle shots • Chain drops • Color matching • Level ceilings',
    verdict:
      'Banner/top placement classic—mechanics need no tutorial.',
  }),

  '/qmfjdz': descHtml({
    overview:
      'Aircraft War is a vertical shmup over skies and seas—dodge flak, collect wing upgrades, and burn through bomber formations.',
    gameplay:
      'Stay near the bottom third for reaction time; sweep side to side in patterns. Bombs clear screens when overwhelmed.',
    controls:
      'Finger drag or arrows; auto-fire is standard.',
    audience:
      'Retro shooter fans on desktop and mobile.',
    features:
      'Power-ups • Boss waves • High scores • Top carousel staple',
    verdict:
      'One of the most visible Eliminate/Shooting hybrids on the home banner.',
  }),

  '/tdpsld': descHtml({
    overview:
      'Teddy threw grenades is an angle-toss action puzzler—aim lobs to clear platforms or enemies while sparing friendly teddy.',
    gameplay:
      'Adjust arc power; grenades bounce on some surfaces. Fewer throws per level earn better ratings.',
    controls:
      'Drag back to aim sling-shot style; release to throw.',
    audience:
      'Players who like Angry Birds-style physics with a softer theme.',
    features:
      'Physics lobs • Character charm • Level targets • Trial and error',
    verdict:
      'Top-row Eliminate pick with strong personality.',
  }),

  '/ttdd': descHtml({
    overview:
      'Bouncing Peas is a peg-board bounce game—drop peas through pins to land in high-value slots or trigger chain reactions.',
    gameplay:
      'Release timing shifts entry angle; watch which buckets multiply score. Some pins grant extra bounces.',
    controls:
      'Tap to drop; tilt device on versions that support lean.',
    audience:
      'Casual physics fans and pachinko-style lovers.',
    features:
      'Luck + angle • Bright visuals • Short rounds • Satisfying plinks',
    verdict:
      'Distinct from shooters—great variety on the home top strip.',
  }),

  '/ttt': descHtml({
    overview:
      'Jump the ladder climbs an endless ladder of rungs—time jumps as rungs scroll, break, or swing away beneath you.',
    gameplay:
      'Tap rhythmically to hop to the next safe rung; miss and you fall back. Speed increases the higher you climb.',
    controls:
      'Tap or spacebar to jump; some builds use left/right to align.',
    audience:
      'Hyper-casual climbers and ladder-challenge fans.',
    features:
      'One-tap core • Endless height score • Banner placement • Instant restart',
    verdict:
      'Home carousel regular—easy to learn in one jump.',
  }),

  '/sdyjq': descHtml({
    overview:
      'Racing racing is an arcade lane racer—swap lanes, dodge traffic, and stretch distance as speed climbs.',
    gameplay:
      'Coins unlock skins or continues. Traffic patterns repeat enough to learn, but density spikes keep you honest.',
    controls:
      'Swipe or arrows for lane changes; optional nitro button.',
    audience:
      'Driving fans who want reflex, not simulation realism.',
    features:
      'Lane switching • Distance scoring • Featured tag • Fast sessions',
    verdict:
      'Featured Eliminate/Driving crossover on category grids.',
  }),

  '/diqiuri': descHtml({
    overview:
      'together Dress up the world is a light agility game built around quick taps, simple timing, and a cheerful world-tour theme. It earns extra exposure through the home banner row, so the goal should be clear before players press Play.',
    gameplay:
      'Watch the first few seconds to learn whether the stage asks for jumps, dodges, or timed clicks. The safest approach is to keep a steady rhythm, then speed up only after obstacles repeat.',
    controls:
      'Tap/click or press the shown key prompts; fullscreen helps on mobile when the action sits close to browser gestures.',
    audience:
      'Good for casual reflex players who want a bright short-session challenge without a heavy tutorial.',
    features:
      'Home banner visibility • Agile timing loop • Quick retries • Casual clicker-friendly input',
    verdict:
      'A useful home-row pick when the page needs something colorful, fast to understand, and safe for broad audiences.',
  }),

  '/qigmingjie': descHtml({
    overview:
      'Go to travel together is a compact driving-agility game: guide the route, react to traffic or path changes, and keep the trip moving as speed rises.',
    gameplay:
      'Treat early runs as route scouting. Lane changes and turns are easier when you move before the screen gets crowded, and small corrections usually beat last-second swerves.',
    controls:
      'Swipe, tap, or arrow keys steer depending on device; use landscape on phones if the game presents wide lanes.',
    audience:
      'Players who like light car games, travel themes, and reflex challenges that do not require simulation controls.',
    features:
      'Top-row exposure • Driving + Agile tags • Fast restarts • Distance-score pacing',
    verdict:
      'A straightforward carousel title that adds vehicle variety without leaving the casual arcade lane.',
  }),

  '/dlgt': descHtml({
    overview:
      'Build wooden tower is a timing and balance challenge about stacking or extending pieces into a stable structure. The tension comes from judging placement before the tower wobbles or the gap opens.',
    gameplay:
      'Wait for the piece to align, then commit cleanly. Overcorrecting usually creates the next mistake, so focus on consistent centered placements rather than risky saves.',
    controls:
      'Single taps/clicks handle most actions; some builds use press-and-hold to stretch or drop a wooden segment.',
    audience:
      'Great for players who enjoy bridge-building, stacking, and one-more-try physics puzzles.',
    features:
      'Top-row carousel slot • Balance timing • Short attempts • Readable fail states',
    verdict:
      'A strong lightweight skill game: simple enough for anyone to start, but demanding once height or distance increases.',
  }),

  '/hnm': descHtml({
    overview:
      'Slide the arrow is a clean direction-and-timing game where the challenge is reading the next safe movement before the board punishes hesitation.',
    gameplay:
      'Follow the arrow cues and keep movements deliberate. When patterns speed up, pause your instinct to spam inputs and wait for a confirmed opening.',
    controls:
      'Swipe or use arrow keys to move; tap prompts may appear for confirm or restart actions.',
    audience:
      'Best for agile-game fans who like pattern memory, quick failures, and visible improvement across retries.',
    features:
      'Top-row placement • Direction reading • Instant retry loop • Mobile-friendly input',
    verdict:
      'A focused reflex pick for the home carousel, especially useful when players want a quick test of timing.',
  }),

  '/jumpingfrog': descHtml({
    overview:
      'Happy jumping frog is a gentle hop-and-land game with a friendly frog theme. It sits in the Leisure category, but still asks for careful timing when gaps or platforms shift.',
    gameplay:
      'Line up each jump before tapping, then watch how far the frog travels at different power levels. Safer short hops are often better than chasing every bonus item.',
    controls:
      'Tap/click to jump or hold briefly to adjust jump strength where supported.',
    audience:
      'Families, younger players, and anyone who wants a softer platform-style challenge.',
    features:
      'Home top-row slot • Frog character theme • Gentle difficulty curve • Short retry loop',
    verdict:
      'A low-pressure carousel game that gives the home page a calmer alternative to shooters and racers.',
  }),

  '/dldy': descHtml({
    overview:
      'Dora fishing is a relaxed catch-and-collect game: drop the hook, time the pull, and try to bring up the best fish or bonus items before the round ends.',
    gameplay:
      'Watch movement patterns before casting. Bigger targets may be worth more, but reliable small catches keep the score moving and reduce wasted attempts.',
    controls:
      'Tap/click to cast and reel; some versions let you drag the hook left or right.',
    audience:
      'Players looking for calm leisure play, simple collection goals, and kid-friendly fishing themes.',
    features:
      'Top-row visibility • Fishing collection loop • Touch-friendly controls • Relaxed pacing',
    verdict:
      'A safe unwind title for homepage exposure, especially between faster action and puzzle cards.',
  }),

  '/dapopinata': descHtml({
    overview:
      'Break Pinata is a cheerful tap-and-smash game about cracking a pinata for rewards. It has HOT + top-row visibility, so the appeal is immediate: hit, collect, upgrade, repeat.',
    gameplay:
      'Tap quickly when the pinata is vulnerable and watch for reward windows. If upgrades appear, prioritize anything that improves damage or bonus drops before cosmetic extras.',
    controls:
      'Tap or click repeatedly; menus use straightforward buttons for upgrades and restarts.',
    audience:
      'Casual clicker fans, younger players, and anyone who likes bright reward feedback without complex rules.',
    features:
      'HOT label • Home top-row card • Tap-to-break action • Reward bursts',
    verdict:
      'A highly readable home-card game: playful theme, obvious objective, and strong short-session appeal.',
  }),

  '/sudoku': descHtml({
    overview:
      'Sudoku is the classic number-placement puzzle: fill every row, column, and box without repeating digits. Its home top-row and Popular exposure make a clear rules-first description important.',
    gameplay:
      'Start with rows or boxes that already contain many numbers, then mark candidates for harder cells. Avoid guessing until the board gives you a forced move.',
    controls:
      'Tap/click a cell, choose a number, and use notes or erase tools if the embedded build provides them.',
    audience:
      'Puzzle players who want calm concentration, logic practice, and sessions that can be resumed mentally after a break.',
    features:
      'Classic logic rules • Top-row + Popular visibility • No reflex pressure • Mobile-friendly grid',
    verdict:
      'A dependable thinking game for broad audiences and a useful counterweight to action-heavy homepage rows.',
  }),

  '/fkdfk': descHtml({
    overview:
      'Crazy Block is a block-clearing puzzle with quick decisions, bright pieces, and short rounds. It appears early in the current Popular carousel, so it needs more than a generic match-game summary.',
    gameplay:
      'Look for clears that open space for the next piece instead of burning the easiest match. Chain opportunities matter more once the board starts to crowd.',
    controls:
      'Tap/click to place, select, or clear blocks; drag controls may appear on touch layouts depending on mode.',
    audience:
      'Fans of casual eliminate games, block puzzles, and clicker-simple score chasing.',
    features:
      'Popular carousel exposure • Block-clearing loop • Fast retries • Combo-friendly board reading',
    verdict:
      'A practical Popular pick: familiar mechanics, easy entry, and enough pressure to invite repeat attempts.',
  }),

  '/jinhuashi2048': descHtml({
    overview:
      'Evolutionary history2048 turns the familiar 2048 merge loop into an evolution-themed eliminate puzzle. Each merge should feel like progress through a timeline, not just a number bump.',
    gameplay:
      'Keep high-value pieces near one side, preserve empty space, and avoid scattering upgrades across the board. A patient corner strategy usually lasts longer than chasing every immediate merge.',
    controls:
      'Swipe on mobile or use arrow keys on desktop to move the whole board; merged pieces advance automatically.',
    audience:
      'Players who like 2048, merge games, and quiet planning with a little theme flavor.',
    features:
      'Popular carousel slot • Merge progression • Casual strategy • One-handed play',
    verdict:
      'A strong low-friction puzzle for Popular: instantly recognizable rules with a clearer theme hook.',
  }),

  '/blockgame': descHtml({
    overview:
      'Combined building blocks is a NEW Popular-row block puzzle about fitting pieces, making lines, and keeping the board open for awkward shapes.',
    gameplay:
      'Plan two pieces ahead when previews are visible. Clearing a line is helpful, but preserving flexible corners often matters more for survival.',
    controls:
      'Drag blocks into the grid on touch devices or use mouse placement on desktop.',
    audience:
      'Puzzle fans who enjoy 1010-style spatial planning and relaxed score improvement.',
    features:
      'NEW label • Popular exposure • Spatial block placement • Short replay loop',
    verdict:
      'A clean Popular candidate with familiar rules, good mobile readability, and a clear reason to retry.',
  }),

  '/kaixinlian': descHtml({
    overview:
      'Happy elimination is a bright match-and-clear game focused on easy recognition and satisfying board cleanup. The name is simple, but the Popular placement deserves more specific guidance.',
    gameplay:
      'Scan the board edges first, then build clears that unlock crowded center spaces. Save boosters or special pieces for clusters instead of spending them on isolated matches.',
    controls:
      'Tap/click matching pieces or swap adjacent tiles depending on the level mode.',
    audience:
      'Casual players who want cheerful eliminate gameplay with forgiving restarts.',
    features:
      'Popular carousel visibility • Match-and-clear goals • Bright board feedback • Family-friendly tone',
    verdict:
      'A safe, accessible Popular title that fills the classic casual puzzle role well.',
  }),

  '/coreball': descHtml({
    overview:
      'coreball is a precision clicker about launching pins into a rotating core without hitting pins already attached. The concept is tiny, but timing gets tense quickly.',
    gameplay:
      'Watch the rotation speed before firing. When the core changes direction or tightens spacing, wait for the widest gap rather than tapping on rhythm alone.',
    controls:
      'Single tap/click or spacebar-style input fires the next pin; retry is immediate after a collision.',
    audience:
      'Reflex players, timing-game fans, and anyone who likes minimalist high-score challenges.',
    features:
      'Popular carousel exposure • One-tap precision • Rotating obstacle timing • Instant restart',
    verdict:
      'A compact skill test that works especially well for short mobile sessions.',
  }),

  '/ljsp': descHtml({
    overview:
      'Hexagonal shards is a spatial eliminate puzzle built around hex-style pieces and careful fitting. Its Popular placement and featured flag make the shape language worth explaining upfront.',
    gameplay:
      'Think in clusters instead of straight lines. Rotated or angled pieces can block future placements, so leave flexible spaces near the center when possible.',
    controls:
      'Drag or tap pieces into the board; use restart when the remaining shapes no longer fit cleanly.',
    audience:
      'Players who enjoy block puzzles but want a board that feels different from square-grid 1010 games.',
    features:
      'Popular + featured exposure • Hex-shaped spatial planning • Puzzle/eliminate crossover • Clear visual feedback',
    verdict:
      'A more distinctive puzzle option for Popular, with enough shape variety to stand apart from standard match games.',
  }),

  '/viking-clash': descHtml({
    overview:
      'Clash Of Vikings is a compact action-strategy battle about smashing enemy towers while protecting your own. It is one of the first visible Action category cards on the home page.',
    gameplay:
      'Send attacks when the enemy lane is exposed, then shift attention back to defense before a counter-push lands. Good timing matters more than spending every unit the moment it appears.',
    controls:
      'Tap/click cards, units, or ability buttons as they charge; desktop players can use mouse selection for faster reactions.',
    audience:
      'Players who like light strategy, tower pressure, and Viking battle themes without a long campaign setup.',
    features:
      'Home category exposure • Tower attack + defense • Short tactical rounds • Browser-friendly action',
    verdict:
      'A stronger first Action-section impression than the old template copy, with clear stakes and a recognizable fantasy hook.',
  }),
}
