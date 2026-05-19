/* global React, Eyebrow, Pill, Arrow */
const { useState: useStateIns } = React;

function InsightsPage({ go }) {
  const [filter, setFilter] = useStateIns("all");

  const posts = [
    {
      tag: "Transfer Pricing",
      cat: "tp",
      title: "An introduction to transfer pricing documentation",
      marker: "TP",
    },
    {
      tag: "International Tax",
      cat: "intl",
      title: "Permanent establishment: when does presence become tax presence?",
      marker: "PE",
    },
    {
      tag: "Transfer Pricing",
      cat: "tp",
      title: "Benchmarking comparables: a brief on choosing the right set",
      marker: "BM",
    },
    {
      tag: "International Tax",
      cat: "intl",
      title: "Tax treaties: a short guide to how they affect cross-border flows",
      marker: "DT",
    },
    {
      tag: "Indirect Tax",
      cat: "ind",
      title: "Customs valuation and transfer pricing: where they meet",
      marker: "CV",
    },
    {
      tag: "International Tax",
      cat: "intl",
      title: "On the global minimum tax — what to keep in mind",
      marker: "P²",
    },
  ];

  const filtered = filter === "all" ? posts : posts.filter(p => p.cat === filter);

  return (
    <div className="page-enter" data-screen-label="05 Insights">
      <section className="hero" style={{ paddingBottom: 40 }}>
        <div className="shell">
          <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: 60, alignItems: "end" }}>
            <div>
              <Eyebrow>Insights</Eyebrow>
              <h1 className="display" style={{ marginTop: 24 }}>
                Notes & briefings<br/>
                <span className="italic accent">in plain language.</span>
              </h1>
            </div>
            <p className="lede">
              Occasional pieces on the areas of tax we work in. Written when there
              is something to say.
            </p>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 40 }}>
        <div className="shell">
          {/* Filter chips */}
          <div style={{ display: "flex", gap: 8, marginBottom: 48, flexWrap: "wrap" }}>
            {[
              ["all", "All"],
              ["tp", "Transfer pricing"],
              ["intl", "International tax"],
              ["ind", "Indirect tax"],
            ].map(([k, v]) => (
              <button
                key={k}
                className={`chip ${filter === k ? "selected" : ""}`}
                onClick={() => setFilter(k)}
              >
                {v}
              </button>
            ))}
          </div>

          <div className="insight-grid">
            {filtered.map((p, i) => (
              <div key={i} className="insight">
                <div className="insight-img">
                  <div className="stripe"></div>
                  <div className="badge">{p.tag}</div>
                  <div className="marker">{p.marker}</div>
                </div>
                <h3 className="insight-title">{p.title}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

Object.assign(window, { InsightsPage });
