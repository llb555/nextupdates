/**
 * Category-specific copy slots (composed with per-game layouts in compose.js).
 * @param {string} name
 * @param {object} [game]
 */
export function contentForType(type, name, game) {
  const tagHint = (game?.tag || '').split(',')[0]?.trim() || type
  const builders = {
    Action: () => ({
        overview: [
          `${name} is a browser-based action game built around real-time movement, enemy pressure, and short level loops you can finish in one sitting.`,
          `Unlike slow strategy titles, ${name} rewards quick reads: where the next hazard spawns, which lane is safe, and when to use a power-up before a wave closes in.`,
        ],
        gameplay: [
          `Most sessions in ${name} escalate speed or enemy density every few minutes so you are always adjusting. Combos, score multipliers, or wave clears give you a reason to retry after a mistake instead of quitting.`,
          `When you fail, restarts are instant—use the next run to test a safer opening route or a more aggressive opener depending on how the stage is scored.`,
        ],
        controls: [
          `Desktop players usually move with arrow keys or WASD and fire with click or spacebar; mobile builds show on-screen sticks and large fire buttons.`,
          `If controls feel laggy, close other tabs and try fullscreen—the embed runs locally in your browser but still competes for GPU time with heavy pages.`,
        ],
        audience: [
          `Best for teens and adults who want arcade energy without installing a client. Families can supervise younger players when ads appear inside the partner iframe.`,
          `If you prefer calm puzzles, browse our Puzzle or Leisure shelves after ${name}; if you want more like this, filter Action on the home page.`,
        ],
        features: [
          `Fast browser load • Touch and keyboard support • Score-chasing replay • ${tagHint}-style pacing • No download required`,
        ],
        verdict: [
          `${name} is a solid pick when you want reflex gameplay for five to fifteen minutes. Learn the basics on the first stage, then push for a personal best when you understand the fail condition.`,
        ],
      }),

    Shooting: () => ({
        overview: [
          `${name} puts you in a lightweight shooter that runs entirely in the browser—clear waves, protect a base, or survive an endless scroll of targets.`,
          `Shooter design in ${name} usually telegraphs danger with color, sound, or movement speed so you can dodge before your health bar melts.`,
        ],
        gameplay: [
          `Early waves teach one enemy type at a time; later mixes force you to prioritize targets instead of spraying randomly.`,
          `Ammo limits, reload pauses, or overheating mechanics—when present—add timing decisions on top of aim.`,
        ],
        controls: [
          `Move with arrows or a virtual stick; aim with mouse, drag-to-aim, or auto-fire depending on the build. Check the in-game overlay the first time you spawn.`,
        ],
        audience: [
          `Fans of classic shmups, tower hybrids, and lane defenders who want something playable on a lunch break.`,
        ],
        features: [
          `Readable bullet patterns • Wave progression • Mobile + desktop • Quick rematch • Browser-native delivery`,
        ],
        verdict: [
          `If score attacks and visible difficulty ramps motivate you, ${name} belongs in your Shooting rotation on Nextupdates Games.`,
        ],
      }),

    Puzzle: () => ({
        overview: [
          `${name} is a thinking-first puzzle: match tiles, route paths, or hit a target number before moves or time run out.`,
          `Puzzle levels in ${name} are designed to be restarted cheaply—experimentation is part of the fun, not a penalty.`,
        ],
        gameplay: [
          `Early boards introduce a single rule; mid-game stages stack constraints so you plan two or three steps ahead.`,
          `Look for bonus objectives tucked off the main path; they often unlock higher scores without being mandatory to finish.`,
        ],
        controls: [
          `Click, tap, or drag pieces; some modes accept keyboard shortcuts for undo or hints when the developer enabled them.`,
        ],
        audience: [
          `Commuters, students, and anyone who wants calm focus instead of reflex-heavy action.`,
        ],
        features: [
          `Gentle learning curve • Clear visual feedback • Short sessions • Instant restart • Works one-handed on phones`,
        ],
        verdict: [
          `${name} is ideal when you want mental engagement without adrenaline spikes.`,
        ],
      }),

    Eliminate: () => ({
        overview: [
          `${name} sits in our match-and-clear family: swap, shoot, or chain pieces to empty the board before you run out of moves or time.`,
          `Color clarity matters in ${name}—special tiles and combo cascades should be easy to spot even on smaller phone screens.`,
        ],
        gameplay: [
          `Scan for moves that create two-step chains rather than single clears; planners routinely outscore clickers on higher stages.`,
          `When a level introduces a new blocker piece, spend one turn testing how it interacts before chasing the main objective.`,
        ],
        controls: [
          `Point-and-click or tap to select; some variants use swipe-to-aim for bubble shooters or launchers.`,
        ],
        audience: [
          `Casual players who enjoy Candy-style clarity; supervise younger kids around third-party ads inside the play frame.`,
        ],
        features: [
          `Bright boards • Combo scoring • Level goals • Pick-up-and-play • Familiar eliminate loop`,
        ],
        verdict: [
          `${name} delivers a dependable eliminate session with zero install friction.`,
        ],
      }),

    Adventure: () => ({
        overview: [
          `${name} mixes light exploration with stage goals—reach an exit, collect keys, or survive hazards across a short adventure arc.`,
          `Adventure pacing here favors bite-sized maps over open-world grinding, which suits browser play.`,
        ],
        gameplay: [
          `Read the layout before rushing: traps, moving platforms, and enemy patrols often have safe timing windows.`,
          `Checkpoints or generous respawns keep failure educational instead of punishing.`,
        ],
        controls: [
          `Directional movement on keys or a pad; jump and action buttons when the HUD shows them.`,
        ],
        audience: [
          `Players who like character progression vibes without committing to a 40-hour RPG.`,
        ],
        features: [
          `Stage variety • Discoverable secrets • Family-friendly tone • Quick reload • Cross-device play`,
        ],
        verdict: [
          `${name} is a friendly adventure snack—clear a stage, feel progress, return later.`,
        ],
      }),

    Casual: () => ({
        overview: [
          `${name} targets relaxed play: simple rules, bright art, and rounds that fit into a few minutes between tasks.`,
          `Casual design means the game teaches while you play—text tutorials stay short and skippable.`,
        ],
        gameplay: [
          `Difficulty usually ramps slowly; the first three rounds exist to build confidence before any real challenge appears.`,
          `High scores or star ratings give light motivation without competitive pressure.`,
        ],
        controls: [
          `Mostly one-finger taps or single-button mouse play; HUD labels explain any secondary actions.`,
        ],
        audience: [
          `Anyone unwinding after work, parents with kids nearby, or first-time browser gamers testing Nextupdates Games.`,
        ],
        features: [
          `Low friction start • Short rounds • Clear goals • Phone-friendly UI • Instant replay`,
        ],
        verdict: [
          `${name} is what our Casual shelf is for: fun without homework.`,
        ],
      }),

    Clicker: () => ({
        overview: [
          `${name} is a click-driven mini-game where repetition, timing, and light upgrades snowball into bigger scores.`,
          `Clicker humor often lands in unexpected fail states—expect jokes as much as optimization.`,
        ],
        gameplay: [
          `Tap the primary target, unlock helpers, and push through waves that get faster or sillier.`,
          `Idle elements may continue while you read menus; active clicking still wins short sessions.`,
        ],
        controls: [
          `Primary input is click/tap; keyboard shortcuts sometimes trigger specials on desktop.`,
        ],
        audience: [
          `Players who enjoy tactile loops and do not mind repetitive mechanics for a high score chase.`,
        ],
        features: [
          `Instant feedback • Upgrade hooks • Comedic tone • Quick restarts • Browser convenience`,
        ],
        verdict: [
          `${name} is best when you want something silly, tactile, and easy to share.`,
        ],
      }),

    Driving: () => ({
        overview: [
          `${name} focuses on vehicles—race to a finish, weave through traffic, or drift across short tracks tuned for browsers.`,
          `Driving games here prioritize readable speed and obstacle telegraphing over simulation realism.`,
        ],
        gameplay: [
          `Manage steering and braking while the track throws tighter corners or denser traffic at you.`,
          `Coins, time gates, or distance scores give you multiple ways to measure a good run.`,
        ],
        controls: [
          `Arrow keys or tilt-style touch; brake and boost buttons when the HUD includes them.`,
        ],
        audience: [
          `Racing fans who want instant laps without installing a heavyweight simulator.`,
        ],
        features: [
          `Track variety • Time/score goals • Mobile layouts • Fast reload • Arcade physics`,
        ],
        verdict: [
          `${name} delivers a quick driving fix from our Driving category.`,
        ],
      }),

    Agile: () => ({
        overview: [
          `${name} tests timing and coordination—jump, dodge, or hit rhythms as speed climbs.`,
          `Agile titles reward pattern memory: failures teach you the next safe window.`,
        ],
        gameplay: [
          `Practice runs help you memorize tricky segments; muscle memory matters more than raw luck.`,
          `Score chasers often restart immediately to shave seconds off a perfect line.`,
        ],
        controls: [
          `Responsive taps or key presses; fullscreen on mobile reduces accidental browser gestures.`,
        ],
        audience: [
          `Fans of runners, reflex toys, and arcade challenges who like visible skill growth.`,
        ],
        features: [
          `Tight feedback • Short levels • Replay friendly • Increasing speed • Clear fail states`,
        ],
        verdict: [
          `${name} rewards focus and repeat tries—perfect for agile reflex fans.`,
        ],
      }),

    Leisure: () => ({
        overview: [
          `${name} is a low-pressure leisure title—decorate, sort, or complete gentle tasks at your own pace.`,
          `Stress timers are rare; satisfaction comes from finishing collections or tidy layouts.`,
        ],
        gameplay: [
          `Experiment with arrangements or sequences; there is often no single "wrong" move unless you set it yourself.`,
          `Sessions can stretch longer because failure is soft—pause anytime and return later.`,
        ],
        controls: [
          `Drag-and-drop or tap-to-place interactions with large touch targets.`,
        ],
        audience: [
          `Players seeking calm, creative, or therapeutic play between more intense games.`,
        ],
        features: [
          `Relaxing pace • Clear visuals • Optional goals • Browser access • Gentle audio`,
        ],
        verdict: [
          `${name} is a strong unwind option in our Leisure category.`,
        ],
      }),

    Card: () => ({
        overview: [
          `${name} brings card-table rules to the browser—manage a hand, follow standard play, and beat the dealer or clock.`,
          `Rounds stay short; strategy centers on when to hit, stand, split, or clear stacks.`,
        ],
        gameplay: [
          `Chip or point totals track your session; learn the payout table before chasing risky doubles.`,
          `On Nextupdates Games this is entertainment only—no real-money gambling is offered on our pages.`,
        ],
        controls: [
          `Click or tap cards and labeled action buttons on the felt.`,
        ],
        audience: [
          `Adults who enjoy classic card games and understand house-edge style scoring.`,
        ],
        features: [
          `Familiar rules • Quick deals • Score tracking • Desktop and mobile • Social sharing friendly`,
        ],
        verdict: [
          `${name} suits a thoughtful card break without leaving the site.`,
        ],
      }),

    Sports: () => ({
        overview: [
          `${name} turns a sports moment—often kicks, goals, or timing challenges—into an arcade physics puzzle.`,
          `Matches stay brief so you can rematch immediately after a near miss.`,
        ],
        gameplay: [
          `Account for curve, power, and moving defenders when the game exposes them.`,
          `Perfect releases often trigger slow-motion or celebration clips—use them as feedback, not distraction.`,
        ],
        controls: [
          `Swipe or drag to aim power; release to shoot. Keyboard variants may use timed spacebar presses.`,
        ],
        audience: [
          `Sports fans and party-game players who want competitive fun without a full season mode.`,
        ],
        features: [
          `Physics-based shots • Short matches • Easy spectating • Instant rematch • Mobile friendly`,
        ],
        verdict: [
          `${name} is ideal for a sporty mini-session between longer games.`,
        ],
      }),
  }

  const build = builders[type] || builders.Casual
  return build()
}

/** @deprecated Use contentForType + composeGameDesc */
export function descForType(type, name, game) {
  return contentForType(type, name, game)
}
