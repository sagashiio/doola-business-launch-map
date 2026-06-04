/* doola Business Launch Map — sample data (design mockup) */
window.BLM = (function () {
  // ---- US tile-grid layout (row, col) — recognizable, data-journalism style ----
  // Every state gets a Non-US Founder Fit score (sample) so the map colors.
  const S = (abbr, name, row, col, fit) => ({ abbr, name, row, col, fit });
  const states = [
    S("AK","Alaska",0,0,64),                                                              S("ME","Maine",0,10,58),
                                                                       S("VT","Vermont",1,9,55), S("NH","New Hampshire",1,10,72),
    S("WA","Washington",2,0,68),S("ID","Idaho",2,1,63),S("MT","Montana",2,2,70),S("ND","N. Dakota",2,3,66),S("MN","Minnesota",2,4,58),S("WI","Wisconsin",2,5,60),S("MI","Michigan",2,7,59),S("NY","New York",2,9,60),S("MA","Massachusetts",2,10,60),
    S("OR","Oregon",3,0,59),S("NV","Nevada",3,1,80),S("WY","Wyoming",3,2,92),S("SD","S. Dakota",3,3,74),S("IA","Iowa",3,4,60),S("IL","Illinois",3,5,54),S("IN","Indiana",3,6,62),S("OH","Ohio",3,7,62),S("PA","Pennsylvania",3,8,58),S("NJ","New Jersey",3,9,55),S("CT","Connecticut",3,10,56),
    S("CA","California",4,0,58),S("UT","Utah",4,1,64),S("CO","Colorado",4,2,67),S("NE","Nebraska",4,3,60),S("MO","Missouri",4,4,61),S("KY","Kentucky",4,5,60),S("WV","W. Virginia",4,6,57),S("VA","Virginia",4,7,63),S("MD","Maryland",4,8,56),S("DE","Delaware",4,9,89),S("RI","Rhode Island",4,10,54),
    S("AZ","Arizona",5,1,66),S("NM","New Mexico",5,2,76),S("KS","Kansas",5,3,61),S("AR","Arkansas",5,4,59),S("TN","Tennessee",5,5,75),S("NC","N. Carolina",5,6,64),S("SC","S. Carolina",5,7,62),S("DC","Washington DC",5,8,57),
    S("OK","Oklahoma",6,3,61),S("LA","Louisiana",6,4,58),S("MS","Mississippi",6,5,59),S("AL","Alabama",6,6,59),S("GA","Georgia",6,7,65),
    S("HI","Hawaii",7,0,56),S("TX","Texas",7,3,78),S("FL","Florida",7,8,83),
  ];

  // ---- Rich profiles for headline states ----
  const profiles = {
    WY: {
      tagline: "Low-maintenance LLCs · privacy-first",
      bestFor: ["Low-maintenance LLCs", "Privacy-focused founders", "Solo & remote founders"],
      speed: "Fast — 1–2 days",
      maintenance: "Low — ~$60/yr report",
      privacy: "High",
      tax: "No state income tax",
      llc: 95, ccorp: 72, cost: "$100 filing",
      reasons: ["No state income or franchise tax", "Strongest privacy protections in the US", "Lowest annual upkeep of any state"],
      investor: "Less common for VC rounds",
    },
    DE: {
      tagline: "The investor standard for C-Corps",
      bestFor: ["Venture-backed C-Corps", "SaaS raising capital", "Multi-founder teams"],
      speed: "Fast — same-day available",
      maintenance: "Medium — franchise tax applies",
      privacy: "Medium",
      tax: "No tax on out-of-state income",
      llc: 78, ccorp: 96, cost: "$110 filing",
      reasons: ["Default expectation for US fundraising", "Court of Chancery & predictable case law", "Familiar to every US investor & bank"],
      investor: "Expected by most VCs",
    },
    FL: {
      tagline: "Ecommerce & operating businesses",
      bestFor: ["Ecommerce sellers", "Operating businesses", "US-facing brands"],
      speed: "Fast — 1–3 days",
      maintenance: "Low–Medium",
      privacy: "Medium",
      tax: "No state income tax",
      llc: 86, ccorp: 74, cost: "$125 filing",
      reasons: ["No state income tax", "Large domestic consumer market", "Logistics & fulfillment friendly"],
      investor: "Workable, not VC-default",
    },
    NV: {
      tagline: "Privacy & asset protection",
      bestFor: ["Privacy-focused founders", "Asset protection", "Holding companies"],
      speed: "Fast — 1–2 days",
      maintenance: "Medium — higher fees",
      privacy: "High",
      tax: "No state income tax",
      llc: 84, ccorp: 70, cost: "$425 filing+",
      reasons: ["No state income tax", "Strong privacy & asset protection", "No info-sharing agreement with the IRS"],
      investor: "Uncommon for VC rounds",
    },
    TX: {
      tagline: "Scaling, hiring & operations",
      bestFor: ["Scaling operations", "Hiring teams", "US market presence"],
      speed: "Moderate — 3–5 days",
      maintenance: "Medium — franchise tax",
      privacy: "Medium",
      tax: "No state income tax",
      llc: 80, ccorp: 76, cost: "$300 filing",
      reasons: ["No state income tax", "Huge talent & customer market", "Pro-business operating climate"],
      investor: "Growing hub, workable",
    },
  };

  // ---- Launch markets (cities) ----
  // ox/oy = small offset (in tile units) from the state's tile center for dot placement.
  const C = (name, abbr, score, bestFor, momentum, ecosystem, ox=0, oy=0) =>
    ({ name, abbr, score, bestFor, momentum, ecosystem, ox, oy });
  const cities = [
    C("Austin, TX", "TX", 88, "SaaS · agencies · remote-first", "High", "Strong", 0.15, -0.1),
    C("Miami, FL", "FL", 86, "Ecommerce · creators · LATAM bridge", "High", "Strong", 0.1, 0.25),
    C("Nashville, TN", "TN", 83, "Creators · services · healthcare", "High", "Growing", 0, 0.1),
    C("Raleigh, NC", "NC", 84, "SaaS · deep tech · research", "High", "Strong", 0.2, 0),
    C("Denver, CO", "CO", 82, "SaaS · agencies · outdoor brands", "Medium", "Strong", 0, 0),
    C("Atlanta, GA", "GA", 81, "Fintech · logistics · media", "High", "Growing", 0, 0),
    C("Salt Lake City, UT", "UT", 80, "SaaS · ecommerce ops", "Medium", "Growing", 0, 0),
    C("Tampa, FL", "FL", 79, "Ecommerce · services", "Medium", "Growing", -0.2, 0.05),
    C("Phoenix, AZ", "AZ", 78, "Operations · logistics", "Medium", "Growing", 0, 0),
    C("Charlotte, NC", "NC", 80, "Fintech · agencies", "Medium", "Growing", -0.15, 0.15),
  ];

  // ---- Founder type profiles ----
  const founderTypes = [
    { id: "nonus", label: "Non-US Founder", short: "All non-US",
      blurb: "The baseline view for any founder outside the US.",
      formation: ["WY","DE","FL","NV","TX"], launch: ["Austin, TX","Miami, FL","Raleigh, NC"],
      factors: ["Privacy", "Low upkeep", "US banking access"] },
    { id: "ecom", label: "Ecommerce", short: "Ecommerce",
      blurb: "Selling physical or digital products into the US.",
      formation: ["FL","TX","NV","WY"], launch: ["Miami, FL","Tampa, FL","Austin, TX"],
      factors: ["Sales tax", "Logistics", "Payment processing"] },
    { id: "saas", label: "SaaS", short: "SaaS",
      blurb: "Software businesses, often planning to raise capital.",
      formation: ["DE","TX","WY"], launch: ["Austin, TX","Raleigh, NC","Denver, CO"],
      factors: ["Investor fit", "Talent", "IP protection"] },
    { id: "agency", label: "Agency / Consulting", short: "Agency",
      blurb: "Service businesses billing US clients.",
      formation: ["WY","FL","TX","CO"], launch: ["Austin, TX","Denver, CO","Atlanta, GA"],
      factors: ["Low upkeep", "Invoicing", "Simplicity"] },
    { id: "creator", label: "Creator / Freelancer", short: "Creator",
      blurb: "Independent creators and online business owners.",
      formation: ["WY","NV","FL","TN"], launch: ["Nashville, TN","Austin, TX","Miami, FL"],
      factors: ["Privacy", "Lowest cost", "Fast setup"] },
  ];

  const priorities = [
    { id: "cost", label: "Lowest cost" },
    { id: "fast", label: "Fastest setup" },
    { id: "privacy", label: "Privacy" },
    { id: "compliance", label: "Compliance simplicity" },
    { id: "market", label: "Best launch market" },
    { id: "grants", label: "Grants & incentives" },
  ];

  const entityPaths = [
    { id: "llc", label: "LLC" },
    { id: "ccorp", label: "C-Corp" },
    { id: "unsure", label: "Not sure" },
  ];

  // ---- Color scale for Non-US Founder Fit (doola-gold sequential) ----
  function fitColor(v) {
    if (v >= 88) return "#B0820A";
    if (v >= 82) return "#D6A41C";
    if (v >= 76) return "#EFC23C";
    if (v >= 70) return "#F7D970";
    if (v >= 64) return "#FDE998";
    return "#FBF2D2";
  }
  function fitInk(v) { return v >= 82 ? "#2E2300" : "#5E4B05"; }

  function stateByAbbr(a) { return states.find(s => s.abbr === a); }
  function cityByName(n) { return cities.find(c => c.name === n); }

  return { states, profiles, cities, founderTypes, priorities, entityPaths,
           fitColor, fitInk, stateByAbbr, cityByName };
})();
