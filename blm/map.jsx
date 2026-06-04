/* TileMap — recognizable US tile-grid map. Formation view colors states by fit;
   Launch view mutes states and overlays amber city dots. */
const { useState: useStateM, useRef: useRefM } = React;

const COLS = 11, ROWS = 8;

function TileMap({ view, highlight, recommendedCities, selectedAbbr, searchAbbr,
                  onSelectState, onSelectCity }) {
  const [hover, setHover] = useStateM(null);       // {kind:'state'|'city', data}
  const isLaunch = view === "launch";
  const recCities = new Set(recommendedCities || []);

  // tile center as percentage of the grid box
  const cx = (col, ox = 0) => ((col + 0.5 + ox) / COLS) * 100;
  const cy = (row, oy = 0) => ((row + 0.5 + oy) / ROWS) * 100;

  return (
    <div className="map-wrap">
      <div className="map-grid" style={{ aspectRatio: `${COLS} / ${ROWS}` }}>
        {/* state tiles */}
        {BLM.states.map((s) => {
          const fill = isLaunch ? "#F0EAD9" : BLM.fitColor(s.fit);
          const ink = isLaunch ? "#A39A82" : BLM.fitInk(s.fit);
          const isRec = highlight && highlight.has(s.abbr);
          const isSel = selectedAbbr === s.abbr;
          const isSearch = searchAbbr === s.abbr;
          return (
            <button
              key={s.abbr}
              className={"tile" + (isRec ? " tile--rec" : "") + (isSel ? " tile--sel" : "") + (isSearch ? " tile--search" : "")}
              style={{
                gridColumn: s.col + 1, gridRow: s.row + 1,
                background: fill, color: ink,
              }}
              onMouseEnter={() => setHover({ kind: "state", data: s })}
              onMouseLeave={() => setHover(null)}
              onClick={() => onSelectState && onSelectState(s.abbr)}
            >
              <span className="tile-abbr">{s.abbr}</span>
              {!isLaunch && <span className="tile-score">{s.fit}</span>}
              {isRec && !isLaunch && <span className="tile-dot" />}
            </button>
          );
        })}

        {/* launch market dots */}
        {isLaunch && (
          <div className="dot-layer">
            {BLM.cities.map((c) => {
              const s = BLM.stateByAbbr(c.abbr);
              const size = 16 + (c.score - 76) * 1.5; // ~16–34px
              const rec = recCities.has(c.name);
              return (
                <button
                  key={c.name}
                  className={"city-dot" + (rec ? " city-dot--rec" : "")}
                  style={{
                    left: cx(s.col, c.ox) + "%", top: cy(s.row, c.oy) + "%",
                    width: size, height: size,
                  }}
                  onMouseEnter={() => setHover({ kind: "city", data: c })}
                  onMouseLeave={() => setHover(null)}
                  onClick={() => onSelectCity && onSelectCity(c.name)}
                >
                  <span className="city-dot-score">{c.score}</span>
                </button>
              );
            })}
          </div>
        )}

        {/* hover card */}
        {hover && (
          <HoverCard hover={hover} cx={cx} cy={cy} />
        )}
      </div>

      <MapLegend isLaunch={isLaunch} />
    </div>
  );
}

function HoverCard({ hover, cx, cy }) {
  let col, row, ox = 0, oy = 0;
  if (hover.kind === "state") { col = hover.data.col; row = hover.data.row; }
  else { const s = BLM.stateByAbbr(hover.data.abbr); col = s.col; row = s.row; ox = hover.data.ox; oy = hover.data.oy; }
  const left = cx(col, ox), top = cy(row, oy);
  const flipRight = left > 62, flipDown = top < 26;
  const style = {
    left: left + "%", top: top + "%",
    transform: `translate(${flipRight ? "-100%" : "0"}, ${flipDown ? "14px" : "calc(-100% - 14px)"})`
      + ` translateX(${flipRight ? "-10px" : "10px"})`,
  };

  if (hover.kind === "state") {
    const s = hover.data, p = BLM.profiles[s.abbr];
    return (
      <div className="hovercard" style={style}>
        <div className="hc-top">
          <div>
            <div className="hc-name">{s.name}</div>
            <div className="hc-sub">{p ? p.tagline : "Formation state"}</div>
          </div>
          <div className="hc-score" style={{ background: BLM.fitColor(s.fit), color: BLM.fitInk(s.fit) }}>
            {s.fit}<small>/100</small>
          </div>
        </div>
        {p ? (
          <>
            <div className="hc-rows">
              <div><span>Best for</span><b>{p.bestFor[0]}</b></div>
              <div><span>Formation</span><b>{p.speed.split("—")[0].trim()}</b></div>
              <div><span>Maintenance</span><b>{p.maintenance.split("—")[0].trim()}</b></div>
            </div>
            <div className="hc-foot">Click for full state profile →</div>
          </>
        ) : (
          <div className="hc-foot">Click to open state profile →</div>
        )}
      </div>
    );
  }
  const c = hover.data;
  return (
    <div className="hovercard hovercard--city" style={style}>
      <div className="hc-top">
        <div>
          <div className="hc-name">{c.name}</div>
          <div className="hc-sub">Launch market</div>
        </div>
        <div className="hc-score hc-score--amber">{c.score}<small>/100</small></div>
      </div>
      <div className="hc-rows">
        <div><span>Best for</span><b>{c.bestFor}</b></div>
        <div><span>Momentum</span><b>{c.momentum}</b></div>
        <div><span>Founder ecosystem</span><b>{c.ecosystem}</b></div>
      </div>
      <div className="hc-foot">Click for full market profile →</div>
    </div>
  );
}

function MapLegend({ isLaunch }) {
  if (isLaunch) {
    return (
      <div className="legend">
        <span className="legend-label">Launch Market Score</span>
        <div className="legend-dots">
          <span className="ldot" style={{ width: 12, height: 12 }} /> 76
          <span className="ldot" style={{ width: 20, height: 20 }} /> 82
          <span className="ldot" style={{ width: 28, height: 28 }} /> 88
        </div>
      </div>
    );
  }
  const stops = [
    ["<64", "#FBF2D2"], ["64", "#FDE998"], ["70", "#F7D970"],
    ["76", "#EFC23C"], ["82", "#D6A41C"], ["88+", "#B0820A"],
  ];
  return (
    <div className="legend">
      <span className="legend-label">Non-US Founder Fit Score</span>
      <div className="legend-scale">
        {stops.map(([lab, col]) => (
          <div className="legend-stop" key={lab}>
            <span className="legend-chip" style={{ background: col }} />
            <span className="legend-num">{lab}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

Object.assign(window, { TileMap });
