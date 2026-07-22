// sabinePass.js — Unit 5 game adapter: "Sabine Pass: Against the Odds" (SOLO,
// one class-wide group). Everyone plays Lt. Dick Dowling, commanding ~47 men of
// the Davis Guards at Fort Griffin, September 8, 1863. Six phases x 2 graded
// decisions = 12 graded actions. There is no "pick" and no rival — the whole
// class holds the same fort, so the Teacher Command Center reports ONE accuracy
// group.
//
// THE TEACHING IDEA (spec §1, TEKS 7.5B, 7.8C): the most lopsided win in Texas's
// war wasn't luck — it was preparation meeting geography. The Davis Guards had
// pre-sighted their guns on range stakes in the two narrow channels the reef
// forces attackers into. The first three phases happen BEFORE the fleet arrives
// (preparation is half the game); the last three are the hour of battle.
//
// THE DESIGN (spec §3): there is NO early-fail — the pass holds in every run,
// win or lose the class accuracy. What varies is the cost. Ammunition takes
// UNAVOIDABLE scripted hits once the guns speak (Phase 4 and Phase 5, -10 each)
// — even a perfect gunner spends shells once the fight starts — and Discipline
// takes one scripted hit in Phase 3 (the morning shelling tests every nerve no
// matter what). A perfect run still ends with Ammunition low: the real Guards
// fired about 137 rounds in under an hour and were nearly out. Preparation made
// every shell count; it didn't make the shells infinite.
//
// SENSITIVITY (spec §6, Standing Rules 1–3, 5): competence and courage are
// graded — the Confederate cause is not celebrated. The debrief states plainly
// that holding this door kept Texas's war going, and that war was fought to
// defend slavery; both the skill on display and the cause it served are named,
// honestly, without erasing either. The Davis Guards were immigrant Texans —
// Irish dockworkers — an immigrant story inside a Texas story. Non-graphic
// throughout: disabled boilers and grounded gunboats, never bodies.
//
// THE ANSWER KEY LIVES HERE, ON THE SERVER (verdicts/effects/feedback). The
// factory ships labels only; the client submits { kind, choiceIndex }.
// Student-facing text is written at a 5th grade reading level.

import { createStepGame } from './_stepGame.js';

// ---------------------------------------------------------------------------
// Shared board metadata (shipped to clients at match:begin — display info only)
// ---------------------------------------------------------------------------

export const METERS = {
  readiness:   { name: 'Readiness',   icon: 'readiness',   blurb: 'Your guns, your range stakes, and your drill. The work done before the fight.' },
  discipline:  { name: 'Discipline',  icon: 'discipline',  blurb: 'Holding nerve and holding orders. Calm heads when the shells fall.' },
  ammunition:  { name: 'Ammunition',  icon: 'ammunition',  blurb: 'Six guns and a finite pile of shells. Every shot has to count.' },
};

// This game has no map, so there are no placed markers. Kept for engine symmetry.
export const MARKERS = {
  guards: { name: 'The Davis Guards' },
};

// All three meters begin at 50.
const START_METERS = { readiness: 50, discipline: 50, ammunition: 50 };

// Fort Score = readiness + discipline + ammunition (max 300).
export function fortScore(meters) {
  return (meters.readiness || 0) + (meters.discipline || 0) + (meters.ammunition || 0);
}

// Ending tier from the final Fort Score (spec §3). Tuned so a perfect run still
// shows Ammunition running low (the scripted battle-phase hits cannot be
// avoided) while comfortably reaching the top tier — because playing Dowling's
// real choices well IS the win, thinning shell racks and all.
export const ENDINGS = {
  top: { key: 'top', title: 'Against the Odds',
         text: 'Less than one hour. Two Union gunboats lost, a whole fleet turned away, and about three hundred fifty prisoners taken — by roughly forty-seven men, without one of your Guards killed. It is one of the most lopsided results in the whole war, and you just showed exactly why it wasn’t luck. You did the boring work in the quiet weeks. You learned the water. You held your fire, spent your shells like coins, honored the white flag, and treated beaten men decently. Preparation met geography at Sabine Pass — and the eastern door to Texas stayed shut.' },
  mid: { key: 'mid', title: 'The Pass Held',
         text: 'The pass held, and the fleet turned away — but it cost more than it had to. Shells spent on guesses, nerves that frayed in the waiting, moments where the drill wobbled. The real Davis Guards won their hour because the weeks before it were nearly perfect; your weeks had gaps, and the battle found every one of them. Still — the door held. Study the water, trust the stakes, and the next hour like this one will cost you less.' },
  low: { key: 'low', title: 'A Near Thing',
         text: 'The pass held — barely, and more by mud and reef than by readiness. Racks nearly empty, crews rattled, chances wasted: the geography gave you every advantage, and unpreparedness gave most of it back. Here is the lesson the real Davis Guards teach: the battle was never really fought on September 8. It was fought in the boring weeks before, on drill and stakes and charts — and won there. Play the quiet weeks again. That is where the hour is decided.' },
};

export function endingFor(score) {
  if (score >= 190) return ENDINGS.top;
  if (score >= 110) return ENDINGS.mid;
  return ENDINGS.low;
}

// The universal debrief: the true chain of events, and the honest coda that
// holding this door kept Texas's war going — and that war defended slavery.
export const DEBRIEF =
  'Here is the true story your day just walked through. In September 1863, the Union navy came for Sabine Pass — the eastern door to Texas, where the Sabine River meets the Gulf. Take the pass, and the road to Houston and the railroads lay open. Guarding that door was one small mud fort, Fort Griffin, six cannons, and about forty-seven men: the Davis Guards, Irish immigrant dockworkers from Houston and Galveston, led by a twenty-five-year-old lieutenant named Dick Dowling. The Guards had spent the quiet weeks drilling every day — and planting range stakes down the two narrow channels, so that every gun knew every distance before any ship appeared. The geography did the rest: an oyster-reef shoal splits the pass in two, and big ships had to file through the staked channels almost single-file. On September 8, the gunboats came on — and in under an hour, the Sachem took a shell in her boiler and drifted helpless, the Clifton ran aground and hauled down her flag, and the whole fleet, carrying thousands of soldiers, turned back to sea. The Guards took about three hundred fifty prisoners — rescuing the wounded from the water themselves — and did not lose a single man. They were given a special medal, the only one of its kind ever made for Confederate soldiers. Now the honest part, said plainly. The Davis Guards fought with real skill and real courage, and their story is also an immigrant story — Irish laborers who became Texans, inside the Texas story. But the war they fought in was the Civil War, and the Confederacy they served fought that war to defend slavery. Holding the eastern door kept Texas’s war going — and that meant slavery in Texas went on too, until freedom finally came. Both things are true, and history asks us to hold them together: we can study HOW forty-seven prepared men beat a fleet — preparation meeting geography — without celebrating WHAT the war was fought for. That is the lesson of Sabine Pass: the pass was the weapon, the drill was the trigger, and the battle was won in the boring weeks before it was ever fought.';

// ===========================================================================
// THE SIX PHASES, September 8, 1863 (and the weeks before). Ammunition and
// Discipline take scripted hits once the fight begins — good play softens the
// cost but cannot erase it. Player-facing text at a 5th grade reading level.
// ===========================================================================

const PHASES = [
  // ---- Phase 1 — The Quiet Weeks (August 1863) ----
  {
    title: 'The Quiet Weeks', date: 'August 1863 · Fort Griffin', image: 'event_stakes.jpg',
    event: 'The fort is mud, the guns are old, and the war feels far away. You are Lieutenant Dick Dowling, twenty-five years old, in charge of about forty-seven men — the Davis Guards, Irish dockworkers from Houston and Galveston. Your fort is a little earthwork called Fort Griffin, sitting where the Sabine River meets the Gulf. This pass is the eastern door to Texas. Nothing has happened here for months. How you spend the quiet weeks is up to you.',
    steps: [
      {
        kind: 'decision',
        prompt: 'The fort is mud, the guns are old, and the war feels far away. How do you spend the quiet weeks?',
        choices: [
          { label: 'Drill the guns daily — and plant range stakes down both channels, measuring every distance.',
            verdict: 'right', effects: { readiness: 15 },
            feedback: 'This is what the real Davis Guards did. Their famous stakes turned guesswork into arithmetic. Every gun knew every range before any ship ever appeared. Battles can be won in the boring weeks before them.' },
          { label: 'Strengthen the earthworks first — thicker walls, deeper cover.',
            verdict: 'partial', effects: { readiness: 5 },
            feedback: 'Good walls matter, and the fort’s walls did their job. But walls don’t aim cannons. The Guards’ edge wasn’t the mud — it was the drill and the stakes. Protection without practice only helps you lose slowly.' },
          { label: 'Rest the men. No fleet is coming to this muddy corner of the war.',
            verdict: 'wrong', effects: { readiness: -10, discipline: -5 },
            feedback: 'The fleet came. On September 8 it filled the horizon. The side that prepares owns the day — and the side that rests through the quiet weeks meets the loud ones unready.' },
        ],
      },
      {
        kind: 'decision',
        prompt: 'Higher command hints the fort might be abandoned and the guns spiked — wrecked on purpose so no one can use them. What do you do?',
        choices: [
          { label: 'Stay — but quietly send the sick men away first.',
            verdict: 'partial', effects: { discipline: 5 },
            feedback: 'A kind and careful call, and staying is the right heart of it. But the Guards’ strength was that every man chose this fight together, out loud. Quiet halfway choices build quiet halfway courage.' },
          { label: 'Put it to the men. Let the Davis Guards vote on whether to stay.',
            verdict: 'right', effects: { discipline: 15 },
            feedback: 'They truly did. Dowling put it to his men, and the Guards voted to stay and fight for their fort. Men who choose their post hold it harder than men who are ordered to. That vote was worth more than another cannon.' },
          { label: 'Follow the hint: spike the guns and fall back to safer ground.',
            verdict: 'wrong', effects: { readiness: -15 },
            feedback: 'Spiked guns can never be un-spiked. Give up the pass and the eastern door to Texas stands open — Houston, the railroads, everything behind it. The Guards stayed because the ground itself was worth more than safety.' },
        ],
      },
    ],
  },

  // ---- Phase 2 — Reading the Water (early September 1863) ----
  {
    title: 'Reading the Water', date: 'early September 1863 · the two channels', image: 'event_channels.jpg',
    event: 'From the fort, the pass looks like one wide sheet of water. It is not. Under the surface, a long shoal of oyster reef splits the pass into two narrow channels — the Louisiana channel on one side, the Texas channel on the other. A channel is the deep lane where big ships must go. Everywhere else is mud and reef, waiting to catch a hull. The water keeps a secret, and it will belong to whoever learns it best.',
    steps: [
      {
        kind: 'decision',
        prompt: 'You have rowboats, a sounding line, and time. How do you learn the pass?',
        choices: [
          { label: 'Use the old harbor charts. They’re close enough.',
            verdict: 'partial', effects: { readiness: 4 },
            feedback: 'Old charts are a start, but sandbars move and reefs grow. “Close enough” is how a gunner misses by fifty yards. The real Guards trusted their own measured stakes, not somebody else’s paper.' },
          { label: 'Skip the water study. Cannons care about targets, not tides.',
            verdict: 'wrong', effects: { readiness: -10 },
            feedback: 'Cannons care about range — and range is arithmetic you do on the water first. At Sabine Pass the water WAS the battle plan. Skip the study and you’re just guessing with gunpowder.' },
          { label: 'Row it yourself at low tide. Measure the depths. Chart both channels and the reef between them.',
            verdict: 'right', effects: { readiness: 12 },
            feedback: 'You know every yard of this water now — and the enemy’s captains know only their paper maps. The Guards knew the pass like their own street. In a fight on the water, the side that knows the bottom owns the top.' },
        ],
      },
      {
        kind: 'decision',
        prompt: 'Your chart is drawn. The reef splits the pass into two narrow lanes. What does that mean for six guns?',
        choices: [
          { label: 'The big ships must file through the channels almost single-file. Aim every gun on the staked lanes and write range tables for each.',
            verdict: 'right', effects: { readiness: 10, discipline: 4 },
            feedback: 'This is the whole secret of Sabine Pass. The geography turns a fleet into a line of targets that must come to you, one by one, exactly where your stakes are planted. Terrain plus drill can beat numbers.' },
          { label: 'The ships will come slowly, so wait and aim carefully when they arrive.',
            verdict: 'partial', effects: { readiness: 3 },
            feedback: 'Half right. They will come slowly — but “aim when they arrive” throws away your best weapon: knowing the exact ranges beforehand. The Guards didn’t plan to aim fast. They planned to not need to aim at all.' },
          { label: 'Spread the guns to point every direction. The Gulf is wide, and they could come from anywhere.',
            verdict: 'wrong', effects: { readiness: -10 },
            feedback: 'They could not come from anywhere — that is the point. The reef and the mud allow exactly two roads in, and you know both. Spreading six guns thin to cover water no ship can cross is how a small fort wastes its only advantage.' },
        ],
      },
    ],
  },

  // ---- Phase 3 — The Fleet Appears (Sept 8, morning; SCRIPTED DISCIPLINE HIT) ----
  {
    title: 'The Fleet Appears', date: 'September 8, 1863 · morning', image: 'event_fleet.jpg',
    eventEffects: { discipline: -5 },
    event: 'At dawn the horizon grows masts. Gunboats, transports, thousands of soldiers — a Union fleet has come for the eastern door. A gunboat steams in and shells the fort through the morning. Dirt jumps from the walls. Your men crouch in the bombproof — the covered shelter — counting the booms. The waiting gnaws at every nerve, no matter how brave the man. The fleet is trying to learn one thing: is this fort awake?',
    steps: [
      {
        kind: 'decision',
        prompt: 'Shells are falling. Your gunners beg to answer. The enemy is still beyond your staked ranges. Do you fire?',
        choices: [
          { label: 'Fire a few shots to show them the fort has teeth.',
            verdict: 'partial', effects: { ammunition: -8, discipline: 2 },
            feedback: 'It steadies the men a little — and it tells the enemy exactly what you have and roughly where it reaches. A few “brave” shots trade away both shells and surprise. In a small fort, secrets are ammunition too.' },
          { label: 'Open fire at long range with everything. Drive them off now.',
            verdict: 'wrong', effects: { ammunition: -15, readiness: -5 },
            feedback: 'At long range, past your stakes, the shots are guesses — and every miss empties the racks and teaches the enemy your reach. A small fort that fires at everything soon has nothing left to fire at anything.' },
          { label: 'Hold fire. Keep every head down. Let them think the fort is weak — or empty.',
            verdict: 'right', effects: { discipline: 12 },
            feedback: 'The real fort stayed silent all morning, and the silence worked. The fleet’s captains began to believe the fort was nearly empty — so they came on carelessly, straight up the staked channels. Patience is a weapon that costs no shells.' },
        ],
      },
      {
        kind: 'decision',
        prompt: 'In the bombproof, one young gunner’s hands are shaking. Others watch him. The waiting is doing what shells cannot. What do you do?',
        choices: [
          { label: 'Order silence and tell them to trust their officers.',
            verdict: 'partial', effects: { discipline: 3 },
            feedback: 'Order holds the line for a while, but ordered courage is thinner than owned courage. These men had voted to be here. Reminding them WHY they were ready would have steadied them deeper than telling them to hush.' },
          { label: 'Walk the line. Speak to each crew by name. Remind them: the stakes are planted, the ranges are written, the work is already done.',
            verdict: 'right', effects: { discipline: 12 },
            feedback: 'Courage in a crew is built man by man. Dowling’s gunners were dockworkers who had drilled until the guns felt like their own tools — and a leader who reminds men of their training gives their hands something to hold onto besides fear.' },
          { label: 'Let each man settle his own nerves. They’re grown men.',
            verdict: 'wrong', effects: { discipline: -12 },
            feedback: 'Fear left alone spreads like water through a cracked hull. A crew is not forty-seven separate nerves — it is one. The quiet work of steadying men is as real as the loud work of firing guns.' },
        ],
      },
    ],
  },

  // ---- Phase 4 — The Hour Begins (Sept 8, 3:40 p.m.; SCRIPTED AMMO HIT) ----
  {
    title: 'The Hour Begins', date: 'September 8, 1863 · 3:40 in the afternoon', image: 'event_hour.jpg',
    eventEffects: { ammunition: -10 },
    event: 'The tide of the day turns. The gunboats form up and come on — Sachem leading up the Louisiana channel, Clifton up the Texas channel, transports waiting behind with thousands of soldiers. The lead boats churn closer, closer — toward the little wooden stakes only you know the meaning of. Once your guns speak, there is no more hiding, and every shell in the racks is one you cannot get back.',
    steps: [
      {
        kind: 'decision',
        prompt: 'The gunboats are in the channels, coming on fast. When do you open fire?',
        choices: [
          { label: 'Fire as soon as they enter the pass. Why give them a free mile?',
            verdict: 'partial', effects: { ammunition: -10, readiness: 2 },
            feedback: 'Understandable — but the “free mile” was never free for them. It was carrying them to the exact yard where your guns could not miss. Firing early spends shells on hard shots when easy ones were minutes away.' },
          { label: 'Wait until the lead boats reach the range stakes — then every gun, all at once.',
            verdict: 'right', effects: { readiness: 12, discipline: 5 },
            feedback: 'The pre-sighted math pays. At the stakes, your guns aren’t guessing — they’re doing arithmetic they already solved weeks ago. The real Guards’ first shots struck home almost immediately. Preparation met geography, right on schedule.' },
          { label: 'Hold even past the stakes. Make absolutely sure before you reveal the fort.',
            verdict: 'wrong', effects: { readiness: -8, discipline: -5 },
            feedback: 'Past the stakes, the arithmetic starts breaking down again — and a gunboat that gets too close can pound a mud fort at point-blank range. The stakes ARE the sure moment. Waiting past “ready” is just a slower kind of doubt.' },
        ],
      },
      {
        kind: 'decision',
        prompt: 'Every gun is loaded. In the channels: the gunboats. Far behind them: the fat transports carrying thousands of soldiers. Where does your fire go?',
        choices: [
          { label: 'The lead gunboats in the staked channels. Nothing else exists.',
            verdict: 'right', effects: { readiness: 10 },
            feedback: 'Right. The gunboats are the fleet’s teeth, they are in your pre-sighted lanes, and nothing lands a single soldier while they block the way. Stop the lead boats in the narrow water and the whole invasion stops behind them like a cork in a bottle.' },
          { label: 'Put most guns on the gunboats, but keep one lobbing shells at the transports.',
            verdict: 'partial', effects: { readiness: 3, ammunition: -8 },
            feedback: 'The transports are far beyond your staked ranges — that lobbing gun is spending real shells on splashes. Five guns doing sure work beats six guns doing mixed work. In a short fight, there is no spare gun.' },
          { label: 'The transports! Hit the soldiers before they can ever land.',
            verdict: 'wrong', effects: { ammunition: -15 },
            feedback: 'Every shell thrown at the distant transports is a guess that splashes into the Gulf — while the gunboats steam closer, unhurt. The Guards wasted nothing on far targets. Beat the escort in your staked water, and the transports can do nothing but turn around.' },
        ],
      },
    ],
  },

  // ---- Phase 5 — The Turn (Sept 8, before 5 p.m.; SCRIPTED AMMO HIT) ----
  {
    title: 'The Turn', date: 'September 8, 1863 · before five o’clock', image: 'event_turn.jpg',
    eventEffects: { ammunition: -10 },
    event: 'Minutes — that is all it takes. A shell strikes Sachem’s boiler, the iron heart of her steam engine, and she loses all power and drifts helpless out of the fight. In the other channel, Clifton swings hard, runs onto the mud, and grounds — stuck fast under your guns. Smoke rolls across the water. The racks are emptying fast, and the fight is not over. This is the minute where crews lose their heads — or keep them.',
    steps: [
      {
        kind: 'decision',
        prompt: 'Two enemy boats are out of the fight, but others still move in the smoke. How do you direct the guns?',
        choices: [
          { label: 'Keep pounding the crippled Sachem. Finish what you started.',
            verdict: 'partial', effects: { ammunition: -10 },
            feedback: 'She’s already beaten — drifting, powerless, out of the fight. Every shell spent on a finished target is stolen from an unfinished one. Discipline isn’t just firing well. It’s knowing when a target no longer needs you.' },
          { label: 'Fire at will! Every gun, fast as you can load, at anything that floats!',
            verdict: 'wrong', effects: { discipline: -10, ammunition: -12 },
            feedback: 'Speed without aim is just noise. “Fire at will” in the smoke means shells chasing shadows while the racks run empty. The Guards fired fast — but never wild. Calm is what fast is made of.' },
          { label: 'Calmly, by the numbers. Each gun captain shifts to the next target on his own staked ranges.',
            verdict: 'right', effects: { readiness: 8, discipline: 8 },
            feedback: 'This is the drill paying its wage. Dowling’s gun captains knew their lanes so well they could aim without orders — fast BECAUSE they were calm. A crew that trusts its training doesn’t need shouting. It needs numbers, and it has them.' },
        ],
      },
      {
        kind: 'decision',
        prompt: 'On the grounded Clifton, sailors haul down her flag — she strikes her colors. That means surrender. Some of your gunners, blood up, keep their lanyards taut. Your order?',
        choices: [
          { label: 'Hold fire, but keep every gun trained on her while you watch a while.',
            verdict: 'partial', effects: { discipline: 2 },
            feedback: 'Watchful is fair — tricks have happened in war. But a long, aimed pause reads like an answer still being decided, and it wasn’t. The flag was down. The Guards accepted it cleanly, and clean surrenders save lives on both sides.' },
          { label: 'Ignore the flag. A grounded gunboat is still a gunboat.',
            verdict: 'wrong', effects: { discipline: -15 },
            feedback: 'Firing on a surrendered ship is a line no good soldier crosses — not then, not now. It is against the laws of war, and it would have stained everything the Guards did that day. The fight was won. Discipline means ending it right.' },
          { label: 'Cease fire on her at once. A struck flag ends the fight for that ship — that is the law of war.',
            verdict: 'right', effects: { discipline: 12 },
            feedback: 'At once — that is the only right answer, and it was the real one. The moment a ship surrenders, her sailors stop being targets and become men you are responsible for. Honoring the white flag is not softness. It is what discipline is FOR.' },
        ],
      },
    ],
  },

  // ---- Phase 6 — After (Sept 8, evening) ----
  {
    title: 'After', date: 'September 8, 1863 · evening', image: 'event_after.jpg',
    event: 'It is quiet. The whole fight took less than an hour. Out in the pass: two gunboats lost, and the rest of the fleet — all those thousands of soldiers — turning away toward the open Gulf. In the water and on the grounded decks are hundreds of enemy sailors and soldiers, wet, hurt, and waiting to see what kind of men hold this fort. There are about forty-seven of you. There are about three hundred and fifty of them.',
    steps: [
      {
        kind: 'decision',
        prompt: 'Hundreds of prisoners, many wounded, and you are outnumbered seven to one by the men you just captured. What now?',
        choices: [
          { label: 'Launch the boats. Bring in the enemy’s wounded first, then the rest — fed, dry, and treated fairly.',
            verdict: 'right', effects: { discipline: 12 },
            feedback: 'This is the astonishing, documented finish: forty-odd men rescuing and guarding three hundred fifty prisoners, and doing it decently. The moment a man surrenders, he is your responsibility. The Guards’ discipline held after the guns went quiet — which is the hardest time to hold it.' },
          { label: 'Guard them from the walls and wait for help to come from up the river.',
            verdict: 'partial', effects: { discipline: 3 },
            feedback: 'Careful — but the wounded men in the water can’t wait for help from Beaumont. The real Guards went out in the boats themselves, that evening. Caution that leaves hurt men in the water isn’t caution. It’s hesitation.' },
          { label: 'Treat them rough and keep them scared. Fear is your only guard that isn’t outnumbered.',
            verdict: 'wrong', effects: { discipline: -12 },
            feedback: 'Cruelty is not control — and prisoners treated fairly are calmer than prisoners treated badly, which matters when you’re outnumbered seven to one. The Guards won respect on both sides for how they acted AFTER the battle. That is part of the victory too.' },
        ],
      },
      {
        kind: 'decision',
        prompt: 'It is late. By lamplight you write your report of the day. What won the Battle of Sabine Pass?',
        choices: [
          { label: 'Fortune. The Sachem’s boiler, the Clifton’s grounding — the day simply broke your way.',
            verdict: 'partial', effects: { readiness: -3 },
            feedback: 'Half the truth. But WHY did the shell find the boiler? Pre-sighted ranges. WHY did ships ground under your guns? Narrow channels you had charted and they hadn’t. What looks like luck was mostly arithmetic that had been done in advance. Calling it fortune hides the lesson.' },
          { label: 'The boring weeks. The drill, the stakes, and the water itself — write it plain.',
            verdict: 'right', effects: { readiness: 8, discipline: 5 },
            feedback: 'That is the true report. Forty-seven prepared men behind pre-sighted guns, on water that forced the enemy into two narrow lanes, beat a fleet carrying thousands. Not luck. Not magic. Preparation met geography — and the battle was won in the weeks before it was fought.' },
          { label: 'Write that your men are simply better fighters than theirs.',
            verdict: 'wrong', effects: { discipline: -8 },
            feedback: 'The sailors on those gunboats were brave men too — they steamed into narrow water under aimed guns. The difference wasn’t courage, and boasting teaches nothing. The difference was that one side had turned its ground into a weapon and drilled until it couldn’t miss.' },
        ],
      },
    ],
  },
];

// ---------------------------------------------------------------------------
// Assemble the single class-wide role into a one-variant game. One side, no
// rival — so the Command Center reports ONE class accuracy group (spec §1).
// ---------------------------------------------------------------------------

export const VARIANTS = {
  guards: {
    name: 'The Davis Guards',
    sub: 'Lt. Dick Dowling, Fort Griffin · September 8, 1863',
    phases: PHASES,
    waypoints: [], // no map: the fort-status panel tells the story instead
  },
};

export { PHASES };

export default createStepGame({
  id: 'sabine-pass',
  title: 'Sabine Pass: Against the Odds',
  meters: METERS,
  markers: MARKERS,
  startMeters: () => ({ ...START_METERS }),
  scoreMeters: fortScore,
  endingFor,
  debrief: DEBRIEF,
  variants: VARIANTS,
  // No failCheck / failEnding: the pass holds in every run. Ammunition and
  // Discipline take unavoidable scripted hits once the fight begins — the
  // meters just fall; there is no early game-over. That is the whole point.
});
