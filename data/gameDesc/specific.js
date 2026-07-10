import { descHtml } from './format.js'

/**
 * Per-game copy for titles without hand-tuned overrides in overrides.js.
 * Each entry must describe that game's actual loop, controls, and audience — not category boilerplate.
 * @type {Record<string, string>}
 */
export const SPECIFIC_DESC = {
  '/rhino': descHtml({
    overview:
      'Rhino skating rink is a bright eliminate board set on ice: swap adjacent tiles so rhinos and rink pieces line up in rows or columns before your move counter hits zero.',
    gameplay:
      'Early boards teach one special tile at a time—frozen blocks, line clears, or color bombs depending on the stage. Plan two-step swaps when a single match would waste a bonus piece on the wrong color.',
    controls:
      'Tap or click two neighboring tiles to swap them. On phones, use deliberate taps; mis-swaps cost moves on tighter levels.',
    audience:
      'Match-3 fans and younger players who like animal themes. No realistic violence—just cartoon rhinos and ice-rink colors.',
    features:
      'Ice-rink skin • Move-limited stages • Chain clears • One-hand mobile play',
    verdict:
      'A straightforward eliminate title when you want cute art without a long tutorial.',
  }),

  '/cwdyj': descHtml({
    overview:
      'Pet Rescue Saga is a rescue-themed match game: clear colored blocks beneath cages or pet markers so friendly animals drop to safety before moves run out.',
    gameplay:
      'Look for vertical setups that drop multiple pets in one cascade. Blockers often need a adjacent match twice—chip away outer layers before spending special tiles.',
    controls:
      'Click or tap two adjacent pieces to swap. Power-ups trigger from on-screen buttons once charged.',
    audience:
      'Casual puzzle players and kids who enjoy pet themes. Supervise around third-party ads inside the embed.',
    features:
      'Rescue objectives • Cascading clears • Special boosters • Short level bursts',
    verdict:
      'Best when you want a familiar pet-rescue loop without installing a native app.',
  }),

  '/ai': descHtml({
    overview:
      'Confectionery Cupid is a sweets-themed match-3: line up candies and pastries to trigger cupid boosters and clear frosting blockers across bakery boards.',
    gameplay:
      'Combine four- or five-piece matches to spawn striped or wrapped treats. Save cupid arrows for boards where blockers sit under multiple layers.',
    controls:
      'Swap candies with tap/click. Some stages add a “shuffle” or hint button at the bottom of the playfield.',
    audience:
      'All-ages casual players who like colorful food themes. Fine for teens; young children may need help reading move limits.',
    features:
      'Match-3 chains • Pastry art • Booster combos • Mobile-friendly grid',
    verdict:
      'Light confectionery matching for a ten-minute sugar-rush session—virtual only.',
  }),

  '/cjrst': descHtml({
    overview:
      'Super chromosome is a biology-flavored eliminate puzzle: match gene-style tiles and chromosome pairs to clear lab boards before the experiment timer ends.',
    gameplay:
      'Stages introduce locked cells that only open after neighboring clears. Pair color-matched “strands” when the board splits into two zones.',
    controls:
      'Standard swap controls on adjacent tiles; some levels use tap-to-select then tap-to-move for precision on small phones.',
    audience:
      'Students and puzzle fans who enjoy science skins. Educational flavor only—not a biology course.',
    features:
      'Science theme • Layered blockers • Timed and move-limited modes • Clear visual feedback',
    verdict:
      'A niche match title for players who like lab aesthetics with their eliminate mechanics.',
  }),

  '/candyrain': descHtml({
    overview:
      'Candy crushed world drops a rain of sweets: match falling or grid-locked candies quickly before the pile reaches the top line.',
    gameplay:
      'When pieces rain downward, prioritize matches that open space at the ceiling. Rainbow candies or bombs—when they appear—should hit clustered colors, not singletons.',
    controls:
      'Tap/click swaps; on rain modes, react quickly with one-thumb play in portrait.',
    audience:
      'Fast-match fans who want arcade pressure rather than slow planning. Better for older kids and adults—pacing can feel frantic.',
    features:
      'Candy rain mechanic • Combo scoring • Bright palette • Quick restarts',
    verdict:
      'Pick this when you want eliminate gameplay with a time-pressure twist.',
  }),

  '/mmsz': descHtml({
    overview:
      'Adorable water thief is a path-and-pipe lite puzzle: route water from a source to thirsty plants or targets while a cute character “steals” flow if you leave gaps.',
    gameplay:
      'Rotate or place pipe segments before opening the valve. Watch which outlets actually reach the goal—some decoy paths waste pressure.',
    controls:
      'Tap tiles to rotate pipes or drag segments into slots depending on the stage layout shown at start.',
    audience:
      'Puzzle players who like water-logic games without heavy math. Suitable for kids with reading help on later rules.',
    features:
      'Pipe routing • Cute character art • Level goals • Gentle difficulty ramp',
    verdict:
      'A calm logic break between faster arcade titles on the site.',
  }),

  '/qqppp': descHtml({
    overview:
      'Balloon Crack! Crack! Crack! is a pop-the-target reflex game: tap clusters of matching balloons before they rise off-screen or before a fuse runs out.',
    gameplay:
      'Chains pop faster when you hit groups of three or more the same color. Avoid popping trap balloons that subtract time or points— they are usually a darker shade.',
    controls:
      'Tap or click balloons directly. No keyboard needed; works best in portrait on phones.',
    audience:
      'Young players and anyone who likes satisfying pop feedback. Very low violence—just balloons.',
    features:
      'Color-match popping • Rising-board pressure • Short rounds • Instant retry',
    verdict:
      'Great filler when you want loud, cheerful feedback in under five minutes.',
  }),

  '/qcds': descHtml({
    overview:
      'Excellent cut the chef is a slice-timing arcade game: swipe through flying ingredients while avoiding bombs or rotten food tossed across the kitchen.',
    gameplay:
      'Multi-slice combos build score multipliers. Miss three good items or hit a bomb and the round ends—watch the arc to predict landing points.',
    controls:
      'Drag or swipe across the screen to cut; mouse users click-drag. Landscape often gives more reaction time.',
    audience:
      'Fans of fruit-slice arcade games. Cartoon kitchen theme; mild cartoon “fail” animations. Fine for teens; supervise very young kids around fast cuts.',
    features:
      'Swipe slicing • Combo chains • Kitchen hazards • Score attack',
    verdict:
      'Arcade slicing with chef humor—skill-based, not story-driven.',
  }),

  '/qqq': descHtml({
    overview:
      'Pick up the money is a lane-timing collector: move your character left and right to grab coins and bills while dodging traps or closing gates.',
    gameplay:
      'Some lanes speed up after each pickup. Greedy paths that chase every coin may trap you—sometimes skipping a row is safer.',
    controls:
      'Arrow keys or on-screen left/right buttons; a few builds use tap-left/tap-right halves of the screen.',
    audience:
      'Casual score-chasers. Money is cartoon coins only—no real gambling or cash-out mechanics on Nextupdates Games.',
    features:
      'Lane dodging • Coin multipliers • Increasing speed • One-life rounds',
    verdict:
      'Simple greed-and-dodge loop for quick high-score attempts.',
  }),

  '/dzt': descHtml({
    overview:
      'Small ball to eat diamonds is a rolling-ball collector: steer a tiny sphere through platforms to gather gems while avoiding pits and moving obstacles.',
    gameplay:
      'Momentum matters—short taps keep you on narrow bridges. Diamonds often sit on riskier outer edges worth the detour only when you have recovery space.',
    controls:
      'Tilt-style touch or arrow keys to roll; some levels add a jump button for small gaps.',
    audience:
      'Players who like minimalist physics toys. Good for older kids and adults; precision jumps can frustrate very young players.',
    features:
      'Physics rolling • Gem targets • Compact levels • Fast restart',
    verdict:
      'A tight agile challenge when you want “one more try” platform rolling.',
  }),

  '/yjsk': descHtml({
    overview:
      'Sharp eyes and agile hands is a reaction test: spot the odd icon, moving target, or color mismatch and tap it before the timer bar empties.',
    gameplay:
      'Rounds add decoys that look similar—focus on shape outlines, not just color. Speed bonuses reward consecutive correct taps without misses.',
    controls:
      'Single-finger taps on the correct target; keyboard builds may use number keys mapped to quadrants.',
    audience:
      'All ages for short brain-teaser sessions. Helpful for kids practicing visual discrimination; no violent content.',
    features:
      'Spot-the-difference speed • Streak scoring • Escalating pace • Session under five minutes',
    verdict:
      'Ideal when you want a reflex quiz rather than a long level map.',
  }),

  '/tzwys': descHtml({
    overview:
      'Collect clothes is a dress-up collector: tap falling garments or rack items that match the outfit prompt before the wardrobe timer expires.',
    gameplay:
      'Wrong picks may subtract time or swap the target look. Complete sets (hat + top + shoes) for bonus stars when the stage rules show a full outfit goal.',
    controls:
      'Tap items on screen; drag-and-drop variants let you pull pieces onto a mannequin silhouette.',
    audience:
      'Fashion and dress-up fans, mostly casual all-ages play. No mature themes—cartoon clothing only.',
    features:
      'Outfit matching • Timed rounds • Star ratings • Bright wardrobe UI',
    verdict:
      'Light fashion play for players who enjoy collection checklists.',
  }),

  '/pmdtw': descHtml({
    overview:
      'PM Great escape is a side-scrolling escape runner: jump gaps, duck barriers, and grab keys to unlock exit doors while hazards chase from behind.',
    gameplay:
      'Memorize obstacle sequences after a failed run—patterns repeat. Keys often sit slightly off the safe line; grab them only when the lane ahead is clear.',
    controls:
      'Jump and slide buttons on mobile; arrow keys plus space/up for jump on desktop.',
    audience:
      'Runner fans who like mild cartoon peril without gore. Suitable for teens; fast traps may frustrate younger kids.',
    features:
      'Escape pacing • Key-and-door goals • Pattern learning • Quick restarts',
    verdict:
      'A classic “reach the exit” agile title for short adrenaline bursts.',
  }),

  '/pklxj': descHtml({
    overview:
      'Cool running adventure is an endless lane runner: dodge traffic, leap over barriers, and slide under signs while distance score climbs.',
    gameplay:
      'Power-ups like magnets or shields appear in center lanes—line up early. Coin lines tempt risky paths; skip them when speed jumps after 500 meters.',
    controls:
      'Swipe left/right/up/down or use arrow keys; some builds map jump to tap and lane change to tilt.',
    audience:
      'Endless-runner fans of all ages. Cartoon collisions—no realistic injury depictions.',
    features:
      'Three-lane running • Distance scoring • Power-ups • Mobile swipe controls',
    verdict:
      'Dependable runner when you want distance bragging rights in one sitting.',
  }),

  '/wjsw': descHtml({
    overview:
      'Be true to yourself is a narrative clicker: tap through choices and rhythm prompts that branch a short story about sticking to your path.',
    gameplay:
      'Alternate between dialogue picks and timing clicks when icons pulse. Endings change based on two or three key decisions—replay to see another route.',
    controls:
      'Mouse clicks or taps on highlighted choices and beat markers; no complex combos.',
    audience:
      'Players who like light story games without heavy reading. Teen-friendly themes; preview first with younger kids for text density.',
    features:
      'Branching micro-story • Rhythm tap beats • Multiple endings • Browser-short playtime',
    verdict:
      'A thoughtful clicker-adventure hybrid for a single coffee break.',
  }),

  '/cutfruit': descHtml({
    overview:
      'Crazy cut fruit is a swipe-slice arcade game: cut flying fruit for points while avoiding bombs that end the combo or the round.',
    gameplay:
      'Slice multiple fruits in one swipe for combo multipliers. Hold combos by alternating cut directions; bombs usually travel with darker skins or fuse icons.',
    controls:
      'Click-drag or finger swipe across the playfield. Works in landscape on tablets for wider arcs.',
    audience:
      'Arcade fans who know fruit-slice games. Mild cartoon splatter—fine for teens; supervise young children if sensitive to fast motion.',
    features:
      'Combo slicing • Bomb hazards • Score attack • Construct 2 browser build',
    verdict:
      'Fast reflex slicing when you want immediate score feedback.',
  }),

  '/huaban': descHtml({
    overview:
      'My skate shoes is a skate-trick side scroller: ollie gaps, grind rails, and land flips to reach the finish without wiping out.',
    gameplay:
      'Timing jumps at ramp lips matters more than holding speed. Some levels hide alternate rails with coin clusters—learn the safe line first, then chase extras.',
    controls:
      'Jump and trick buttons on HUD; keyboard often maps jump to space and grind to down arrow while moving.',
    audience:
      'Skate and sports fans. Cartoon falls—no realistic injury. Best for kids 8+ who can handle timing precision.',
    features:
      'Side-scrolling skate • Trick scoring • Rail grinds • Level checkpoints',
    verdict:
      'Skateboarding flair without a simulation learning curve.',
  }),

  '/68xn': descHtml({
    overview:
      'Bird Jump is a flap-timing flyer: tap to rise, release to fall, and thread a cartoon bird through pipe or pillar gaps for a distance score.',
    gameplay:
      'Rhythm beats panic—short taps keep altitude steady. The gap center is safer than hugging the top; lower gaps often follow high ones.',
    controls:
      'Tap/click anywhere to flap; no other buttons in classic mode.',
    audience:
      'All ages who enjoy hard-but-fair one-button games. Non-violent; failure is a gentle bump animation.',
    features:
      'One-button control • Endless score • Instant restart • Portrait mobile layout',
    verdict:
      'Perfect “one more try” filler—simple rules, steep skill ceiling.',
  }),

  '/hcrdtw': descHtml({
    overview:
      'Match people escape is a hybrid puzzle: match pairs of character tiles to clear paths, then guide survivors through unlocked exits before a pursuer closes in.',
    gameplay:
      'Clear matches near doors first when a timer chases you. Some tiles block movement until their pair is removed—plan match order like a sliding puzzle.',
    controls:
      'Tap pairs to match; arrow keys or swipe to move characters once paths open.',
    audience:
      'Puzzle-adventure players who like mild suspense. Cartoon chase theme—suitable for teens; may feel tense for very young kids.',
    features:
      'Match pairs + escape • Timed pressure • Maze routing • Two-phase levels',
    verdict:
      'More strategic than a pure match-3 thanks to the escape layer.',
  }),

  '/tdlxj': descHtml({
    overview:
      'Potatoes to take risks is a risk-reward timing game: launch or roll potatoes across gaps and traps to reach a goal pot, betting on narrower shortcuts.',
    gameplay:
      'Safe routes score less but save lives; risky ramps offer bonus stars if you release at the green marker. Learn each slope’s sweet spot through failed launches.',
    controls:
      'Hold to charge power, release to launch; some stages use angle arrows instead of power bars.',
    audience:
      'Casual physics fans. Silly potato theme suits all ages; frustration comes from precision, not content.',
    features:
      'Charge-and-release physics • Risk shortcuts • Star goals • Humorous art',
    verdict:
      'Short physics comedy for players who like gambling on tighter lines.',
  }),

  '/gdzmn': descHtml({
    overview:
      'Let yourself have a villa is a click-to-build decorator: place rooms, furniture, and garden pieces on a plot until you hit the villa rating goal.',
    gameplay:
      'Budget coins limit each layout—cheap items fill space; premium pieces spike score. Rotate furniture before confirming placement; overlaps sometimes invalidate a star.',
    controls:
      'Tap catalog icons, then tap the grid to place; drag to move, rotate handle on selected items.',
    audience:
      'Relaxing creative play for teens and adults. No combat—pure building fantasy.',
    features:
      'Room placement • Budget scoring • Garden tiles • Undo-friendly edits',
    verdict:
      'Unwind with virtual home design when you do not want timers.',
  }),

  '/luomazhiyue': descHtml({
    overview:
      'Romance in Rome is a dress-up stroll through cartoon Rome: pick outfits and accessories that match scene prompts at landmarks like cafes and piazzas.',
    gameplay:
      'Each scene scores on category tags (casual, elegant, travel). Unlock new accessories by hitting two-star ratings on earlier locations.',
    controls:
      'Tap wardrobe categories, then tap items to equip; pinch or buttons to zoom the character preview.',
    audience:
      'Dress-up and travel aesthetic fans. All-ages fashion fantasy—no mature romance mechanics.',
    features:
      'Scene-based styling • Roman backdrops • Star ratings • Unlockable accessories',
    verdict:
      'Light fashion tourism for players who enjoy outfit scoring.',
  }),

  '/hdcs': descHtml({
    overview:
      'Pirate legend is a casual pirate idle-adventure: tap to battle cartoon ships, collect loot, and upgrade crew stats between short sea encounters.',
    gameplay:
      'Alternate tapping during combat windows with spending loot on hull and cannon upgrades. Boss waves need upgraded health before damage boosts.',
    controls:
      'Tap/click attack prompts and menu upgrade buttons; battles are not twin-stick.',
    audience:
      'Kids and teens who like pirate themes without realistic violence. Ship battles are stylized—no blood.',
    features:
      'Tap combat • Ship upgrades • Loot loops • Colorful pirate UI',
    verdict:
      'Easy pirate power fantasy for a few upgrade cycles.',
  }),

  '/zsj': descHtml({
    overview:
      'Frantic tree planting is a clicker eco toy: tap empty soil plots to plant saplings, then water them before a dryness meter hits red.',
    gameplay:
      'Trees mature into coin generators—reinvest quickly to unlock faster species. Random events like pests need a tap to clear before they spread.',
    controls:
      'Tap plots and tool icons; no keyboard required.',
    audience:
      'All-ages calming clicker. Environmental theme without heavy messaging.',
    features:
      'Plant-and-water loop • Pest taps • Species unlocks • Idle coin growth',
    verdict:
      'Satisfying greenery clicker when you want zero combat.',
  }),

  '/dandan': descHtml({
    overview:
      'New eggs fly high is a launch physics game: fling eggs from a slingshot or cannon over obstacles to land in nests or targets.',
    gameplay:
      'Angle and power matter on windy stages—watch the breeze arrow. Cracking an egg resets the try; soft landings in nests count as clears.',
    controls:
      'Drag slingshot backward to aim, release to fire; keyboard variants use angle keys plus space.',
    audience:
      'Physics puzzle fans and kids who like silly egg humor. Cartoon breaks only—no gore.',
    features:
      'Slingshot physics • Wind modifiers • Nest targets • Level star ratings',
    verdict:
      'Charming launcher puzzles with a goofy egg theme.',
  }),

  '/sdmj': descHtml({
    overview:
      'Christmas hens is a holiday clicker: tap hens to lay gifts, collect coins, and buy coop upgrades during a snowy farm scene.',
    gameplay:
      'Combo taps when hens glow for bonus presents. Spend earnings on auto-feeders so you can focus on timed gift requests from the list on the left.',
    controls:
      'Tap hens and upgrade buttons; drag gifts to request slots when prompted.',
    audience:
      'Seasonal fun for all ages. Farm humor—great for short family sessions in December.',
    features:
      'Holiday clicker • Gift requests • Coop upgrades • Snowy art',
    verdict:
      'Festive tapping when you want Christmas vibes without a story mode.',
  }),

  '/stacking': descHtml({
    overview:
      'Happy stacking is a balance stacker: drop moving blocks on a tower and stop each piece as centered as possible to keep the stack from tipping.',
    gameplay:
      'Overhang gets sliced off—narrower tops make the next drop harder. Perfect stops may freeze the piece briefly as a reward.',
    controls:
      'Tap or click when the sliding block aligns over the tower; timing only—no drag.',
    audience:
      'All ages. Gentle physics failure—blocks fall cartoonishly without characters.',
    features:
      'Timing stacks • Overhang trim • Endless height score • One-button play',
    verdict:
      'Classic stacker satisfaction in a browser tab.',
  }),

  '/xyhk': descHtml({
    overview:
      'Sunflower open is a growth clicker: tap soil and sunlight icons to grow a sunflower from seed to bloom while warding off pests.',
    gameplay:
      'Balance water and sun meters—over-tapping one resource stalls growth. Bloom stage triggers a photo score based on petal symmetry mini-game.',
    controls:
      'Tap resource buttons and pests when they appear; occasional swipe to “prune” dead leaves.',
    audience:
      'Relaxing play for kids and adults. Nature theme, no conflict beyond cartoon bugs.',
    features:
      'Growth meters • Pest taps • Bloom scoring • Pastel garden art',
    verdict:
      'Slow, cheerful clicking for decompressing between faster games.',
  }),

  '/hldy': descHtml({
    overview:
      'Happy fishing is a casual angling game: cast into a pond, watch the bobber, and tap to hook fish when the bite indicator flashes.',
    gameplay:
      'Different lures attract rarer species shown in the journal. Reel minigame keeps tension in the green zone—release too early and the fish escapes.',
    controls:
      'Tap to cast, tap again to hook, hold/release or tilt during reel depending on HUD arrows.',
    audience:
      'All-ages fishing fantasy. No blood—cartoon fish bounce into your bucket.',
    features:
      'Cast-and-reel loop • Species journal • Lure swaps • Calm pond scenery',
    verdict:
      'Low-stress fishing when you want ambient water sounds and collection.',
  }),

  '/jtlq': descHtml({
    overview:
      'Street basketball is a hoop-timing shooter: drag to aim arc and power, then release to sink street-court baskets before the shot clock expires.',
    gameplay:
      'Bank shots off the backboard when defenders slide into the direct lane. Streak bonuses multiply after three swishes without a miss.',
    controls:
      'Click-drag or finger drag from the player to set angle; release to shoot. Some builds add a power meter you stop with a second tap.',
    audience:
      'Sports fans and kids who like arcade basketball. Cartoon street setting—no rough language in UI.',
    features:
      'Arc physics • Shot clock • Streak multipliers • Urban court backdrop',
    verdict:
      'Quick hoops fix without a full season mode.',
  }),

  '/ttfc': descHtml({
    overview:
      'Speed every day is a lane-driving score chase: weave through traffic, collect coins, and survive as velocity ramps on a multi-lane highway.',
    gameplay:
      'Draft behind trucks for brief speed boosts when the game supports slipstream. Coin lanes often align with tighter gaps—take them only with clear lookahead.',
    controls:
      'Left/right arrows or swipe lanes; some builds add nitro on an on-screen button.',
    audience:
      'Driving fans who want arcade dodging, not simulation. Cartoon crashes—best for teens; fast traffic may feel intense for young kids.',
    features:
      'Endless highway • Coin pickups • Speed ramp • Lane-swap controls',
    verdict:
      'Highway reflex driving for distance and coin high scores.',
  }),

  '/cbd': descHtml({
    overview:
      'Pull out bandages is a careful-timing medical mini-game: remove colored bandages in the right order without touching sensitive zones that flash red.',
    gameplay:
      'Follow the sequence arrows on each strip—pulling out of order triggers a wince meter. Faster clean pulls earn three stars; hesitation costs time bonuses.',
    controls:
      'Click or tap a bandage edge and drag outward along the arrow direction.',
    audience:
      'Older kids and teens who like precision toys. Mild cartoon “ouch” feedback—not realistic surgery.',
    features:
      'Order-based pulls • Star timing • Clinic cartoon art • Short levels',
    verdict:
      'Oddball dexterity puzzle with a light medical theme.',
  }),

  '/fkbttz': descHtml({
    overview:
      'Crazy ice bucket challenge is a reflex dare game: tap to dump ice water on cue while avoiding fake-out buttons and shrinking timing windows.',
    gameplay:
      'Memorize color patterns that mean “safe dump” versus “wait.” Charity-themed score counters are fictional—pure arcade scoring only.',
    controls:
      'Tap the highlighted bucket or player icon when the ring closes on the target zone.',
    audience:
      'Teens and adults who remember the meme. Cold-splash cartoons—fine for kids who are not startled by sudden animations.',
    features:
      'Rhythm timing • Fake-out rounds • Meme humor • Score streaks',
    verdict:
      'Party-style tapping built around a single gag—best in tiny doses.',
  }),

  '/hxsdlr': descHtml({
    overview:
      'Awaken Santa Claus is a Christmas tapper: wake a sleeping Santa by tapping gifts, bells, and elves in the order shown before the magic meter fades.',
    gameplay:
      'Sequences grow longer each stage. Wrong taps reset the combo but not the whole level—use that to learn the pattern.',
    controls:
      'Tap icons as they light up; some rounds add hold-to-charge on the final bell tap.',
    audience:
      'Holiday fun for families. Non-violent seasonal theme suitable for young children with help on faster rounds.',
    features:
      'Sequence memory • Christmas art • Combo scoring • Gentle fail state',
    verdict:
      'Seasonal reflex memory for short December sessions.',
  }),

  '/HeroRush': descHtml({
    overview:
      'Car Go Go Go is a lane-switch racer: steer a cartoon car through three lanes of traffic, grab fuel cans, and survive as traffic density rises.',
    gameplay:
      'Fuel pickups extend the run; collisions slow you until you recover. Higher speeds appear after distance milestones—plan lane changes early.',
    controls:
      'Swipe or tap left/right lanes; keyboard uses arrow keys without brake in most builds.',
    audience:
      'Kids and teens who like arcade driving. Bump animations only—no realistic crash damage.',
    features:
      'Three-lane dodge • Fuel pickups • Distance scoring • Bright vehicle art',
    verdict:
      'Simple car rush when you want endless road survival.',
  }),

  '/fxyxl': descHtml({
    overview:
      'Pilot training is a light flight trainer: keep a plane level through rings or landing guides while managing throttle and pitch on short courses.',
    gameplay:
      'Approach rings from the center to count them—grazing edges may fail the checkpoint. Landing stages need flare timing: cut throttle near the runway marker.',
    controls:
      'Up/down or W/S for pitch; tap buttons for throttle boost and brake; tilt optional on mobile.',
    audience:
      'Aviation curious players—not a real flight sim. Fine for teens; precision may frustrate younger kids.',
    features:
      'Ring courses • Landing challenges • Throttle control • 3D-lite cockpits',
    verdict:
      'Intro aerial skills without a simulator manual.',
  }),

  '/bmbmt': descHtml({
    overview:
      'Zebras climb trees is a vertical climber: bounce a zebra between trunks and branches to reach fruit while avoiding snapping twigs and sleepy owls.',
    gameplay:
      'Wall-jump timing sets height—tap jump at the branch edge for max lift. Fruit clusters near owls are bait unless you stun them with a mid-air dash power-up.',
    controls:
      'Jump button plus left/right to steer mid-air; some builds map to space and arrows.',
    audience:
      'Kids who like silly animal platformers. Cartoon falls with no injury detail.',
    features:
      'Vertical climbing • Animal humor • Fruit collectibles • Power-up dashes',
    verdict:
      'Whimsical climber for players who enjoy oddball premises.',
  }),

  '/3dboxing': descHtml({
    overview:
      'Generation of boxing king is a 3D-lite boxing arcade match: jab, hook, and block against a CPU opponent through timed rounds with a visible stamina bar.',
    gameplay:
      'Blocking reduces damage but drains stamina—mix defense with counter hooks when the rival flashes red after a wild swing. Knockdowns reset standing counts in classic round structure.',
    controls:
      'On-screen punch and block buttons; keyboard builds map jab/hook to keys shown in the corner tutorial.',
    audience:
      'Teens and adults who want sports combat without gore. Cartoon boxing—no blood; not for young children who may find punching themes too intense.',
    features:
      'Round-based fights • Stamina meter • 3D ring camera • Quick rematch',
    verdict:
      'Arcade boxing for a few rounds—listed in Action/Sports, not on the home page.',
  }),

  '/diandeng': descHtml({
    overview:
      'Strongest light bulb is a connection puzzle: rotate wire segments and switches so power flows from the battery to the bulb without shorting crossed lines.',
    gameplay:
      'Later boards add splitters that power multiple bulbs in sequence. Flip switches only after tracing the full path—premature toggles can lock you out until reset.',
    controls:
      'Tap tiles to rotate wires; drag switches where the build allows sliding connectors.',
    audience:
      'Logic puzzle fans of all ages. Electrical theme is abstract—no shock imagery.',
    features:
      'Circuit routing • Rotation puzzles • Multi-bulb goals • Minimalist lab UI',
    verdict:
      'Brain-teaser wiring for players who like Sokoban-style planning.',
  }),

  '/pkq': descHtml({
    overview:
      'Hit Pikachu is a quick-reaction whack-a-mole style game: cartoon critters pop from holes and you tap them before they duck away. Rounds stay short and score-focused.',
    gameplay:
      'Speed ramps up as your combo grows—prioritize targets that stay visible longest and avoid empty taps that break streaks. Bonus icons may appear briefly between waves.',
    controls:
      'Tap or click each target as it emerges. On phones, use one-thumb taps and keep the playfield unobstructed by browser chrome.',
    audience:
      'Casual players who enjoy reflex mini-games and light anime-style presentation. Fine for supervised kids; ads may appear inside the embed.',
    features:
      'Whack-a-mole loop • Combo scoring • Short sessions • Touch-friendly • Instant restart',
    verdict:
      'A snappy leisure pick when you want tap reflex fun without learning a long ruleset.',
  }),

  '/qingwa': descHtml({
    overview:
      'Little frog crossing the river is a classic river-crossing logic puzzle: move a frog, wolves, sheep, and other pieces across a raft without leaving incompatible pairs alone on either bank.',
    gameplay:
      'Only one or two pieces ride the raft per trip—the frog usually rows. If wolves outnumber sheep on a shore, the puzzle fails; plan ferry order like the traditional brain teaser.',
    controls:
      'Tap the piece to board, tap the raft to cross, tap to disembark. Undo may appear as a back arrow on some levels.',
    audience:
      'Puzzle lovers and students learning logic riddles. Non-violent when rules are followed—failure is a gentle reset message.',
    features:
      'River-crossing logic • Multiple character rules • Step counter • Classic brain-teaser format',
    verdict:
      'A thinking puzzle rather than an action game—ideal when you want a slow, smart challenge.',
  }),
}

/** @param {string} src */
export function specificDescForSrc(src) {
  return SPECIFIC_DESC[src] || null
}
