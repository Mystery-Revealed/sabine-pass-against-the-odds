# Sabine Pass: Against the Odds

**Source:** not yet pushed to GitHub or deployed to Render.

A solo, class-wide Texas History tactics game for **Unit 5 — the Civil War**.
Everyone in the class plays **Lt. Dick Dowling**, commanding roughly forty-seven men of the
**Davis Guards** at Fort Griffin, **September 8, 1863**.

> Forty-seven Irish dockworkers, six cannons, and one muddy fort — against a Union fleet
> carrying thousands. You can't outgun them. But you know every yard of this water, and
> you've been practicing.

- **TEKS:** 7.5B (the Battle of Sabine Pass), 7.8C (geography's effect on events — the pass IS the lesson)
- **Shape:** 6 phases × 2 graded decisions = **12 graded actions**; three meters — 🎯 **Readiness**, 🧭 **Discipline**, 💣 **Ammunition** — all start at 50. The first three phases are the quiet weeks *before* the fleet arrives (preparation is half the game); the last three are the hour of battle.
- **The honest design:** there is **no early-fail** — the pass holds in every run. Ammunition takes **unavoidable scripted hits** once the guns speak (Phase 4 and Phase 5, −10 each) and Discipline takes one scripted hit under the Phase 3 bombardment (−5) — even a perfect run ends with the shell racks low, because the real Guards fired almost everything they had in under an hour. Preparation made every shell count; it didn't make them infinite.
- **Sensitivity:** competence and courage are graded; the Confederate cause is never celebrated. The debrief states plainly that holding this door kept Texas's war going, and that war was fought to defend slavery — both the skill on display and the cause it served are named honestly. The Davis Guards were immigrant Texans (Irish dockworkers), an immigrant story inside a Texas story. Non-graphic throughout: disabled boilers and grounded gunboats, never bodies.

Built on the shared Texas History game engine (Pattern A): server-authoritative Node + Express + Socket.IO, a React 18 + Vite thin client, one Render web service, and a live **Teacher Command Center** reporting one class-wide accuracy group. All session state lives in server memory — no database. See `E:\Mystery Revealed\Apps and Games\Texas History\Common_Build_Standards.md`.

## Run it locally

```bash
npm install          # cascades to server/ and client/ via postinstall (exFAT-safe, no workspaces)
npm run build        # builds the React client into client/dist
npm start            # node server/src/index.js — serves the built client + sockets on :4730
```

Then open:
- **Students:** <http://localhost:4730/>
- **Teacher Command Center:** <http://localhost:4730/#teacher> (create a session, share the 6-digit code)

For client hot-reload during development, run the server (`npm start`) and, in another terminal, `npm run dev:client` (Vite on :5176, proxying sockets to :4730).

```bash
npm test             # server test suite (content bank, balance, lifecycle, sensitivity, scoring)
```

## Deploy (Render) & embed (Wix)

- Not yet pushed to GitHub. `render.yaml` is included: `buildCommand: npm install && npm run build`, `startCommand: node server/src/index.js`. Render sets `PORT`.
- In Wix: **Add → Embed Code → Embed a Site**, paste the Render HTTPS URL (~1000×720). Put the `#teacher` route on a **password-protected** Wix page; the in-app 4-digit PIN is a second layer.

## Layout

```
server/src/games/sabinePass.js   the game: 6 phases, the answer key (verdicts/effects/feedback), the debrief
server/src/games/_stepGame.js    the shared step-game factory (createStepGame)
server/src/GameManager.js        sessions, roster, class accuracy, PDF data — engine (unchanged)
client/src/components/student/    Datapad (title/how/join), MatchView, ResultScreen
client/src/components/shared/     FortPanel (the fort-readiness SVG scene), MetersBar
client/src/components/teacher/    CommandCenter (code, approval, roster, PDF, end-session)
client/public/assets/images/      7 Higgsfield illustrations (title + 6 phase event cards)
Sabine_Pass_Content.md            the full Fable content pass this adapter was built from
```

*Made for 7th Grade Texas History · TEKS 7.5B, 7.8C.*
