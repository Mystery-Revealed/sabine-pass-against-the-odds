// content.test.js — sanity + historical-balance checks on the Sabine Pass
// content bank (spec §1–§6). One class-wide role (Lt. Dick Dowling), six
// phases, choice-based, with NO early-fail: the pass holds in every run, and
// Ammunition/Discipline take unavoidable scripted hits once the fight begins.
import test from 'node:test';
import assert from 'node:assert/strict';
import game, { PHASES, fortScore, endingFor, ENDINGS } from '../src/games/sabinePass.js';

const SIDE = 'guards';

const allText = () =>
  PHASES.flatMap((p) => [p.event, ...p.steps.flatMap((s) => [s.prompt, ...s.choices.map((c) => `${c.label} ${c.feedback}`)])]).join(' ');

test('one class-wide role is the single side, with no rival', () => {
  assert.deepEqual(game.sides, [SIDE]);
  assert.equal(game.hasOpponent, false, 'everyone plays Lt. Dowling — a single class-wide accuracy group');
  assert.equal(game.totalActions, 12);
  assert.equal(game.chapterCount, 6);
  assert.ok(game.meta.variants[SIDE], 'The Davis Guards ships as the one variant');
  assert.deepEqual(game.meta.variants[SIDE].waypoints, [], 'no map: the fort-status panel replaces it');
});

test('six phases, each with an event and two graded decisions (right/partial/wrong)', () => {
  assert.equal(PHASES.length, 6, 'phase count');
  for (const [i, ph] of PHASES.entries()) {
    assert.ok(ph.title && ph.date && ph.event && ph.image, `phase ${i} metadata`);
    assert.equal(ph.steps.length, 2, `phase ${i} has 2 steps`);
    for (const [j, step] of ph.steps.entries()) {
      assert.equal(step.kind, 'decision', `phase ${i} step ${j} is a decision (no map)`);
      assert.ok(step.prompt?.length > 5, `phase ${i} step ${j} prompt`);
      const verdicts = step.choices.map((c) => c.verdict).sort();
      assert.deepEqual(verdicts, ['partial', 'right', 'wrong'], `phase ${i} step ${j} verdicts`);
      for (const c of step.choices) {
        assert.ok(c.label?.length > 5 && c.feedback?.length > 10, `phase ${i} step ${j} choice text`);
      }
    }
  }
  const steps = PHASES.flatMap((p) => p.steps);
  assert.equal(steps.length, 12, '12 graded actions');
});

test('meters start at 50/50/50 — readiness, discipline, ammunition', () => {
  const state = game.initMatch({ soloSide: SIDE });
  assert.deepEqual(state.sides[SIDE].meters, { readiness: 50, discipline: 50, ammunition: 50 });
});

test('the content teaches the spec’s content bank (TEKS 7.5B, 7.8C)', () => {
  const text = allText();
  assert.match(text, /Dowling/i, 'Lt. Dick Dowling is named');
  assert.match(text, /Davis Guards/i, 'the Davis Guards are named');
  assert.match(text, /Fort Griffin/i, 'Fort Griffin is named');
  assert.match(text, /Irish/i, 'the Guards are named as Irish dockworkers');
  assert.match(text, /reef/i, 'the oyster reef — geography is the lesson (7.8C)');
  assert.match(text, /channel/i, 'the two channels the reef forces ships into');
  assert.match(text, /stakes/i, 'the range stakes');
  assert.match(text, /Sachem/i, 'the gunboat Sachem');
  assert.match(text, /Clifton/i, 'the gunboat Clifton');
  assert.match(text, /boiler/i, 'the Sachem’s boiler hit');
  assert.match(text, /colors|surrender/i, 'the Clifton strikes her colors');
  assert.match(text, /prisoner/i, 'the roughly 350 prisoners taken');
  const debrief = game.report(game.initMatch({ soloSide: SIDE })).perSide[SIDE].debrief;
  assert.match(debrief, /Confederat/i, 'debrief names the Confederacy honestly');
  assert.match(debrief, /slavery/i, 'debrief names slavery as what the war defended');
  assert.match(debrief, /medal/i, 'debrief names the unique Davis Guards medal');
});

test('sensitivity: competence is graded, the cause is not celebrated, and there is no gore (spec §6, Rules 1, 2, 3)', () => {
  const text = allText();
  const debrief = game.report(game.initMatch({ soloSide: SIDE })).perSide[SIDE].debrief;
  assert.match(debrief, /Confederacy.*slavery|slavery.*Confederacy/is, 'the debrief ties the Confederacy plainly to slavery, not celebration');
  assert.doesNotMatch(text, /glorious cause|noble cause|heroes of the confederacy/i, 'no cause-glorifying language');
  assert.doesNotMatch(text, /savage|primitive|heathen|gore|corpse|dismember|slaughter/i, 'no slurs, no gore');
});

test('the counterintuitive lesson: holding fire under bombardment grades right, firing back immediately grades wrong', () => {
  const fleetStep = PHASES[2].steps[0];
  const holdFire = fleetStep.choices.find((c) => /hold fire/i.test(c.label));
  assert.ok(holdFire, 'an option to hold fire exists');
  assert.equal(holdFire.verdict, 'right', 'patience over panic — the fort stayed silent under early shelling');
  const openFire = fleetStep.choices.find((c) => /open fire at long range/i.test(c.label));
  assert.equal(openFire.verdict, 'wrong', 'firing wildly at long range wastes shells and surprise');
});

test('the design is honest: NO early-fail, and Ammunition/Discipline take scripted hits once the fight begins (spec §3)', () => {
  // No failCheck / failEnding wired: even all-wrong completes all 12 actions.
  const state = game.initMatch({ soloSide: SIDE });
  const rep = game.report(state);
  assert.equal(rep.perSide[SIDE].failed, false, 'there is no early game-over — the pass holds in every run');
  const scriptedAmmo = PHASES.map((p) => p.eventEffects?.ammunition ?? 0).reduce((a, b) => a + b, 0);
  const scriptedDiscipline = PHASES.map((p) => p.eventEffects?.discipline ?? 0).reduce((a, b) => a + b, 0);
  assert.ok(scriptedAmmo <= -15, `scripted Ammunition hits total ${scriptedAmmo} (shells spent once the guns speak)`);
  assert.ok(scriptedDiscipline < 0, `scripted Discipline hit totals ${scriptedDiscipline} (the morning shelling tests every nerve)`);
  assert.ok((PHASES[3].eventEffects?.ammunition ?? 0) < 0, 'Phase 4 (The Hour Begins) drops Ammunition');
  assert.ok((PHASES[4].eventEffects?.ammunition ?? 0) < 0, 'Phase 5 (The Turn) drops Ammunition');
});

// --- Playthrough helpers (drive the adapter directly, no GameManager) --------

function playRun(pick) {
  const state = game.initMatch({ soloSide: SIDE });
  for (let step = 0; step < game.totalActions; step++) {
    game.chapterEvent(state, SIDE);            // idempotent per phase; safe each step
    const res = game.resolve(state, SIDE, pick(state));
    assert.ok(!res.error, `step ${step} failed: ${res.error}`);
  }
  return game.report(state);
}

const rightMove = (state) => game.aiMove(state, SIDE);

const moveWithVerdict = (verdict) => (state) => {
  const ss = state.sides[SIDE];
  const steps = PHASES.flatMap((p) => p.steps);
  const step = steps[ss.cursor];
  const realIdx = step.choices.findIndex((c) => c.verdict === verdict);
  return { kind: step.kind, choiceIndex: ss.shuffles[ss.cursor].indexOf(realIdx) };
};

const wrongMove = moveWithVerdict('wrong');
const partialMove = moveWithVerdict('partial');

test('all-right run: 100% accuracy and "Against the Odds"', () => {
  const you = playRun(rightMove).perSide[SIDE];
  assert.equal(you.accuracy, 100);
  assert.equal(you.failed, false);
  assert.equal(you.ending.key, 'top');
  assert.equal(you.ending.title, ENDINGS.top.title);
  // Even a perfect run watches Ammunition run low — the scripted battle-phase
  // hits cannot be avoided. That is the honest design (spec §3).
  assert.ok(you.meters.ammunition < 50, `Ammunition fell to ${you.meters.ammunition}, never pinned high`);
});

test('all-wrong run: 0% accuracy, but the run still finishes (no early-fail)', () => {
  const you = playRun(wrongMove).perSide[SIDE];
  assert.equal(you.accuracy, 0, 'every wrong answer scores 0 across the full 12-action denominator');
  assert.equal(you.failed, false, 'the game never ends early — the pass still holds');
  assert.equal(you.ending.key, 'low');
  assert.equal(you.ending.title, ENDINGS.low.title);
});

test('all-partial run: 50% accuracy and "The Pass Held"', () => {
  const you = playRun(partialMove).perSide[SIDE];
  assert.equal(you.accuracy, 50, '12 halves = 50%');
  assert.equal(you.ending.key, 'mid');
  assert.equal(you.ending.title, ENDINGS.mid.title);
});

test('currentPrompt never leaks the answer key', () => {
  const state = game.initMatch({ soloSide: SIDE });
  game.chapterEvent(state, SIDE);
  const prompt = game.currentPrompt(state, SIDE);
  assert.equal(prompt.choices.length, 3);
  for (const c of prompt.choices) {
    if (typeof c === 'object') {
      assert.ok(!('verdict' in c) && !('feedback' in c) && !('effects' in c), 'no answer key on a choice');
    }
  }
});

test('fort-score tiers: Against the Odds >= 190, the Pass Held 110–189, A Near Thing < 110', () => {
  assert.equal(endingFor(300).key, 'top');
  assert.equal(endingFor(190).key, 'top');
  assert.equal(endingFor(189).key, 'mid');
  assert.equal(endingFor(110).key, 'mid');
  assert.equal(endingFor(109).key, 'low');
  assert.equal(fortScore({ readiness: 50, discipline: 50, ammunition: 50 }), 150);
});
