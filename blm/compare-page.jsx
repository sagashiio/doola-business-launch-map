/* Compare page — side-by-side formation states (?s=WY,DE,FL) */
const { useState: useStateCP } = React;

function cpParam() {
  const v = new URLSearchParams(location.search).get("s");
  const arr = (v ? v.split(",") : ["WY", "DE", "FL"]).map((x) => x.toUpperCase()).filter((a) => BLM.stateByAbbr(a));
  return arr.slice(0, 4);
}
function cpProfile(abbr) {
  const s = BLM.stateByAbbr(abbr), p = BLM.profiles[abbr];
  return p ? { s, p } : { s, p: {
    tagline: "US formation state", bestFor: ["Operating businesses"],
    speed: "Moderate", maintenance: "Medium", privacy: "Medium", tax: "Varies",
    llc: Math.min(96, s.fit + 6), ccorp: Math.max(60, s.fit - 4), cost: "State fee", investor: "Workable",
    reasons: [], } };
}

function CompareHeader() {
  return (
    <header className="site-header page-header">
      <Logo />
      <a className="back-link" href="doola Business Launch Map.html">← Back to the Launch Map</a>
      <div className="header-cta">
        <a className="btn btn-ghost" href="doola Business Launch Map.html">Explore the Map</a>
        <button className="btn btn-solid">Start forming</button>
      </div>
    </header>
  );
}

function maxBy(rows, fn) { return Math.max(...rows.map(fn)); }

function CompareApp() {
  const [sel, setSel] = useStateCP(cpParam());
  const data = sel.map(cpProfile);

  const toggle = (abbr) => setSel((prev) => {
    if (prev.includes(abbr)) return prev.length > 2 ? prev.filter((a) => a !== abbr) : prev;
    return prev.length < 4 ? [...prev, abbr] : prev;
  });

  const fitMax = maxBy(data, (d) => d.s.fit);
  const llcMax = maxBy(data, (d) => d.p.llc);
  const ccMax = maxBy(data, (d) => d.p.ccorp);

  const rows = [
    { label: "Non-US founder fit", get: (d) => d.s.fit + " / 100", win: (d) => d.s.fit === fitMax },
    { label: "LLC fit", get: (d) => d.p.llc + " / 100", win: (d) => d.p.llc === llcMax },
    { label: "C-Corp fit", get: (d) => d.p.ccorp + " / 100", win: (d) => d.p.ccorp === ccMax },
    { label: "Formation speed", get: (d) => d.p.speed },
    { label: "Annual maintenance", get: (d) => d.p.maintenance },
    { label: "Privacy", get: (d) => d.p.privacy },
    { label: "Tax", get: (d) => d.p.tax },
    { label: "Filing cost", get: (d) => d.p.cost },
    { label: "Investor fit", get: (d) => d.p.investor },
  ];

  const bestLLC = data.reduce((a, b) => (b.p.llc > a.p.llc ? b : a));
  const bestCC = data.reduce((a, b) => (b.p.ccorp > a.p.ccorp ? b : a));
  const bestFit = data.reduce((a, b) => (b.s.fit > a.s.fit ? b : a));

  const others = BLM.states.filter((x) => !sel.includes(x.abbr)).sort((a, b) => b.fit - a.fit);

  return (
    <div className="page">
      <CompareHeader />
      <main className="cp-wrap">
        <section className="cp-hero">
          <span className="profile-kicker">Compare formation states · 2026 Index</span>
          <h1 className="cp-title">Delaware vs. Wyoming is not one-size-fits-all.</h1>
          <p className="cp-sub">Compare up to four US formation states across founder fit, entity type, cost, privacy, and investor expectations.</p>
        </section>

        {/* picker */}
        <div className="cp-picker">
          <div className="cp-picked">
            {sel.map((a) => {
              const s = BLM.stateByAbbr(a);
              return (
                <span key={a} className="cp-pick" style={{ borderColor: BLM.fitColor(s.fit) }}>
                  <b style={{ color: "var(--accent)" }}>{a}</b> {s.name}
                  {sel.length > 2 && <button onClick={() => toggle(a)} aria-label="Remove">×</button>}
                </span>
              );
            })}
          </div>
          {sel.length < 4 && (
            <div className="cp-add">
              <span className="cp-add-label">Add a state</span>
              <div className="cp-add-chips">
                {others.slice(0, 8).map((s) => (
                  <button key={s.abbr} className="chip" onClick={() => toggle(s.abbr)}>+ {s.abbr}</button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* score chart */}
        <div className="cp-chart">
          {data.map((d) => (
            <div className="cp-chart-col" key={d.s.abbr}>
              <div className="cp-bars">
                {[["Fit", d.s.fit], ["LLC", d.p.llc], ["C-Corp", d.p.ccorp]].map(([lab, v]) => (
                  <div className="cp-barwrap" key={lab}>
                    <div className="cp-bar-track">
                      <div className="cp-bar" style={{ height: v + "%", background: lab === "Fit" ? BLM.fitColor(d.s.fit) : (lab === "LLC" ? "#C99A00" : "#191510") }}>
                        <span className="cp-bar-val">{v}</span>
                      </div>
                    </div>
                    <span className="cp-bar-lab">{lab}</span>
                  </div>
                ))}
              </div>
              <div className="cp-chart-foot" style={{ background: BLM.fitColor(d.s.fit), color: BLM.fitInk(d.s.fit) }}>{d.s.abbr}</div>
            </div>
          ))}
        </div>

        {/* table */}
        <div className="cp-table" style={{ gridTemplateColumns: `200px repeat(${data.length}, 1fr)` }}>
          <div className="cp-th" />
          {data.map((d) => (
            <a className="cp-th cp-th--state" key={d.s.abbr} href={"state.html?s=" + d.s.abbr}>
              <span className="cp-th-badge" style={{ background: BLM.fitColor(d.s.fit), color: BLM.fitInk(d.s.fit) }}>{d.s.abbr}</span>
              <div><b>{d.s.name}</b><span>{d.p.tagline}</span></div>
            </a>
          ))}
          {rows.map((r) => (
            <React.Fragment key={r.label}>
              <div className="cp-rl">{r.label}</div>
              {data.map((d) => (
                <div className={"cp-val" + (r.win && r.win(d) ? " cp-val--win" : "")} key={d.s.abbr + r.label}>
                  {r.win && r.win(d) && <span className="dvw-check">✓</span>}{r.get(d)}
                </div>
              ))}
            </React.Fragment>
          ))}
        </div>

        {/* recommendation */}
        <section className="cp-rec">
          <h3 className="profile-h3">The quick read</h3>
          <div className="cp-rec-grid">
            <div className="cp-rec-card"><span>Best for LLCs</span><b>{bestLLC.s.name}</b></div>
            <div className="cp-rec-card"><span>Best for C-Corps</span><b>{bestCC.s.name}</b></div>
            <div className="cp-rec-card"><span>Highest non-US founder fit</span><b>{bestFit.s.name}</b></div>
          </div>
          <p className="sp-note">doola files and maintains your entity in any of these states — and you can restructure as you grow.</p>
          <div className="sp-cta">
            <button className="btn btn-solid btn-lg">Start forming with doola</button>
            <a className="btn btn-outline btn-lg" href="doola Business Launch Map.html">Back to the map</a>
          </div>
        </section>

        {/* map */}
        <div className="sp-mapcard cp-mapcard">
          <div className="sp-mapcard-head">
            <span className="metric-label">Compared states on the map</span>
            <span className="sample-pill">Click to open a profile</span>
          </div>
          <TileMap view="form" highlight={new Set(sel)} recommendedCities={[]}
            selectedAbbr={null} searchAbbr={null}
            onSelectState={(a) => location.href = "state.html?s=" + a} onSelectCity={() => {}} />
        </div>
      </main>

      <footer className="site-footer">
        <div className="footer-top">
          <Logo />
          <a className="btn btn-solid" href="doola Business Launch Map.html">Back to the Launch Map</a>
        </div>
        <p className="footer-disclaimer">
          Scores and rankings shown are sample data for this concept design. The final product combines public datasets,
          state formation requirements, local market indicators, and anonymized doola insights where available.
          This is informational and not legal or tax advice.
        </p>
        <div className="footer-bar">
          <span>© 2026 doola · Business Launch Map</span>
          <span>A doola data product &amp; digital PR asset</span>
        </div>
      </footer>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<CompareApp />);
