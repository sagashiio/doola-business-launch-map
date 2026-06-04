/* State Profile page — deep dive on a single formation state (?s=WY) */
const { useState: useStateSP } = React;

function getParam(name, def) {
  const v = new URLSearchParams(location.search).get(name);
  return v || def;
}

function profileOrFallback(abbr) {
  const s = BLM.stateByAbbr(abbr);
  const p = BLM.profiles[abbr];
  if (p) return { s, p };
  return {
    s,
    p: {
      tagline: "US formation state",
      bestFor: ["Operating businesses", "US market access"],
      speed: "Moderate — 3–5 days", maintenance: "Medium", privacy: "Medium",
      tax: "Varies by state", llc: Math.min(96, s.fit + 6), ccorp: Math.max(60, s.fit - 4),
      cost: "State filing fee", investor: "Workable",
      reasons: ["Recognized US business jurisdiction", "Access to US banking and payments", "Established formation process"],
    },
  };
}

function rankOf(abbr) {
  const sorted = [...BLM.states].sort((a, b) => b.fit - a.fit);
  return sorted.findIndex((x) => x.abbr === abbr) + 1;
}

function PageHeader() {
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

function StateHero({ s, p }) {
  const color = BLM.fitColor(s.fit);
  const rank = rankOf(s.abbr);
  return (
    <section className="sp-hero">
      <div className="sp-hero-main">
        <span className="profile-kicker">Formation state profile · 2026 Index</span>
        <h1 className="sp-name">{s.name}</h1>
        <p className="sp-tag">{p.tagline}</p>
        <div className="chips-soft">
          {p.bestFor.map((b) => <span key={b} className="soft-chip">{b}</span>)}
        </div>
        <div className="sp-cta">
          <button className="btn btn-solid btn-lg">Start forming in {s.name}</button>
          <a className="btn btn-outline btn-lg" href={"compare.html?s=" + s.abbr + ",DE,WY"}>Compare {s.abbr} vs DE &amp; WY</a>
        </div>
      </div>
      <div className="sp-hero-side">
        <ScoreRing value={s.fit} color={color} />
        <div className="sp-scoremeta">
          <span className="profile-scorelabel">Non-US Founder Fit</span>
          <div className="sp-rank">Ranked <b>#{rank}</b> of 51 states &amp; DC</div>
        </div>
      </div>
    </section>
  );
}

function StatStrip({ p, s }) {
  const stats = [
    ["Formation speed", p.speed], ["Annual maintenance", p.maintenance],
    ["Privacy", p.privacy], ["Tax", p.tax], ["Filing cost", p.cost], ["Investor fit", p.investor],
  ];
  return (
    <div className="sp-strip">
      {stats.map(([l, v]) => (
        <div className="sp-stat" key={l}>
          <span className="metric-label">{l}</span>
          <span className="sp-stat-val">{v}</span>
        </div>
      ))}
    </div>
  );
}

function StateApp() {
  const abbr = getParam("s", "WY").toUpperCase();
  const exists = !!BLM.stateByAbbr(abbr);
  const { s, p } = profileOrFallback(exists ? abbr : "WY");
  const pairs = BLM.cities.filter(c => ["TX", "FL", "NC", "CO", "TN", "GA"].includes(c.abbr)).slice(0, 3);

  return (
    <div className="page">
      <PageHeader />
      <main className="sp-wrap">
        <StateHero s={s} p={p} />
        <StatStrip p={p} s={s} />

        <div className="sp-grid">
          <div className="sp-col">
            <div className="profile-section">
              <h3 className="profile-h3">Why founders pick {s.abbr}</h3>
              <ul className="reason-list">
                {p.reasons.map((r) => <li key={r}>{r}</li>)}
              </ul>
            </div>
            <div className="profile-section">
              <h3 className="profile-h3">Entity fit</h3>
              <Bar label="LLC" value={p.llc} />
              <Bar label="C-Corp" value={p.ccorp} />
              <p className="sp-note">{p.investor === "Expected by most VCs" ? "Strong choice for venture-backed companies." : "Best suited to LLCs and owner-operated businesses."}</p>
            </div>
            <div className="profile-section pair-block">
              <h3 className="profile-h3">Form in {s.abbr} · build anywhere</h3>
              <p className="pair-note">Pair {s.name} formation with a high-momentum launch market:</p>
              <div className="pair-cities">
                {pairs.map((c) => (
                  <a key={c.name} className="pair-city" href={"doola Business Launch Map.html"}>
                    <span>{c.name}</span><b>{c.score}</b>
                  </a>
                ))}
              </div>
            </div>
          </div>

          <aside className="sp-side">
            <div className="sp-mapcard">
              <div className="sp-mapcard-head">
                <span className="metric-label">Where {s.abbr} sits on the map</span>
                <span className="sample-pill">Click any state</span>
              </div>
              <TileMap view="form" highlight={new Set([s.abbr])} recommendedCities={[]}
                selectedAbbr={s.abbr} searchAbbr={null}
                onSelectState={(a) => location.href = "state.html?s=" + a}
                onSelectCity={() => {}} />
            </div>
          </aside>
        </div>

        {/* shareable card */}
        <section className="sp-share">
          <div className="scard scard--1 sp-sharecard">
            <div className="scard-head">
              <span className="scard-brand">doola<i className="brand-dot" /></span>
              <span className="scard-rank">#{rankOf(s.abbr)}</span>
            </div>
            <p className="scard-line">{s.name} ranks #{rankOf(s.abbr)} for non-US founders forming a US business</p>
            <div className="scard-foot">
              <span>Non-US Founder Fit {s.fit}/100</span>
              <span className="scard-source">Business Launch Map · 2026 · by doola</span>
            </div>
          </div>
          <div className="sp-share-copy">
            <h3 className="profile-h3">Built to be shared</h3>
            <p className="sp-note">Every state profile generates an on-brand, citable ranking card for press and local media.</p>
            <button className="btn btn-outline">Download {s.abbr} card →</button>
          </div>
        </section>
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

ReactDOM.createRoot(document.getElementById("root")).render(<StateApp />);
