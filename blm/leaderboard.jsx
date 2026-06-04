/* Leaderboard — "best geographies" ranked board (formation states + launch markets) */
const { useState: useStateLB } = React;

function deltaFor(seed) {
  // deterministic pseudo movement for sample data: -3..+3
  return ((Math.round(seed * 13) % 7) - 3);
}

function Delta({ v }) {
  if (v === 0) return <span className="lb-delta lb-delta--flat">—</span>;
  const up = v > 0;
  return <span className={"lb-delta " + (up ? "lb-delta--up" : "lb-delta--down")}>{up ? "▲" : "▼"}{Math.abs(v)}</span>;
}

function Leaderboard({ onPickState, onPickCity }) {
  const [tab, setTab] = useStateLB("form");
  const isForm = tab === "form";

  const stateRows = [...BLM.states].sort((a, b) => b.fit - a.fit).slice(0, 10);
  const cityRows = [...BLM.cities].sort((a, b) => b.score - a.score);
  const rows = isForm ? stateRows : cityRows;
  const max = isForm ? 100 : 100;

  const medal = (i) => (i === 0 ? "①" : i === 1 ? "②" : i === 2 ? "③" : null);

  return (
    <section className="sec sec--leaderboard" id="leaderboard">
      <div className="lb-head">
        <div>
          <span className="sec-kicker">2026 Launch Index · live leaderboard</span>
          <h2 className="sec-title">The best geographies for non-US founders</h2>
          <p className="sec-sub">A running ranking of where international founders are forming and launching US businesses. Updated for the 2026 Index.</p>
        </div>
        <div className="lb-toggle">
          <button className={"seg-btn" + (isForm ? " seg-btn--on" : "")} onClick={() => setTab("form")}>Formation states</button>
          <button className={"seg-btn" + (!isForm ? " seg-btn--on" : "")} onClick={() => setTab("launch")}>Launch markets</button>
        </div>
      </div>

      <div className="lb-card">
        <div className="lb-colhead">
          <span>#</span><span>{isForm ? "State" : "Market"}</span>
          <span className="lb-ch-score">{isForm ? "Founder fit" : "Market score"}</span>
          <span className="lb-ch-delta">YoY</span><span />
        </div>
        {rows.map((r, i) => {
          const score = isForm ? r.fit : r.score;
          const name = isForm ? r.name : r.name;
          const tag = isForm ? (BLM.profiles[r.abbr]?.tagline || "US formation state") : r.bestFor;
          const color = isForm ? BLM.fitColor(r.fit) : "#191510";
          const ink = isForm ? BLM.fitInk(r.fit) : "#fff";
          const d = deltaFor(score + i);
          return (
            <div className={"lb-row" + (i < 3 ? " lb-row--top" : "")} key={name}
                 onClick={() => isForm ? onPickState(r.abbr) : onPickCity(r.name)}>
              <span className="lb-rank">{medal(i) || (i + 1)}</span>
              <div className="lb-id">
                <span className="lb-badge" style={{ background: color, color: ink }}>{isForm ? r.abbr : "◍"}</span>
                <div className="lb-namewrap">
                  <span className="lb-name">{name}</span>
                  <span className="lb-tagline">{tag}</span>
                </div>
              </div>
              <div className="lb-scorewrap">
                <div className="lb-bar"><span style={{ width: (score / max * 100) + "%", background: isForm ? BLM.fitColor(r.fit) : "var(--ink)" }} /></div>
                <b className="lb-score">{score}</b>
              </div>
              <Delta v={d} />
              <span className="lb-link">{isForm ? "State profile" : "Market"} →</span>
            </div>
          );
        })}
        <div className="lb-foot">
          <span>Sample data · 2026 concept. YoY movement illustrative.</span>
          <a className="lb-foot-link" href={"compare.html?s=" + (isForm ? "WY,DE,FL" : "WY,DE,FL")}>Open full leaderboard &amp; compare →</a>
        </div>
      </div>
    </section>
  );
}

Object.assign(window, { Leaderboard });
