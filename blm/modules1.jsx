/* Section modules — part 1: DE vs WY, pairings, founder cards */

function SectionHead({ kicker, title, sub, align }) {
  return (
    <div className={"sec-head" + (align === "center" ? " sec-head--center" : "")}>
      {kicker && <span className="sec-kicker">{kicker}</span>}
      <h2 className="sec-title">{title}</h2>
      {sub && <p className="sec-sub">{sub}</p>}
    </div>
  );
}

function DelawareWyoming({ onCompare }) {
  const rows = [
    { label: "Best for LLCs", de: "Good", wy: "Excellent", win: "wy" },
    { label: "Best for C-Corps", de: "Excellent", wy: "Good", win: "de" },
    { label: "Annual maintenance", de: "Franchise tax", wy: "~$60 / year", win: "wy" },
    { label: "Privacy", de: "Medium", wy: "High", win: "wy" },
    { label: "Investor expectations", de: "VC standard", wy: "Less common", win: "de" },
    { label: "Non-US founder fit", de: "89 / 100", wy: "92 / 100", win: "wy" },
  ];
  return (
    <section className="sec sec--devwy">
      <SectionHead
        kicker="Head to head"
        title="Delaware vs. Wyoming is not one-size-fits-all."
        sub="See which state fits your entity type, budget, privacy needs, and growth path." />
      <div className="dvw-card">
        <div className="dvw-colhead">
          <div className="dvw-rowlabel" />
          <div className="dvw-team dvw-team--de">
            <span className="dvw-abbr">DE</span>
            <div><b>Delaware</b><span>Venture-backed C-Corps</span></div>
          </div>
          <div className="dvw-team dvw-team--wy">
            <span className="dvw-abbr">WY</span>
            <div><b>Wyoming</b><span>Low-maintenance LLCs</span></div>
          </div>
        </div>
        {rows.map((r) => (
          <div className="dvw-row" key={r.label}>
            <div className="dvw-rowlabel">{r.label}</div>
            <div className={"dvw-cell" + (r.win === "de" ? " dvw-cell--win" : "")}>
              {r.win === "de" && <span className="dvw-check">✓</span>}{r.de}
            </div>
            <div className={"dvw-cell" + (r.win === "wy" ? " dvw-cell--win" : "")}>
              {r.win === "wy" && <span className="dvw-check">✓</span>}{r.wy}
            </div>
          </div>
        ))}
        <div className="dvw-foot">
          <p>Both filed and maintained by doola — switch or restructure as you grow.</p>
          <a className="btn btn-solid" href="compare.html?s=DE,WY">Compare Delaware and Wyoming</a>
        </div>
      </div>
    </section>
  );
}

function Pairings({ onPickState }) {
  const pairs = [
    { form: "WY", formName: "Wyoming", launch: "Miami, FL", type: "Ecommerce",
      copy: "Form a low-upkeep LLC, then launch an ecommerce business from a logistics-friendly market." },
    { form: "DE", formName: "Delaware", launch: "Austin, TX", type: "Venture SaaS",
      copy: "Form an investor-ready C-Corp, then build a venture-backed SaaS company from a startup hub." },
    { form: "NV", formName: "Nevada", launch: "Remote", type: "Remote-first",
      copy: "Form in a privacy-first, low-maintenance state and sell globally as a remote-first founder." },
  ];
  return (
    <section className="sec sec--pairings">
      <SectionHead kicker="The big idea" title="Form there. Build anywhere."
        sub="Where you form your US entity and where you actually operate don't have to be the same place." />
      <div className="pair-grid">
        {pairs.map((p) => (
          <article className="pcard" key={p.formName}>
            <span className="pcard-type">{p.type}</span>
            <div className="pcard-route">
              <button className="route-node route-node--form" onClick={() => onPickState(p.form)}>
                <span className="route-tag">Form in</span>
                <b>{p.formName}</b>
              </button>
              <div className="route-line"><span className="route-arrow">→</span></div>
              <div className="route-node route-node--launch">
                <span className="route-tag">Launch from</span>
                <b>{p.launch}</b>
              </div>
            </div>
            <p className="pcard-copy">{p.copy}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function FounderCards({ onPickType }) {
  const cards = BLM.founderTypes.filter((t) => t.id !== "nonus");
  const icon = { ecom: "▦", saas: "◈", agency: "◳", creator: "✦" };
  return (
    <section className="sec sec--founders">
      <SectionHead kicker="Pick your path" title="Built around your founder profile"
        sub="Recommendations shift with who you are and what you're building." />
      <div className="founder-grid">
        {cards.map((t) => (
          <article className="fcard" key={t.id}>
            <div className="fcard-top">
              <span className="fcard-ic">{icon[t.id]}</span>
              <h3>{t.label}</h3>
            </div>
            <p className="fcard-blurb">{t.blurb}</p>
            <div className="fcard-block">
              <span className="fcard-label">Recommended formation</span>
              <div className="fcard-states">
                {t.formation.map((a) => {
                  const s = BLM.stateByAbbr(a);
                  return <span key={a} className="mini-badge" style={{ background: BLM.fitColor(s.fit), color: BLM.fitInk(s.fit) }}>{a}</span>;
                })}
              </div>
            </div>
            <div className="fcard-block">
              <span className="fcard-label">Recommended launch</span>
              <div className="fcard-launch">{t.launch.join(" · ")}</div>
            </div>
            <div className="fcard-block">
              <span className="fcard-label">Main decision factors</span>
              <div className="fcard-factors">
                {t.factors.map((f) => <span key={f} className="factor">{f}</span>)}
              </div>
            </div>
            <button className="link-btn fcard-link" onClick={() => onPickType(t.id)}>
              See {t.short} rankings on the map →
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}

Object.assign(window, { SectionHead, DelawareWyoming, Pairings, FounderCards });
