/* Section modules — part 2: report, methodology, shareable cards, footer */

function ReportModule() {
  const mini = [
    { tag: "Formation", title: "Best states for non-US founders", lead: "Wyoming", n: "92" },
    { tag: "Launch", title: "Best launch markets for ecommerce", lead: "Miami, FL", n: "86" },
    { tag: "Head to head", title: "Delaware vs. Wyoming breakdown", lead: "By entity type", n: "" },
    { tag: "Momentum", title: "Fastest-rising founder markets", lead: "Nashville, TN", n: "+12" },
  ];
  return (
    <section className="sec sec--report">
      <div className="report-inner">
        <div className="report-left">
          <span className="report-badge">2026 Edition · Annual Index</span>
          <h2 className="report-title">2026 doola International Founder Launch Index</h2>
          <p className="report-desc">A data-backed ranking of the best US states and launch markets for non-US founders starting a US business.</p>
          <div className="report-cta">
            <button className="btn btn-solid">Download the 2026 Report</button>
            <button className="btn btn-ghost btn-ghost--dark">View methodology</button>
            <button className="btn btn-ghost btn-ghost--dark">Press resources</button>
          </div>
          <div className="report-stats">
            <div><b>51</b><span>states &amp; DC ranked</span></div>
            <div><b>40+</b><span>launch markets</span></div>
            <div><b>7</b><span>data categories</span></div>
          </div>
        </div>
        <div className="report-right">
          {mini.map((m) => (
            <article className="report-mini" key={m.title}>
              <span className="rm-tag">{m.tag}</span>
              <h4>{m.title}</h4>
              <div className="rm-foot">
                <span className="rm-lead">{m.lead}</span>
                {m.n && <span className="rm-n">{m.n}</span>}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Methodology() {
  const cats = ["Formation cost", "Annual compliance", "Processing speed",
    "Business application momentum", "Employment & wage context",
    "Local startup signals", "doola aggregate trends"];
  return (
    <section className="sec sec--method">
      <div className="method-inner">
        <div className="method-head">
          <span className="sec-kicker">How it's built</span>
          <p className="method-lead">Scores combine public datasets, state formation requirements, local market indicators, and anonymized doola insights where available.</p>
        </div>
        <div className="method-cats">
          {cats.map((c) => <span key={c} className="method-cat">{c}</span>)}
        </div>
      </div>
    </section>
  );
}

function ShareCards() {
  const cards = [
    { rank: "#1", line: "Wyoming ranks #1 for low-maintenance LLC formation", who: "for non-US founders" },
    { rank: "#3", line: "Austin ranks #3 for international SaaS founders", who: "launch market" },
    { rank: "#1", line: "Delaware remains strongest for venture-backed C-Corps", who: "investor fit" },
  ];
  return (
    <section className="sec sec--share">
      <SectionHead kicker="Built to be cited" title="Shareable rankings for local markets"
        sub="Every state and market generates a clean, on-brand card — ready for press, local media, and founder communities." />
      <div className="share-grid">
        {cards.map((c, i) => (
          <article className={"scard scard--" + i} key={c.line}>
            <div className="scard-head">
              <span className="scard-brand">doola<i className="brand-dot" /></span>
              <span className="scard-rank">{c.rank}</span>
            </div>
            <p className="scard-line">{c.line}</p>
            <div className="scard-foot">
              <span>{c.who}</span>
              <span className="scard-source">doola Business Launch Map · 2026</span>
            </div>
          </article>
        ))}
      </div>
      <div className="share-actions">
        <button className="btn btn-ghost">Generate a card for any state →</button>
      </div>
    </section>
  );
}

function PageHints() {
  const pages = ["State profile", "City / metro profile", "Delaware vs. Wyoming", "Founder type", "Annual report", "Methodology"];
  return (
    <section className="sec sec--hints">
      <span className="sec-kicker">Inside the map</span>
      <div className="hint-row">
        {pages.map((p) => (
          <a key={p} href="#" className="hint-pill" onClick={(e) => e.preventDefault()}>{p}<span className="hint-arrow">→</span></a>
        ))}
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <Logo />
        <button className="btn btn-solid">Explore the Map</button>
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
  );
}

Object.assign(window, { ReportModule, Methodology, ShareCards, PageHints, Footer });
