# Sabine Pass: Against the Odds — Content Bank (Fable pass)
### Every student-facing word, ready to wire into `sabinePass.js` (fork of Empresario)
TEKS 7.5B, 7.8C · one class-wide group (everyone plays Lt. Dick Dowling) · side key: `guards`
Meters `{ readiness, discipline, ammunition }` start 50 · 6 phases × 2 decisions = 12 graded actions

**Meter display info:**
- 🎯 **Readiness** — "Your guns, your range stakes, and your drill. The work done before the fight."
- 🧭 **Discipline** — "Holding nerve and holding orders. Calm heads when the shells fall."
- 💣 **Ammunition** — "Six guns and a finite pile of shells. Every shot has to count."

**Scripted event effects (the honest design):** Phase 3 carries a scripted Discipline −5 (the morning shelling tests every nerve, no matter what). Phases 4 and 5 each carry a scripted Ammunition −10 (once the guns speak, the shell racks empty — even a perfect gunner spends shells). A perfect run ends with Ammunition low. That is history: the real Guards fired about 137 rounds in under an hour and were nearly out. The day was won because preparation made every shell count.

**Tier thresholds (provisional — tune with the balance sim in the build phase):** top ≥ 190 "Against the Odds" · mid ≥ 120 "The Pass Held" · low < 120 "A Near Thing". No early-fail; the pass holds in every run — what varies is the cost and the lesson.

---

## Phase 1 — The Quiet Weeks
**date:** August 1863 · Fort Griffin  **image:** `event_stakes.jpg`

**Event:** The fort is mud, the guns are old, and the war feels far away. You are Lieutenant Dick Dowling, twenty-five years old, in charge of about forty-seven men — the Davis Guards, Irish dockworkers from Houston and Galveston. Your fort is a little earthwork called Fort Griffin, sitting where the Sabine River meets the Gulf. This pass is the eastern door to Texas. Nothing has happened here for months. How you spend the quiet weeks is up to you.

### Decision 1: *The fort is mud, the guns are old, and the war feels far away. How do you spend the quiet weeks?*
- ✅ **Drill the guns daily — and plant range stakes down both channels, measuring every distance.**
  effects: `readiness +15`
  feedback: "This is what the real Davis Guards did. Their famous stakes turned guesswork into arithmetic. Every gun knew every range before any ship ever appeared. Battles can be won in the boring weeks before them."
- ⚠️ **Strengthen the earthworks first — thicker walls, deeper cover.**
  effects: `readiness +5`
  feedback: "Good walls matter, and the fort's walls did their job. But walls don't aim cannons. The Guards' edge wasn't the mud — it was the drill and the stakes. Protection without practice only helps you lose slowly."
- ❌ **Rest the men. No fleet is coming to this muddy corner of the war.**
  effects: `readiness -10, discipline -5`
  feedback: "The fleet came. On September 8 it filled the horizon. The side that prepares owns the day — and the side that rests through the quiet weeks meets the loud ones unready."

### Decision 2: *Higher command hints the fort might be abandoned and the guns spiked — wrecked on purpose so no one can use them. What do you do?*
- ✅ **Put it to the men. Let the Davis Guards vote on whether to stay.**
  effects: `discipline +15`
  feedback: "They truly did. Dowling put it to his men, and the Guards voted to stay and fight for their fort. Men who choose their post hold it harder than men who are ordered to. That vote was worth more than another cannon."
- ⚠️ **Stay — but quietly send the sick men away first.**
  effects: `discipline +5`
  feedback: "A kind and careful call, and staying is the right heart of it. But the Guards' strength was that every man chose this fight together, out loud. Quiet halfway choices build quiet halfway courage."
- ❌ **Follow the hint: spike the guns and fall back to safer ground.**
  effects: `readiness -15`
  feedback: "Spiked guns can never be un-spiked. Give up the pass and the eastern door to Texas stands open — Houston, the railroads, everything behind it. The Guards stayed because the ground itself was worth more than safety."

---

## Phase 2 — Reading the Water
**date:** early September 1863 · the two channels  **image:** `event_channels.jpg`

**Event:** From the fort, the pass looks like one wide sheet of water. It is not. Under the surface, a long shoal of oyster reef splits the pass into two narrow channels — the Louisiana channel on one side, the Texas channel on the other. A channel is the deep lane where big ships must go. Everywhere else is mud and reef, waiting to catch a hull. The water keeps a secret, and it will belong to whoever learns it best.

### Decision 1: *You have rowboats, a sounding line, and time. How do you learn the pass?*
- ✅ **Row it yourself at low tide. Measure the depths. Chart both channels and the reef between them.**
  effects: `readiness +12`
  feedback: "You know every yard of this water now — and the enemy's captains know only their paper maps. The Guards knew the pass like their own street. In a fight on the water, the side that knows the bottom owns the top."
- ⚠️ **Use the old harbor charts. They're close enough.**
  effects: `readiness +4`
  feedback: "Old charts are a start, but sandbars move and reefs grow. 'Close enough' is how a gunner misses by fifty yards. The real Guards trusted their own measured stakes, not somebody else's paper."
- ❌ **Skip the water study. Cannons care about targets, not tides.**
  effects: `readiness -10`
  feedback: "Cannons care about range — and range is arithmetic you do on the water first. At Sabine Pass the water WAS the battle plan. Skip the study and you're just guessing with gunpowder."

### Decision 2: *Your chart is drawn. The reef splits the pass into two narrow lanes. What does that mean for six guns?*
- ✅ **The big ships must file through the channels almost single-file. Aim every gun on the staked lanes and write range tables for each.**
  effects: `readiness +10, discipline +4`
  feedback: "This is the whole secret of Sabine Pass. The geography turns a fleet into a line of targets that must come to you, one by one, exactly where your stakes are planted. Terrain plus drill can beat numbers."
- ⚠️ **The ships will come slowly, so wait and aim carefully when they arrive.**
  effects: `readiness +3`
  feedback: "Half right. They will come slowly — but 'aim when they arrive' throws away your best weapon: knowing the exact ranges beforehand. The Guards didn't plan to aim fast. They planned to not need to aim at all."
- ❌ **Spread the guns to point every direction. The Gulf is wide, and they could come from anywhere.**
  effects: `readiness -10`
  feedback: "They could not come from anywhere — that is the point. The reef and the mud allow exactly two roads in, and you know both. Spreading six guns thin to cover water no ship can cross is how a small fort wastes its only advantage."

---

## Phase 3 — The Fleet Appears
**date:** September 8, 1863 · morning  **image:** `event_fleet.jpg`
**eventEffects:** `discipline -5`

**Event:** At dawn the horizon grows masts. Gunboats, transports, thousands of soldiers — a Union fleet has come for the eastern door. A gunboat steams in and shells the fort through the morning. Dirt jumps from the walls. Your men crouch in the bombproof — the covered shelter — counting the booms. The waiting gnaws at every nerve, no matter how brave the man. The fleet is trying to learn one thing: is this fort awake?

### Decision 1: *Shells are falling. Your gunners beg to answer. The enemy is still beyond your staked ranges. Do you fire?*
- ✅ **Hold fire. Keep every head down. Let them think the fort is weak — or empty.**
  effects: `discipline +12`
  feedback: "The real fort stayed silent all morning, and the silence worked. The fleet's captains began to believe the fort was nearly empty — so they came on carelessly, straight up the staked channels. Patience is a weapon that costs no shells."
- ⚠️ **Fire a few shots to show them the fort has teeth.**
  effects: `ammunition -8, discipline +2`
  feedback: "It steadies the men a little — and it tells the enemy exactly what you have and roughly where it reaches. A few 'brave' shots trade away both shells and surprise. In a small fort, secrets are ammunition too."
- ❌ **Open fire at long range with everything. Drive them off now.**
  effects: `ammunition -15, readiness -5`
  feedback: "At long range, past your stakes, the shots are guesses — and every miss empties the racks and teaches the enemy your reach. A small fort that fires at everything soon has nothing left to fire at anything."

### Decision 2: *In the bombproof, one young gunner's hands are shaking. Others watch him. The waiting is doing what shells cannot. What do you do?*
- ✅ **Walk the line. Speak to each crew by name. Remind them: the stakes are planted, the ranges are written, the work is already done.**
  effects: `discipline +12`
  feedback: "Courage in a crew is built man by man. Dowling's gunners were dockworkers who had drilled until the guns felt like their own tools — and a leader who reminds men of their training gives their hands something to hold onto besides fear."
- ⚠️ **Order silence and tell them to trust their officers.**
  effects: `discipline +3`
  feedback: "Order holds the line for a while, but ordered courage is thinner than owned courage. These men had voted to be here. Reminding them WHY they were ready would have steadied them deeper than telling them to hush."
- ❌ **Let each man settle his own nerves. They're grown men.**
  effects: `discipline -12`
  feedback: "Fear left alone spreads like water through a cracked hull. A crew is not forty-seven separate nerves — it is one. The quiet work of steadying men is as real as the loud work of firing guns."

---

## Phase 4 — The Hour Begins
**date:** September 8, 1863 · 3:40 in the afternoon  **image:** `event_hour.jpg`
**eventEffects:** `ammunition -10`

**Event:** The tide of the day turns. The gunboats form up and come on — Sachem leading up the Louisiana channel, Clifton up the Texas channel, transports waiting behind with thousands of soldiers. The lead boats churn closer, closer — toward the little wooden stakes only you know the meaning of. Once your guns speak, there is no more hiding, and every shell in the racks is one you cannot get back.

### Decision 1: *The gunboats are in the channels, coming on fast. When do you open fire?*
- ✅ **Wait until the lead boats reach the range stakes — then every gun, all at once.**
  effects: `readiness +12, discipline +5`
  feedback: "The pre-sighted math pays. At the stakes, your guns aren't guessing — they're doing arithmetic they already solved weeks ago. The real Guards' first shots struck home almost immediately. Preparation met geography, right on schedule."
- ⚠️ **Fire as soon as they enter the pass. Why give them a free mile?**
  effects: `ammunition -10, readiness +2`
  feedback: "Understandable — but the 'free mile' was never free for them. It was carrying them to the exact yard where your guns could not miss. Firing early spends shells on hard shots when easy ones were minutes away."
- ❌ **Hold even past the stakes. Make absolutely sure before you reveal the fort.**
  effects: `readiness -8, discipline -5`
  feedback: "Past the stakes, the arithmetic starts breaking down again — and a gunboat that gets too close can pound a mud fort at point-blank range. The stakes ARE the sure moment. Waiting past 'ready' is just a slower kind of doubt."

### Decision 2: *Every gun is loaded. In the channels: the gunboats. Far behind them: the fat transports carrying thousands of soldiers. Where does your fire go?*
- ✅ **The lead gunboats in the staked channels. Nothing else exists.**
  effects: `readiness +10`
  feedback: "Right. The gunboats are the fleet's teeth, they are in your pre-sighted lanes, and nothing lands a single soldier while they block the way. Stop the lead boats in the narrow water and the whole invasion stops behind them like a cork in a bottle."
- ⚠️ **Put most guns on the gunboats, but keep one lobbing shells at the transports.**
  effects: `readiness +3, ammunition -8`
  feedback: "The transports are far beyond your staked ranges — that lobbing gun is spending real shells on splashes. Five guns doing sure work beats six guns doing mixed work. In a short fight, there is no spare gun."
- ❌ **The transports! Hit the soldiers before they can ever land.**
  effects: `ammunition -15`
  feedback: "Every shell thrown at the distant transports is a guess that splashes into the Gulf — while the gunboats steam closer, unhurt. The Guards wasted nothing on far targets. Beat the escort in your staked water, and the transports can do nothing but turn around."

---

## Phase 5 — The Turn
**date:** September 8, 1863 · before five o'clock  **image:** `event_turn.jpg`
**eventEffects:** `ammunition -10`

**Event:** Minutes — that is all it takes. A shell strikes Sachem's boiler, the iron heart of her steam engine, and she loses all power and drifts helpless out of the fight. In the other channel, Clifton swings hard, runs onto the mud, and grounds — stuck fast under your guns. Smoke rolls across the water. The racks are emptying fast, and the fight is not over. This is the minute where crews lose their heads — or keep them.

### Decision 1: *Two enemy boats are out of the fight, but others still move in the smoke. How do you direct the guns?*
- ✅ **Calmly, by the numbers. Each gun captain shifts to the next target on his own staked ranges.**
  effects: `readiness +8, discipline +8`
  feedback: "This is the drill paying its wage. Dowling's gun captains knew their lanes so well they could aim without orders — fast BECAUSE they were calm. A crew that trusts its training doesn't need shouting. It needs numbers, and it has them."
- ⚠️ **Keep pounding the crippled Sachem. Finish what you started.**
  effects: `ammunition -10`
  feedback: "She's already beaten — drifting, powerless, out of the fight. Every shell spent on a finished target is stolen from an unfinished one. Discipline isn't just firing well. It's knowing when a target no longer needs you."
- ❌ **Fire at will! Every gun, fast as you can load, at anything that floats!**
  effects: `discipline -10, ammunition -12`
  feedback: "Speed without aim is just noise. 'Fire at will' in the smoke means shells chasing shadows while the racks run empty. The Guards fired fast — but never wild. Calm is what fast is made of."

### Decision 2: *On the grounded Clifton, sailors haul down her flag — she strikes her colors. That means surrender. Some of your gunners, blood up, keep their lanyards taut. Your order?*
- ✅ **Cease fire on her at once. A struck flag ends the fight for that ship — that is the law of war.**
  effects: `discipline +12`
  feedback: "At once — that is the only right answer, and it was the real one. The moment a ship surrenders, her sailors stop being targets and become men you are responsible for. Honoring the white flag is not softness. It is what discipline is FOR."
- ⚠️ **Hold fire, but keep every gun trained on her while you watch a while.**
  effects: `discipline +2`
  feedback: "Watchful is fair — tricks have happened in war. But a long, aimed pause reads like an answer still being decided, and it wasn't. The flag was down. The Guards accepted it cleanly, and clean surrenders save lives on both sides."
- ❌ **Ignore the flag. A grounded gunboat is still a gunboat.**
  effects: `discipline -15`
  feedback: "Firing on a surrendered ship is a line no good soldier crosses — not then, not now. It is against the laws of war, and it would have stained everything the Guards did that day. The fight was won. Discipline means ending it right."

---

## Phase 6 — After
**date:** September 8, 1863 · evening  **image:** `event_after.jpg`

**Event:** It is quiet. The whole fight took less than an hour. Out in the pass: two gunboats lost, and the rest of the fleet — all those thousands of soldiers — turning away toward the open Gulf. In the water and on the grounded decks are hundreds of enemy sailors and soldiers, wet, hurt, and waiting to see what kind of men hold this fort. There are about forty-seven of you. There are about three hundred and fifty of them.

### Decision 1: *Hundreds of prisoners, many wounded, and you are outnumbered seven to one by the men you just captured. What now?*
- ✅ **Launch the boats. Bring in the enemy's wounded first, then the rest — fed, dry, and treated fairly.**
  effects: `discipline +12`
  feedback: "This is the astonishing, documented finish: forty-odd men rescuing and guarding three hundred fifty prisoners, and doing it decently. The moment a man surrenders, he is your responsibility. The Guards' discipline held after the guns went quiet — which is the hardest time to hold it."
- ⚠️ **Guard them from the walls and wait for help to come from up the river.**
  effects: `discipline +3`
  feedback: "Careful — but the wounded men in the water can't wait for help from Beaumont. The real Guards went out in the boats themselves, that evening. Caution that leaves hurt men in the water isn't caution. It's hesitation."
- ❌ **Treat them rough and keep them scared. Fear is your only guard that isn't outnumbered.**
  effects: `discipline -12`
  feedback: "Cruelty is not control — and prisoners treated fairly are calmer than prisoners treated badly, which matters when you're outnumbered seven to one. The Guards won respect on both sides for how they acted AFTER the battle. That is part of the victory too."

### Decision 2: *It is late. By lamplight you write your report of the day. What won the Battle of Sabine Pass?*
- ✅ **The boring weeks. The drill, the stakes, and the water itself — write it plain.**
  effects: `readiness +8, discipline +5`
  feedback: "That is the true report. Forty-seven prepared men behind pre-sighted guns, on water that forced the enemy into two narrow lanes, beat a fleet carrying thousands. Not luck. Not magic. Preparation met geography — and the battle was won in the weeks before it was fought."
- ⚠️ **Fortune. The Sachem's boiler, the Clifton's grounding — the day simply broke your way.**
  effects: `readiness -3`
  feedback: "Half the truth. But WHY did the shell find the boiler? Pre-sighted ranges. WHY did ships ground under your guns? Narrow channels you had charted and they hadn't. What looks like luck was mostly arithmetic that had been done in advance. Calling it fortune hides the lesson."
- ❌ **Write that your men are simply better fighters than theirs.**
  effects: `discipline -8`
  feedback: "The sailors on those gunboats were brave men too — they steamed into narrow water under aimed guns. The difference wasn't courage, and boasting teaches nothing. The difference was that one side had turned its ground into a weapon and drilled until it couldn't miss."

---

## Endings (tier by final meter sum, max 300)

**TOP — "Against the Odds"** (sum ≥ 190, provisional)
> Less than one hour. Two Union gunboats lost, a whole fleet turned away, and about three hundred fifty prisoners taken — by roughly forty-seven men, without one of your Guards killed. It is one of the most lopsided results in the whole war, and you just showed exactly why it wasn't luck. You did the boring work in the quiet weeks. You learned the water. You held your fire, spent your shells like coins, honored the white flag, and treated beaten men decently. Preparation met geography at Sabine Pass — and the eastern door to Texas stayed shut.

**MID — "The Pass Held"** (sum ≥ 120, provisional)
> The pass held, and the fleet turned away — but it cost more than it had to. Shells spent on guesses, nerves that frayed in the waiting, moments where the drill wobbled. The real Davis Guards won their hour because the weeks before it were nearly perfect; your weeks had gaps, and the battle found every one of them. Still — the door held. Study the water, trust the stakes, and the next hour like this one will cost you less.

**LOW — "A Near Thing"** (sum < 120, provisional)
> The pass held — barely, and more by mud and reef than by readiness. Racks nearly empty, crews rattled, chances wasted: the geography gave you every advantage, and unpreparedness gave most of it back. Here is the lesson the real Davis Guards teach: the battle was never really fought on September 8. It was fought in the boring weeks before, on drill and stakes and charts — and won there. Play the quiet weeks again. That is where the hour is decided.

---

## Debrief (shown on every ending)

> Here is the true story your day just walked through. In September 1863, the Union navy came for Sabine Pass — the eastern door to Texas, where the Sabine River meets the Gulf. Take the pass, and the road to Houston and the railroads lay open. Guarding that door was one small mud fort, Fort Griffin, six cannons, and about forty-seven men: the Davis Guards, Irish immigrant dockworkers from Houston and Galveston, led by a twenty-five-year-old lieutenant named Dick Dowling. The Guards had spent the quiet weeks drilling every day — and planting range stakes down the two narrow channels, so that every gun knew every distance before any ship appeared. The geography did the rest: an oyster-reef shoal splits the pass in two, and big ships had to file through the staked channels almost single-file. On September 8, the gunboats came on — and in under an hour, the Sachem took a shell in her boiler and drifted helpless, the Clifton ran aground and hauled down her flag, and the whole fleet, carrying thousands of soldiers, turned back to sea. The Guards took about three hundred fifty prisoners — rescuing the wounded from the water themselves — and did not lose a single man. They were given a special medal, the only one of its kind ever made for Confederate soldiers. Now the honest part, said plainly. The Davis Guards fought with real skill and real courage, and their story is also an immigrant story — Irish laborers who became Texans, inside the Texas story. But the war they fought in was the Civil War, and the Confederacy they served fought that war to defend slavery. Holding the eastern door kept Texas's war going — and that meant slavery in Texas went on too, until freedom finally came. Both things are true, and history asks us to hold them together: we can study HOW forty-seven prepared men beat a fleet — preparation meeting geography — without celebrating WHAT the war was fought for. That is the lesson of Sabine Pass: the pass was the weapon, the drill was the trigger, and the battle was won in the boring weeks before it was ever fought.

---

## Screen copy

**Title screen**
- Title: **Sabine Pass: Against the Odds**
- Tagline: *Forty-seven men. Six guns. One muddy fort — and a fleet carrying thousands.*
- Blurb: "September 1863. You are **Lieutenant Dick Dowling**, twenty-five years old, commanding the **Davis Guards** — Irish dockworkers from Houston and Galveston — at a little mud fort called **Fort Griffin**. Your post is **Sabine Pass**, the eastern door to Texas. A Union fleet is coming to open that door. You cannot outgun them. But you know every yard of this water — and you've been practicing."
- Buttons: **Join your class** / **How to play**

**How to play**
1. **Join with your class code** and take command of Fort Griffin.
2. **Live one famous day in 6 phases** — the quiet weeks before, then the hour of battle. Each phase you make **two calls** — pick 1 of 3 answers.
- How-card 1: 🎯 **The battle before the battle** — "The first three phases happen BEFORE any ship arrives. That's the secret: this fight was won by preparation."
- How-card 2: 💣 **Every shell counts** — "Six guns, one pile of shells. In the battle phases your Ammunition falls no matter what — spend it on sure shots, not guesses."
- Meters list: 🎯 **Readiness** — your guns, stakes, and drill. · 🧭 **Discipline** — calm heads and held orders. · 💣 **Ammunition** — finite shells; make each one count.
- Note box: "**Live the day, and learn the history.** Your **Fort Score** is your three meters added up. The score your teacher sees is your **accuracy** — how well your calls match what the real Davis Guards did. Spoiler from history: the pass holds. What's up to you is how — and what it costs."
- Words to know: **Pass** — a narrow waterway connecting a river to the sea. · **Channel** — the deep lane where big ships must sail. · **Shoal** — shallow water that can ground a ship; here, a reef of oyster shells. · **Range stakes** — posts planted in the water at measured distances, so gunners know exactly how far to shoot. · **Gunboat** — a warship with cannons; **transports** are the ships carrying soldiers. · **Boiler** — the iron heart of a steamship's engine. · **Strike her colors** — haul down the flag; a ship's way of surrendering. · **Earthwork** — a fort built of packed earth and mud.

**Join screen** — sub-line: "Everyone plays Lt. Dowling. Hold the eastern door." · Button: "Take command →" / busy: "Taking command…"

**Waiting for approval:** "Hold tight! Your teacher is checking names. Fort Griffin is waiting for its commander."

**Briefing:** "The pass is quiet. Six guns, forty-seven men, and an empty sea horizon. Somewhere beyond it, a fleet is loading. Your quiet weeks begin now — stand ready."

**Low-meter banners:**
- ammunition low: "💣 The shell racks are running low. Every remaining shot must count."
- discipline low: "🧭 The men's nerve is fraying. Steady them — calm is what fast is made of."
- readiness low: "🎯 The fort is unready. The work not done in the quiet weeks gets paid for in the loud ones."

**Session-ended text:** "Your teacher ended this session. Stand easy — the pass will be here when you return."

**Verdict labels:** right = "The Guards' own way" · partial = "A hard lesson" · wrong = "A costly call"

**Result screen fall-note:** "This game measured the lesson of Sabine Pass: terrain plus drill plus discipline can beat numbers. The most lopsided win in Texas's war wasn't luck — the battle was really won in the boring weeks before it, and the astonishing part came after: forty-seven men guarding three hundred fifty prisoners, decently."

**Accuracy block:** "How well your calls matched what Lt. Dowling and the Davis Guards really did — prepare, hold fire, trust the stakes, honor the flag."

**Chapter panel list (client display):**
1. The Quiet Weeks — Aug 1863
2. Reading the Water — early Sept
3. The Fleet Appears — Sept 8, morning
4. The Hour Begins — 3:40 p.m.
5. The Turn — before 5 p.m.
6. After — evening

**Replay nudge:** "Play the day again — can you hold the pass and spend fewer shells?"

**Footer:** Made for 7th Grade Texas History · TEKS 7.5B, 7.8C

---

## Higgsfield assets (6 images, spec §5 + standard art-direction prefix; distance + smoke, zero gore)

| file | prompt core (append to standard prefix) | alt text |
|---|---|---|
| `title_hero.jpg` | A small earthen fort on a marshy pass at dawn, six guns behind mud walls, an empty sea horizon | A small earthen fort with six cannons behind mud walls at dawn, on a marshy pass with an empty sea horizon |
| `event_stakes.jpg` | Soldiers in rowboats planting tall range stakes in a narrow channel at low tide | Soldiers in rowboats planting tall wooden range stakes in a narrow channel at low tide |
| `event_channels.jpg` | Wide marshy water pass seen from a mud fort's parapet at low tide, two narrow channels of dark deep water split by a pale oyster-reef shoal, small marker stakes visible | The pass at low tide seen from the fort: two dark channels split by a pale oyster-reef shoal, with marker stakes in the water |
| `event_fleet.jpg` | Distant warship funnels and masts filling a gulf pass, seen over the fort's parapet | Distant warship funnels and masts filling the horizon of the pass, seen over the fort's earthen parapet |
| `event_hour.jpg` | Gun crews working with calm precision inside an earthwork, smoke rolling, an officer sighting along a stake line — no visible casualties | Gun crews working calmly inside the earthwork fort, smoke rolling, an officer sighting along the line of a range stake |
| `event_turn.jpg` | A steam gunboat aground and listing in a channel, white flag rising, crews in boats | A steam gunboat aground and listing in the channel, a white flag rising, crews moving in small boats |
| `event_after.jpg` | Forty-odd dusty artillerymen forming ranks as long files of prisoners come ashore — disbelief and discipline | A few dozen dusty artillerymen forming ranks at evening as long files of prisoners come ashore from boats |

`event_channels.jpg` is the one addition beyond the spec's six (chapter 2 needs its own card); ~2 credits. Ending/result art reuses `event_after.jpg`.
