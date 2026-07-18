// FortPanel.jsx — the light fort-status panel that replaces a map (spec §1, §3).
// Two halves, both display-only (the server owns all gameplay truth):
//
//   1. FORT GRIFFIN & THE PASS — a small SVG scene: the earthwork, the oyster
//      reef splitting the pass into two channels, and the guns/stakes/chart/
//      drill that appear as the Readiness meter grows (the preparation is half
//      the game — spec §1). In the battle phases (3–6), a gunboat approaches
//      the staked channel, grounds when the Turn arrives, and a rescue boat
//      goes out After — narrated by chapterIndex, never gore.
//   2. THE DAY, PHASE BY PHASE — the six phases as a simple list with the
//      current phase highlighted.

const STAGES = [
  { key: 'guns',   name: 'Guns run out',    icon: '💣', at: 58 },
  { key: 'stakes', name: 'Range stakes set', icon: '📍', at: 66 },
  { key: 'chart',  name: 'Channels charted', icon: '🗺️', at: 74 },
  { key: 'drill',  name: 'Crews drilled',    icon: '🫡', at: 82 },
];

// Fixed phase design (client display only; titles mirror the adapter).
const PHASES = [
  { n: 1, title: 'The Quiet Weeks', date: 'Aug 1863' },
  { n: 2, title: 'Reading the Water', date: 'early Sept' },
  { n: 3, title: 'The Fleet Appears', date: 'Sept 8, a.m.' },
  { n: 4, title: 'The Hour Begins', date: '3:40 p.m.' },
  { n: 5, title: 'The Turn', date: 'before 5 p.m.' },
  { n: 6, title: 'After', date: 'evening' },
];

export default function FortPanel({ meters, chapterIndex = 0 }) {
  const readiness = meters?.readiness ?? 50;
  const built = (at) => readiness >= at;
  const cur = Math.max(0, Math.min(PHASES.length - 1, chapterIndex));

  const fleetVisible = cur >= 2;   // Phase 3 — The Fleet Appears
  const fleetClose = cur >= 3;     // Phase 4 — The Hour Begins
  const fleetGrounded = cur >= 4;  // Phase 5 — The Turn
  const rescueOut = cur >= 5;      // Phase 6 — After

  const sceneLabel = [
    'Fort Griffin on Sabine Pass. A reef splits the pass into two channels.',
    built(58) ? 'Six guns are run out along the wall.' : '',
    built(66) ? 'Range stakes are planted in both channels.' : '',
    built(74) ? 'Both channels are charted with measured ranges.' : '',
    built(82) ? 'The gun crews are drilled and ready.' : '',
    fleetVisible && !fleetGrounded ? 'A Union gunboat approaches the staked channel.' : '',
    fleetGrounded ? 'A gunboat is grounded in the channel, flag struck.' : '',
    rescueOut ? 'A rescue boat is headed out to the grounded ship.' : '',
  ].filter(Boolean).join(' ');

  return (
    <div className="mission-panel">
      <div className="mission-scene-wrap">
        <div className="panel-title">Fort Griffin &amp; the pass</div>
        <svg className="mission-scene" viewBox="0 0 300 170" role="img" aria-label={sceneLabel}>
          {/* sky + gulf water */}
          <rect x="0" y="0" width="300" height="86" className="sc-sky" rx="10" />
          <rect x="0" y="80" width="300" height="90" className="sc-water" rx="10" />

          {/* the oyster-reef shoal, splitting the pass into two channels */}
          <path d="M40 118 C 90 108, 130 128, 170 116 C 210 106, 250 122, 290 112 L290 128 C 250 138, 210 122, 170 132 C 130 144, 90 124, 40 134 Z"
                className="sc-reef" aria-hidden="true" />
          {/* the two channels (deep lanes on either side of the reef) */}
          <path d="M0 108 C 30 104, 55 112, 40 122 C 55 132, 30 140, 0 136 Z" className="sc-channel" aria-hidden="true" />
          <path d="M300 100 C 265 96, 240 108, 260 118 C 240 128, 265 140, 300 134 Z" className="sc-channel" aria-hidden="true" />

          {/* range stakes — small posts planted in both channels — Readiness >= 66 */}
          <g className={`sc-piece ${built(66) ? 'built' : 'planned'}`} aria-hidden="true">
            <line x1="14" y1="112" x2="14" y2="98" className="sc-stake-pole" /><circle cx="14" cy="97" r="2" className="sc-stake-flag" />
            <line x1="26" y1="128" x2="26" y2="114" className="sc-stake-pole" /><circle cx="26" cy="113" r="2" className="sc-stake-flag" />
            <line x1="272" y1="106" x2="272" y2="92" className="sc-stake-pole" /><circle cx="272" cy="91" r="2" className="sc-stake-flag" />
            <line x1="282" y1="122" x2="282" y2="108" className="sc-stake-pole" /><circle cx="282" cy="107" r="2" className="sc-stake-flag" />
          </g>

          {/* channel chart ticks — measured range marks — Readiness >= 74 */}
          <g className={`sc-piece ${built(74) ? 'built' : 'planned'}`} aria-hidden="true">
            <line x1="4" y1="106" x2="9" y2="106" className="sc-tick" />
            <line x1="4" y1="120" x2="9" y2="120" className="sc-tick" />
            <line x1="4" y1="134" x2="9" y2="134" className="sc-tick" />
            <line x1="291" y1="98" x2="296" y2="98" className="sc-tick" />
            <line x1="291" y1="112" x2="296" y2="112" className="sc-tick" />
            <line x1="291" y1="126" x2="296" y2="126" className="sc-tick" />
          </g>

          {/* Fort Griffin — the earthwork — always standing */}
          <g className="sc-fort" aria-hidden="true">
            <path d="M120 100 L124 82 L134 88 L142 78 L150 86 L158 78 L166 88 L176 82 L180 100 Z" className="sc-earthwork" />
            <rect x="118" y="98" width="64" height="14" className="sc-earthwork-base" />
          </g>

          {/* six guns run out along the wall — Readiness >= 58 */}
          <g className={`sc-piece ${built(58) ? 'built' : 'planned'}`} aria-hidden="true">
            {[126, 136, 146, 156, 166, 176].map((x, i) => (
              <g key={i} transform={`translate(${x} 100)`}>
                <rect x="-4" y="-2" width="10" height="4" rx="1.5" className="sc-cannon" />
                <circle cx="-4" cy="0" r="2.6" className="sc-cannon-wheel" />
              </g>
            ))}
          </g>

          {/* the drill pennant — crews drilled and ready — Readiness >= 82 */}
          <g className={`sc-piece ${built(82) ? 'built' : 'planned'}`} aria-hidden="true">
            <line x1="150" y1="78" x2="150" y2="58" className="sc-flagpole" />
            <path d="M150 58 L168 63 L150 68 Z" className="sc-pennant" />
          </g>

          {/* the Union gunboat — approaches, then grounds — Phase 3 onward */}
          {fleetVisible && (
            <g aria-hidden="true" className={fleetGrounded ? 'sc-ship grounded' : 'sc-ship'}
               transform={`translate(${fleetClose ? 250 : 296} ${fleetClose ? 104 : 96})`}>
              <path d="M-16 4 L16 4 L11 11 L-11 11 Z" className="sc-hull" />
              <rect x="-6" y="-9" width="5" height="13" className="sc-stack" />
              <rect x="3" y="-9" width="5" height="13" className="sc-stack" />
              {fleetGrounded && (
                <g>
                  <line x1="0" y1="-9" x2="0" y2="-18" className="sc-flagpole" />
                  <rect x="0" y="-18" width="9" height="6" className="sc-white-flag" />
                </g>
              )}
            </g>
          )}

          {/* a rescue boat, headed out — Phase 6 (After) */}
          {rescueOut && (
            <g aria-hidden="true" className="sc-rowboat" transform="translate(210 128)">
              <path d="M-8 2 L8 2 L5 6 L-5 6 Z" className="sc-hull-small" />
            </g>
          )}
        </svg>

        <div className="build-chips" role="list" aria-label="Fort readiness">
          {STAGES.map((s) => {
            const done = built(s.at);
            return (
              <div key={s.key} role="listitem" className={`build-chip ${done ? 'done' : ''}`}>
                <span aria-hidden="true">{s.icon}</span> {s.name}
                <b className="build-state">{done ? '✓ ready' : 'not yet'}</b>
              </div>
            );
          })}
        </div>
        <p className="build-hint">The fort readies itself as your <b>Readiness</b> meter grows.</p>
      </div>

      <div className="chapter-listing">
        <div className="panel-title">The day, phase by phase</div>
        <ol className="chapter-list">
          {PHASES.map((c, i) => {
            const state = i < cur ? 'past' : i === cur ? 'current' : 'future';
            return (
              <li key={c.n} className={`chapter-item ${state}`} aria-current={state === 'current' ? 'step' : undefined}>
                <span className="chapter-dot" aria-hidden="true">{i < cur ? '✓' : c.n}</span>
                <span className="chapter-name">{c.title}</span>
                <span className="chapter-date">{c.date}</span>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
