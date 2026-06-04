/* Header, hero filter controls, ranking panel, and state drawer */
const { useState: useStateP } = React;

function Wordmark({ className }) {
  return <span className={"brand-mark" + (className ? " " + className : "")}>doola<i className="brand-dot" /></span>;
}

function Logo() {
  return (
    <div className="brand">
      <span className="brand-glyph"><span className="brand-pin" /></span>
      <div className="brand-titles">
        <span className="brand-product-main">Business Launch Map</span>
        <span className="brand-by">brought to you by <Wordmark /></span>
      </div>
    </div>
  );
}

function Header() {
  const nav = ["Leaderboard", "Formation states", "Launch markets", "Delaware vs. Wyoming", "2026 Report"];
  return (
    <header className="site-header">
      <Logo />
      <nav className="site-nav">
        {nav.map((n) => <a key={n} href="#" onClick={(e)=>e.preventDefault()}>{n}</a>)}
      </nav>
      <div className="header-cta">
        <button className="btn btn-ghost">Sign in</button>
        <button className="btn btn-solid">Explore the Map</button>
      </div>
    </header>
  );
}

/* Founder type + priority + entity + view toggle + search + compare */
function FilterPanel({ ft, setFt, priority, setPriority, entity, setEntity,
                       view, setView, search, setSearch, onCompare }) {
  return (
    <aside className="filter-panel">
      <div className="fp-block">
        <label className="fp-label">Founder type</label>
        <div className="chip-row">
          {BLM.founderTypes.map((t) => (
            <button key={t.id}
              className={"chip" + (ft === t.id ? " chip--on" : "")}
              onClick={() => setFt(t.id)}>{t.label}</button>
          ))}
        </div>
      </div>

      <div className="fp-grid">
        <div className="fp-block">
          <label className="fp-label">Priority</label>
          <div className="select-wrap">
            <select value={priority} onChange={(e) => setPriority(e.target.value)}>
              {BLM.priorities.map((p) => <option key={p.id} value={p.id}>{p.label}</option>)}
            </select>
          </div>
        </div>
        <div className="fp-block">
          <label className="fp-label">Entity path</label>
          <div className="seg seg--sm">
            {BLM.entityPaths.map((e) => (
              <button key={e.id}
                className={"seg-btn" + (entity === e.id ? " seg-btn--on" : "")}
                onClick={() => setEntity(e.id)}>{e.label}</button>
            ))}
          </div>
        </div>
      </div>

      <div className="fp-block">
        <label className="fp-label">View</label>
        <div className="seg seg--view">
          <button className={"seg-btn" + (view === "form" ? " seg-btn--on" : "")}
            onClick={() => setView("form")}>Where to Form</button>
          <button className={"seg-btn" + (view === "launch" ? " seg-btn--on" : "")}
            onClick={() => setView("launch")}>Where to Launch</button>
        </div>
      </div>

      <div className="fp-block">
        <label className="fp-label">Find a state or city</label>
        <div className="search-wrap">
          <svg viewBox="0 0 16 16" className="search-ic" aria-hidden="true">
            <circle cx="7" cy="7" r="5" fill="none" stroke="currentColor" strokeWidth="1.6"/>
            <line x1="11" y1="11" x2="14.5" y2="14.5" stroke="currentColor" strokeWidth="1.6"/>
          </svg>
          <input value={search} onChange={(e) => setSearch(e.target.value)}
            placeholder="e.g. Wyoming, Austin…" />
        </div>
      </div>

      <button className="btn btn-compare" onClick={onCompare}>
        <span className="cmp-ic">⇄</span> Compare states
      </button>
    </aside>
  );
}

/* Live ranking panel beside the map */
function RankingPanel({ ft, view, onSelectState, onSelectCity, onCompare, compareSet }) {
  const type = BLM.founderTypes.find((t) => t.id === ft);
  const isLaunch = view === "launch";

  const items = isLaunch
    ? type.launch.map((n) => BLM.cityByName(n)).filter(Boolean)
        .sort((a, b) => b.score - a.score)
    : type.formation.map((a) => BLM.stateByAbbr(a)).filter(Boolean)
        .sort((a, b) => b.fit - a.fit);

  const reasonsFor = (s) => {
    const p = BLM.profiles[s.abbr];
    if (p) return p.reasons.slice(0, 2);
    return ["No state income tax", "Strong founder ecosystem"];
  };

  return (
    <section className="rank-panel">
      <div className="rank-head">
        <div>
          <h2 className="rank-title">
            {isLaunch ? "Best launch markets" : "Best formation states"}
          </h2>
          <p className="rank-sub">for {type.label.toLowerCase()}{/founder/i.test(type.label) ? "s" : " founders"}</p>
        </div>
        <span className="rank-tag">{isLaunch ? "Launch" : "Formation"} · live</span>
      </div>

      <div className="rank-list">
        {items.map((it, i) => isLaunch ? (
          <article className="rank-card" key={it.name} onClick={() => onSelectCity(it.name)}>
            <span className="rank-num">{i + 1}</span>
            <div className="rank-body">
              <div className="rank-row1">
                <h3>{it.name}</h3>
                <span className="rank-score rank-score--amber">{it.score}</span>
              </div>
              <p className="rank-reasons">{it.bestFor}</p>
              <div className="rank-meta">
                <span>Momentum: {it.momentum}</span><span className="meta-dot" />
                <span>Ecosystem: {it.ecosystem}</span>
              </div>
            </div>
          </article>
        ) : (
          <article className="rank-card" key={it.abbr} onClick={() => onSelectState(it.abbr)}>
            <span className="rank-num">{i + 1}</span>
            <span className="rank-badge" style={{ background: BLM.fitColor(it.fit), color: BLM.fitInk(it.fit) }}>{it.abbr}</span>
            <div className="rank-body">
              <div className="rank-row1">
                <h3>{it.name}</h3>
                <span className="rank-score">{it.fit}</span>
              </div>
              <ul className="rank-reasons-list">
                {reasonsFor(it).map((r) => <li key={r}>{r}</li>)}
              </ul>
              <div className="rank-actions">
                <button className="link-btn" onClick={(e) => { e.stopPropagation(); onSelectState(it.abbr); }}>View state profile</button>
                <button className={"chip-mini" + (compareSet.has(it.abbr) ? " chip-mini--on" : "")}
                  onClick={(e) => { e.stopPropagation(); onCompare(it.abbr); }}>
                  {compareSet.has(it.abbr) ? "✓ In compare" : "Compare"}
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
      <p className="rank-foot">Sample data for concept design · scores illustrative</p>
    </section>
  );
}

Object.assign(window, { Header, Logo, Wordmark, FilterPanel, RankingPanel });
