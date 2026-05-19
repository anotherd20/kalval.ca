/* global React, Eyebrow, Pill, Arrow, useLang */

function IndustriesPage({ go }) {
  const { t: tr } = useLang();
  const i = tr.industries;

  return (
    <div className="page-enter" data-screen-label="04 Industries">
      <section className="hero" style={{ paddingBottom: 40, background: "#ffffff" }}>
        <div className="shell">
          <Eyebrow>{i.eyebrow}</Eyebrow>
          <h1 className="display" style={{ marginTop: 24 }}>
            {i.h1A}<br/>
            <span className="italic accent">{i.h1B}</span>
          </h1>
          <p className="lede" style={{ marginTop: 32 }}>{i.lede}</p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 40 }}>
        <div className="shell">
          <div className="industry-grid">
            {i.sectors.map(ind => (
              <div key={ind.n} className="industry-card">
                <div className="industry-num">{ind.n} / 06</div>
                <h3 className="industry-title">{ind.t}</h3>
                <p style={{ margin: 0, fontSize: 14, lineHeight: 1.5, color: "inherit", opacity: 0.85 }}>{ind.m}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ background: "var(--bg-deep)" }}>
        <div className="shell-narrow" style={{ textAlign: "center" }}>
          <Eyebrow>{i.ctxEyebrow}</Eyebrow>
          <h2 className="display" style={{ marginTop: 14 }}>
            {i.ctxTitleA}<br/><span className="italic accent">{i.ctxTitleB}</span>
          </h2>
          <p className="lede" style={{ marginTop: 24, marginLeft: "auto", marginRight: "auto" }}>{i.ctxLede}</p>
          <button className="btn" style={{ marginTop: 28 }} onClick={() => go("contact")}>
            {i.ctxCta} <Arrow/>
          </button>
        </div>
      </section>
    </div>
  );
}

Object.assign(window, { IndustriesPage });
