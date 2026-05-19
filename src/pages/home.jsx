/* global React, Brand, Eyebrow, Pill, Arrow, SectionHead, Marquee, AfricaMap, useLang */
const { useState: useStateHome, useEffect: useEffectHome } = React;

function HomePage({ go }) {
  const { t: tr } = useLang();
  const [active, setActive] = useStateHome("ke");

  const h = tr.home;

  return (
    <div className="page-enter" data-screen-label="01 Home">
      {/* HERO */}
      <section className="hero" style={{ background: "#ffffff" }}>
        <div className="shell">
          <div className="hero-grid">
            <div>
              <Eyebrow>{h.eyebrow}</Eyebrow>
              <h1 className="display" style={{ marginTop: 24 }}>
                {h.h1A}<br/>
                {h.h1B}<br/>
                <span className="pop italic">{h.h1C}</span>
              </h1>
            </div>
            <div className="hero-meta">
              <p className="lede">{h.lede}</p>
              <p className="lede" style={{ marginTop: -8, fontSize: 16, color: "var(--ink-soft)" }}>{h.ledeTeam}</p>
              <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                <button className="btn" onClick={() => go("contact")}>
                  {h.ctaStart} <Arrow/>
                </button>
                <a
                  className="btn btn-ghost"
                  href="mailto:contact@kalval.ca?subject=Enquiry%20from%20KalVal.ca"
                  style={{ textDecoration: "none" }}
                >
                  {h.ctaEmail}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CAPABILITIES + AFRICA MAP */}
      <section className="section" style={{ background: "#f7f0e0" }}>
        <div className="shell">
          <SectionHead
            eyebrow={h.practiceEyebrow}
            title={<>{h.practiceTitleA}<br/><span className="italic accent">{h.practiceTitleB}</span></>}
            desc={h.practiceLede}
          />

          <div style={{
            display: "grid",
            gridTemplateColumns: "1.1fr 1fr",
            gap: 60,
            alignItems: "start"
          }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
              <div className="card" style={{ padding: 32 }}>
                <Pill hasDot>Transfer Pricing</Pill>
                <h3 className="display" style={{ margin: "16px 0 12px" }}>
                  {h.tpCardTitle}
                </h3>
                <p className="muted" style={{ margin: 0 }}>{h.tpCardDesc}</p>
                <div style={{ display: "flex", gap: 8, marginTop: 22, flexWrap: "wrap" }}>
                  <Pill>Master File</Pill>
                  <Pill>Local File</Pill>
                  <Pill>Benchmarking</Pill>
                </div>
              </div>
              <div className="card" style={{ padding: 32 }}>
                <Pill hasDot>International Tax</Pill>
                <h3 className="display" style={{ margin: "16px 0 12px" }}>
                  {h.itCardTitle}
                </h3>
                <p className="muted" style={{ margin: 0 }}>{h.itCardDesc}</p>
                <div style={{ display: "flex", gap: 8, marginTop: 22, flexWrap: "wrap" }}>
                  <Pill>Structuring</Pill>
                  <Pill>Treaty</Pill>
                  <Pill>PE risk</Pill>
                </div>
              </div>
            </div>

            <div>
              <Eyebrow>{h.mapEyebrow}</Eyebrow>
              <h3 className="display" style={{ marginTop: 14, marginBottom: 22 }}>
                {h.mapTitleA}<br/><span className="italic accent">{h.mapTitleB}</span>
              </h3>
              <AfricaMap active={active} onPick={setActive}/>
              <p className="muted" style={{ fontSize: 13, marginTop: 14 }}>{h.mapNote}</p>
            </div>
          </div>
        </div>
      </section>

      {/* PRODUCTS TEASER */}
      <section className="section" style={{ background: "#ffffff", borderTop: "1px solid var(--rule)" }}>
        <div className="shell">
          <SectionHead
            eyebrow={h.productsEyebrow}
            title={<>{h.productsTitleA}<br/><span className="italic accent">{h.productsTitleB}</span></>}
            desc={h.productsLede}
          />

          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 24,
          }}>
            <div className="card hover" style={{ padding: 32, cursor: "pointer" }} onClick={() => go("services")}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <Pill hasDot solid>01</Pill>
                <span className="eyebrow">LocalFile Studio</span>
              </div>
              <h3 className="display" style={{ margin: "20px 0 14px", fontSize: 32 }}>
                {h.p1Title}<br/><span className="italic">{h.p1TitleItal}</span>
              </h3>
              <p className="muted" style={{ fontSize: 15 }}>{h.p1Desc}</p>
              <div style={{ marginTop: 24, display: "flex", alignItems: "center", gap: 12 }}>
                <span className="btn-link">{h.p1Cta} <Arrow/></span>
              </div>
            </div>
            <div className="card hover" style={{ padding: 32, cursor: "pointer" }} onClick={() => go("services")}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <Pill hasDot solid>02</Pill>
                <span className="eyebrow">AI Tax Advisor</span>
              </div>
              <h3 className="display" style={{ margin: "20px 0 14px", fontSize: 32 }}>
                {h.p2Title}<br/><span className="italic">{h.p2TitleItal}</span>
              </h3>
              <p className="muted" style={{ fontSize: 15 }}>{h.p2Desc}</p>
              <div style={{ marginTop: 24, display: "flex", alignItems: "center", gap: 12 }}>
                <span className="btn-link">{h.p2Cta} <Arrow/></span>
              </div>
            </div>
            <div className="card hover" style={{ padding: 32, cursor: "pointer" }} onClick={() => go("services")}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <Pill hasDot solid>03</Pill>
                <span className="eyebrow">Compliance Tracker</span>
              </div>
              <h3 className="display" style={{ margin: "20px 0 14px", fontSize: 32 }}>
                {h.p3Title}<br/><span className="italic">{h.p3TitleItal}</span>
              </h3>
              <p className="muted" style={{ fontSize: 15 }}>{h.p3Desc}</p>
              <div style={{ marginTop: 24, display: "flex", alignItems: "center", gap: 12 }}>
                <span className="btn-link">{h.p3Cta} <Arrow/></span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section" style={{ borderTop: "none", background: "#f7f0e0" }}>
        <div className="shell-narrow" style={{ textAlign: "center" }}>
          <h2 className="display">
            {h.finalCtaA}<br/>
            <span className="italic accent">{h.finalCtaB}</span>
          </h2>
          <p className="lede" style={{ margin: "24px auto" }}>{h.finalCtaLede}</p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap", marginTop: 16 }}>
            <button className="btn" onClick={() => go("contact")}>
              {h.finalCtaBtn} <Arrow/>
            </button>
            <a
              className="btn btn-ghost"
              href="mailto:contact@kalval.ca?subject=Enquiry%20from%20KalVal.ca"
              style={{ textDecoration: "none" }}
            >
              {h.ctaEmail}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

Object.assign(window, { HomePage });
