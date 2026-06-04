/* App root — owns state, composes hero (map + filters + ranking) and all modules */
const { useState, useMemo, useEffect } = React;

function resolveSearch(q) {
  if (!q || !q.trim()) return null;
  const s = q.trim().toLowerCase();
  const st = BLM.states.find((x) => x.name.toLowerCase().includes(s) || x.abbr.toLowerCase() === s);
  if (st) return st.abbr;
  const c = BLM.cities.find((x) => x.name.toLowerCase().includes(s));
  if (c) return c.abbr;
  return null;
}

function CompareTray({ compareSet, onRemove, onOpen, onClear }) {
  const arr = [...compareSet];
  if (arr.length === 0) return null;
  return (
    <div className="cmp-tray">
      <div className="cmp-tray-inner">
        <span className="cmp-tray-label">Comparing</span>
        <div className="cmp-chips">
          {arr.map((a) => {
            const s = BLM.stateByAbbr(a);
            return (
              <span key={a} className="cmp-chip">
                <b style={{ color: BLM.fitColor(s.fit) === "#E2F1E8" ? "#0B7A47" : BLM.fitColor(s.fit) }}>{a}</b>
                {s.name}
                <button onClick={() => onRemove(a)} aria-label="Remove">×</button>
              </span>
            );
          })}
          {arr.length < 3 && <span className="cmp-hint">add up to {3 - arr.length} more</span>}
        </div>
        <div className="cmp-tray-actions">
          <button className="link-btn" onClick={onClear}>Clear</button>
          <button className="btn btn-solid btn-sm" onClick={onOpen} disabled={arr.length < 2}>
            Compare {arr.length} states
          </button>
        </div>
      </div>
    </div>
  );
}

function CompareModal({ open, compareSet, onClose }) {
  if (!open) return null;
  const arr = [...compareSet].map((a) => BLM.stateByAbbr(a));
  const rows = [
    ["Non-US founder fit", (s) => s.fit + " / 100"],
    ["LLC fit", (s) => (BLM.profiles[s.abbr]?.llc ?? "—") + (BLM.profiles[s.abbr] ? " / 100" : "")],
    ["C-Corp fit", (s) => (BLM.profiles[s.abbr]?.ccorp ?? "—") + (BLM.profiles[s.abbr] ? " / 100" : "")],
    ["Formation speed", (s) => BLM.profiles[s.abbr]?.speed ?? "Moderate"],
    ["Annual maintenance", (s) => BLM.profiles[s.abbr]?.maintenance ?? "Medium"],
    ["Privacy", (s) => BLM.profiles[s.abbr]?.privacy ?? "Medium"],
    ["Tax", (s) => BLM.profiles[s.abbr]?.tax ?? "Varies"],
    ["Investor fit", (s) => BLM.profiles[s.abbr]?.investor ?? "Workable"],
  ];
  return (
    <div className="modal-scrim" onClick={onClose}>
      <div className="cmp-modal" onClick={(e) => e.stopPropagation()}>
        <button className="drawer-close" onClick={onClose} aria-label="Close">×</button>
        <h2 className="cmp-modal-title">State comparison</h2>
        <div className="cmp-table" style={{ gridTemplateColumns: `180px repeat(${arr.length}, 1fr)` }}>
          <div className="cmp-th" />
          {arr.map((s) => (
            <div className="cmp-th cmp-th--state" key={s.abbr}>
              <span className="cmp-th-badge" style={{ background: BLM.fitColor(s.fit), color: BLM.fitInk(s.fit) }}>{s.abbr}</span>
              {s.name}
            </div>
          ))}
          {rows.map(([label, fn]) => (
            <React.Fragment key={label}>
              <div className="cmp-rl">{label}</div>
              {arr.map((s) => <div className="cmp-val" key={s.abbr + label}>{fn(s)}</div>)}
            </React.Fragment>
          ))}
        </div>
        <div className="cmp-modal-actions">
          <a className="btn btn-solid btn-sm" href={"compare.html?s=" + [...compareSet].join(",")}>Open full comparison page →</a>
          <p className="cmp-modal-foot">Sample data for concept design · scores illustrative.</p>
        </div>
      </div>
    </div>
  );
}

function App() {
  const [ft, setFt] = useState("nonus");
  const [priority, setPriority] = useState("cost");
  const [entity, setEntity] = useState("llc");
  const [view, setView] = useState("form");
  const [search, setSearch] = useState("");
  const [drawer, setDrawer] = useState({ open: false, payload: null });
  const [compareSet, setCompareSet] = useState(new Set(["WY", "DE"]));
  const [compareOpen, setCompareOpen] = useState(false);

  const type = BLM.founderTypes.find((t) => t.id === ft);
  const highlight = useMemo(() => new Set(type.formation), [ft]);
  const recCities = useMemo(() => type.launch, [ft]);
  const searchAbbr = useMemo(() => resolveSearch(search), [search]);

  const openState = (abbr) => setDrawer({ open: true, payload: { kind: "state", data: BLM.stateByAbbr(abbr) } });
  const openCity = (name) => setDrawer({ open: true, payload: { kind: "city", data: BLM.cityByName(name) } });
  const closeDrawer = () => setDrawer((d) => ({ ...d, open: false }));

  const toggleCompare = (abbr) => setCompareSet((prev) => {
    const next = new Set(prev);
    if (next.has(abbr)) next.delete(abbr);
    else if (next.size < 3) next.add(abbr);
    return next;
  });

  return (
    <div className="page">
      <Header />

      {/* HERO — the product is the first viewport */}
      <section className="hero">
        <div className="hero-intro">
          <div className="hero-copy">
            <span className="hero-eyebrow">An interactive data product for international founders</span>
            <h1 className="hero-h1">Find the best US state to <em>form</em> in, and the best market to <em>launch</em> from.</h1>
            <p className="hero-sub">An interactive map comparing US formation states, launch markets, costs, compliance, and founder fit — built for non-US founders starting a US business.</p>
          </div>
          <div className="hero-actions">
            <button className="btn btn-solid btn-lg">Explore the Map</button>
            <button className="btn btn-outline btn-lg">Download the 2026 Report</button>
          </div>
        </div>

        <div className="app-card">
          <FilterPanel
            ft={ft} setFt={setFt} priority={priority} setPriority={setPriority}
            entity={entity} setEntity={setEntity} view={view} setView={setView}
            search={search} setSearch={setSearch}
            onCompare={() => setCompareOpen(true)} />

          <div className="map-col">
            <div className="map-toolbar">
              <div className="map-toolbar-title">
                {view === "form" ? "Where to Form" : "Where to Launch"}
                <span className="map-toolbar-sub">{view === "form" ? "States colored by Non-US Founder Fit" : "Top launch markets by score"}</span>
              </div>
              <span className="sample-pill">Sample data · 2026 concept</span>
            </div>
            <TileMap
              view={view} highlight={highlight} recommendedCities={recCities}
              selectedAbbr={drawer.payload?.kind === "state" ? drawer.payload.data.abbr : null}
              searchAbbr={searchAbbr}
              onSelectState={openState} onSelectCity={openCity} />
          </div>

          <RankingPanel
            ft={ft} view={view} onSelectState={openState} onSelectCity={openCity}
            onCompare={toggleCompare} compareSet={compareSet} />
        </div>

        <CompareTray compareSet={compareSet} onRemove={toggleCompare}
          onOpen={() => setCompareOpen(true)} onClear={() => setCompareSet(new Set())} />
      </section>

      {/* MODULES */}
      <Leaderboard onPickState={openState} onPickCity={openCity} />
      <DelawareWyoming onCompare={() => setCompareOpen(true)} />
      <Pairings onPickState={openState} />
      <FounderCards onPickType={(id) => { setFt(id); window.scrollTo({ top: 0, behavior: "smooth" }); }} />
      <ReportModule />
      <Methodology />
      <ShareCards />
      <PageHints />
      <Footer />

      <Drawer open={drawer.open} payload={drawer.payload} onClose={closeDrawer}
        onCompare={toggleCompare} compareSet={compareSet} onPickCity={openCity} />
      <CompareModal open={compareOpen} compareSet={compareSet} onClose={() => setCompareOpen(false)} />
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
