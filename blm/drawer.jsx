/* Slide-in profile drawer for a state or a launch market */
function Drawer({ open, payload, onClose, onCompare, compareSet, onPickCity }) {
  if (!payload) return (
    <div className={"drawer-scrim" + (open ? " open" : "")} onClick={onClose}>
      <aside className="drawer" onClick={(e) => e.stopPropagation()} />
    </div>
  );

  const isCity = payload.kind === "city";
  return (
    <div className={"drawer-scrim" + (open ? " open" : "")} onClick={onClose}>
      <aside className={"drawer" + (open ? " open" : "")} onClick={(e) => e.stopPropagation()}>
        <button className="drawer-close" onClick={onClose} aria-label="Close">×</button>
        {isCity ? <CityProfile c={payload.data} /> : <StateProfile s={payload.data} onCompare={onCompare} compareSet={compareSet} onPickCity={onPickCity} />}
      </aside>
    </div>
  );
}

function ScoreRing({ value, color }) {
  const r = 30, c = 2 * Math.PI * r, off = c * (1 - value / 100);
  return (
    <div className="ring">
      <svg viewBox="0 0 72 72">
        <circle cx="36" cy="36" r={r} fill="none" stroke="#EAEFEA" strokeWidth="7" />
        <circle cx="36" cy="36" r={r} fill="none" stroke={color} strokeWidth="7"
          strokeDasharray={c} strokeDashoffset={off} strokeLinecap="round"
          transform="rotate(-90 36 36)" />
      </svg>
      <div className="ring-val">{value}<small>/100</small></div>
    </div>
  );
}

function Bar({ label, value }) {
  return (
    <div className="bar">
      <div className="bar-top"><span>{label}</span><b>{value}</b></div>
      <div className="bar-track"><span style={{ width: value + "%" }} /></div>
    </div>
  );
}

function StateProfile({ s, onCompare, compareSet, onPickCity }) {
  const p = BLM.profiles[s.abbr];
  const color = BLM.fitColor(s.fit);
  // suggested launch markets to pair with this formation state
  const pairs = BLM.cities.filter(c => ["TX","FL","NC","CO","TN","GA"].includes(c.abbr)).slice(0, 3);
  return (
    <div className="profile">
      <div className="profile-kicker">Formation state profile</div>
      <div className="profile-head">
        <div>
          <h2 className="profile-name">{s.name}</h2>
          <p className="profile-tag">{p ? p.tagline : "US formation state"}</p>
        </div>
        <ScoreRing value={s.fit} color={color} />
      </div>
      <div className="profile-scorelabel">Non-US Founder Fit</div>

      {p && (
        <>
          <div className="chips-soft">
            {p.bestFor.map((b) => <span key={b} className="soft-chip">{b}</span>)}
          </div>

          <div className="metric-grid">
            <Metric label="Formation speed" value={p.speed} />
            <Metric label="Annual maintenance" value={p.maintenance} />
            <Metric label="Privacy" value={p.privacy} />
            <Metric label="Tax" value={p.tax} />
            <Metric label="Filing cost" value={p.cost} />
            <Metric label="Investor fit" value={p.investor} />
          </div>

          <div className="profile-section">
            <h3 className="profile-h3">Entity fit</h3>
            <Bar label="LLC" value={p.llc} />
            <Bar label="C-Corp" value={p.ccorp} />
          </div>

          <div className="profile-section">
            <h3 className="profile-h3">Why founders pick {s.abbr}</h3>
            <ul className="reason-list">
              {p.reasons.map((r) => <li key={r}>{r}</li>)}
            </ul>
          </div>

          <div className="profile-section pair-block">
            <h3 className="profile-h3">Form here · build anywhere</h3>
            <p className="pair-note">Pair {s.name} formation with a strong launch market:</p>
            <div className="pair-cities">
              {pairs.map((c) => (
                <button key={c.name} className="pair-city" onClick={() => onPickCity(c.name)}>
                  <span>{c.name}</span><b>{c.score}</b>
                </button>
              ))}
            </div>
          </div>
        </>
      )}

      <div className="profile-cta">
        <a className="btn btn-solid wide" href={"state.html?s=" + s.abbr}>Open full state profile →</a>
        <a className="btn btn-outline wide" href={"compare.html?s=" + s.abbr + ",DE,WY"}>Compare {s.abbr} vs DE &amp; WY</a>
        <button className="btn btn-ghost wide" onClick={() => onCompare(s.abbr)}>
          {compareSet.has(s.abbr) ? "✓ Added to compare" : "Add to compare tray"}
        </button>
      </div>
    </div>
  );
}

function CityProfile({ c }) {
  const s = BLM.stateByAbbr(c.abbr);
  return (
    <div className="profile">
      <div className="profile-kicker profile-kicker--amber">Launch market profile</div>
      <div className="profile-head">
        <div>
          <h2 className="profile-name">{c.name}</h2>
          <p className="profile-tag">{c.bestFor}</p>
        </div>
        <ScoreRing value={c.score} color="#FF6A3D" />
      </div>
      <div className="profile-scorelabel">Launch Market Score</div>

      <div className="metric-grid">
        <Metric label="Business momentum" value={c.momentum} />
        <Metric label="Founder ecosystem" value={c.ecosystem} />
        <Metric label="Home state" value={s ? s.name : c.abbr} />
        <Metric label="Pairs well with" value="WY / DE formation" />
      </div>

      <div className="profile-section">
        <h3 className="profile-h3">Why launch from {c.name.split(",")[0]}</h3>
        <ul className="reason-list">
          <li>Active founder community and events</li>
          <li>Access to US talent and customers</li>
          <li>No state income tax on personal earnings</li>
        </ul>
      </div>

      <div className="profile-cta">
        <button className="btn btn-solid wide btn-amber">View full market profile</button>
        <button className="btn btn-ghost wide">See formation states to pair</button>
      </div>
    </div>
  );
}

function Metric({ label, value }) {
  return (
    <div className="metric">
      <span className="metric-label">{label}</span>
      <span className="metric-value">{value}</span>
    </div>
  );
}

Object.assign(window, { Drawer, ScoreRing, Bar, Metric, StateProfile, CityProfile });
