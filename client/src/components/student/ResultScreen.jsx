// ResultScreen.jsx — the end of the day. Two stories, in order: (1) how the
// fort fared (Fort Score + ending tier), (2) the score that matters to your
// teacher — accuracy — then the debrief: the honest history of Sabine Pass,
// and the honest coda that holding this door kept Texas's war going.

import { Art } from '../../services/assets.jsx';

const TIER_CLASS = { top: 'win', mid: 'mid', low: 'low' };

export default function ResultScreen({ state, onPlayAgain }) {
  const end = state.matchEnd;
  const meta = end.meta || state.match?.begin?.meta;
  const you = end.you;
  const ending = you.ending;
  const score = you.score ?? 0;

  return (
    <div className="card result-screen">
      <div className="event-kicker">Sabine Pass · September 8, 1863</div>
      <h1 className={`result-headline ${TIER_CLASS[ending.key] || 'mid'}`}>{ending.title}</h1>

      <Art name="event_after.jpg" alt="A few dozen dusty artillerymen forming ranks at evening as long files of prisoners come ashore from boats" className="result-art" />

      <p className="fall-note">
        This game measured the lesson of Sabine Pass: terrain plus drill plus
        discipline can beat numbers. The most lopsided win in Texas's war wasn't
        luck — the battle was really won in the boring weeks before it, and the
        astonishing part came after: forty-seven men guarding three hundred fifty
        prisoners, decently.
      </p>

      <div className="ending-block mission">
        <p>{ending.text}</p>
      </div>

      <div className="score-block" aria-label="Fort Score">
        <div className="score-head">
          <span className="score-title">⚓ Fort Score</span>
          <span className="score-num">{score}<span className="muted"> / 300</span></span>
        </div>
        <span className="score-bar-track">
          <span className={`score-bar ${TIER_CLASS[ending.key] || 'mid'}`} style={{ width: `${Math.min(100, (score / 300) * 100)}%` }} />
        </span>
        <div className="meter-final-row">
          {Object.entries(you.meters || {}).map(([k, v]) => (
            <span key={k} className="meter-final">{meta?.meters?.[k]?.name || k}: <b>{v}</b></span>
          ))}
        </div>
      </div>

      <div className="accuracy-block">
        <div className="accuracy-number">{you.accuracy}%</div>
        <div>
          <b>Your accuracy — the score your teacher sees.</b>
          <p>
            How well your calls matched what Lt. Dowling and the Davis Guards
            really did — prepare, hold fire, trust the stakes, honor the flag.
          </p>
        </div>
      </div>

      <div className="debrief">
        <h3>What really happened</h3>
        <p>{you.debrief}</p>
      </div>

      <div className="btn-col">
        <button className="btn big" onClick={onPlayAgain}>Play the day again</button>
        <p className="replay-nudge muted">Try new choices — can you hold the pass and spend fewer shells?</p>
      </div>
    </div>
  );
}
