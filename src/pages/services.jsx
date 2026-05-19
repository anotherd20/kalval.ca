/* global React, Eyebrow, Pill, Arrow, SectionHead, LocalFileVisual, SentinelAdvisor, ComplianceTracker, useLang */
const { useState: useStateSvc } = React;

function ServicesPage({ go }) {
  const { t: tr } = useLang();
  const s = tr.services;
  const [open, setOpen] = useStateSvc(0);

  return (
    <div className="page-enter" data-screen-label="02 Services">
      {/* HERO */}
      <section className="hero" style={{ paddingBottom: 40, background: "#ffffff" }}>
        <div className="shell">
          <Eyebrow>{s.eyebrow}</Eyebrow>
          <h1 className="display" style={{ marginTop: 24, maxWidth: 16 + "ch" }}>
            {s.h1A}<br/>
            <span className="italic accent">{s.h1B}</span>
          </h1>
          <p className="lede" style={{ marginTop: 32 }}>{s.lede}</p>
        </div>
      </section>

      {/* SERVICE ROWS */}
      <section className="section" style={{ paddingTop: 40, background: "#fce5d0" }}>
        <div className="shell">
          <SectionHead
            eyebrow={s.practiceEyebrow}
            title={<>{s.practiceTitleA}<br/><span className="italic accent">{s.practiceTitleB}</span></>}
            desc={s.practiceLede}
          />
          {s.lines.map((line, i) => {
            const isOpen = open === i;
            return (
              <div
                key={line.n}
                className="service-row"
                onClick={() => setOpen(isOpen ? -1 : i)}
                style={isOpen ? {
                  background: "var(--paper)",
                  marginLeft: -16,
                  marginRight: -16,
                  paddingLeft: 16,
                  paddingRight: 16,
                  borderRadius: 14,
                  alignItems: "start",
                  paddingTop: 28,
                  paddingBottom: 28,
                } : {}}
              >
                <div className="service-num">{line.n} / 06</div>
                <div>
                  <div className="eyebrow" style={{ marginBottom: 6 }}>{line.kicker}</div>
                  <div className="service-title">{line.title}</div>
                </div>
                <div className="service-desc">{line.desc}</div>
                <div className="service-arrow">
                  <Arrow size={18}/>
                </div>
              </div>
            );
          })}
          <div style={{ borderBottom: "1px solid var(--rule)" }}></div>
        </div>
      </section>

      {/* PRODUCTS — merged from former Products page */}
      <section className="section" style={{ background: "#ffffff" }}>
        <div className="shell">
          <SectionHead
            eyebrow={s.productsEyebrow}
            title={<>{s.productsTitleA}<br/><span className="italic accent">{s.productsTitleB}</span></>}
            desc={s.productsLede}
          />

          {/* Product 1 — LocalFile Studio */}
          <div className="product-feature" style={{ marginBottom: 32 }}>
            <div className="product-info">
              <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                <Pill solid hasDot>01</Pill>
                <span className="eyebrow">{s.p1Eyebrow}</span>
              </div>
              <h3 className="display" style={{ margin: 0, fontSize: "clamp(28px, 2.8vw, 44px)" }}>
                {s.p1Title}<br/><span className="italic accent">{s.p1TitleItal}</span>
              </h3>
              <p style={{ margin: 0, color: "var(--ink-soft)", fontSize: 16, lineHeight: 1.5 }}>{s.p1Desc}</p>
              <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 10 }}>
                {s.p1Bullets.map(text => (
                  <li key={text} style={{ display: "grid", gridTemplateColumns: "auto 1fr", gap: 12 }}>
                    <span style={{
                      width: 18, height: 18, borderRadius: "50%",
                      background: "var(--accent)", color: "var(--ink)",
                      display: "inline-flex", alignItems: "center", justifyContent: "center",
                      fontSize: 11, fontWeight: 700, marginTop: 3, flexShrink: 0
                    }}>✓</span>
                    <span style={{ fontSize: 14 }}>{text}</span>
                  </li>
                ))}
              </ul>
              <div>
                <button className="btn" onClick={() => go("contact")}>{s.p1Cta} <Arrow/></button>
              </div>
            </div>
            <div className="product-visual">
              <LocalFileVisual/>
            </div>
          </div>

          {/* Product 2 — AI Tax Advisor */}
          <div className="product-feature reverse" style={{ marginBottom: 32 }}>
            <div className="product-info">
              <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                <Pill solid hasDot>02</Pill>
                <span className="eyebrow">{s.p2Eyebrow}</span>
              </div>
              <h3 className="display" style={{ margin: 0, fontSize: "clamp(28px, 2.8vw, 44px)" }}>
                {s.p2Title}<br/><span className="italic accent">{s.p2TitleItal}</span>
              </h3>
              <p style={{ margin: 0, color: "var(--ink-soft)", fontSize: 16, lineHeight: 1.5 }}>{s.p2Desc}</p>
              <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 10 }}>
                {s.p2Bullets.map(text => (
                  <li key={text} style={{ display: "grid", gridTemplateColumns: "auto 1fr", gap: 12 }}>
                    <span style={{
                      width: 18, height: 18, borderRadius: "50%",
                      background: "var(--accent)", color: "var(--ink)",
                      display: "inline-flex", alignItems: "center", justifyContent: "center",
                      fontSize: 11, fontWeight: 700, marginTop: 3, flexShrink: 0
                    }}>✓</span>
                    <span style={{ fontSize: 14 }}>{text}</span>
                  </li>
                ))}
              </ul>
              <div>
                <button className="btn" onClick={() => go("contact")}>{s.p2Cta} <Arrow/></button>
              </div>
            </div>
            <div className="product-visual light" style={{ padding: 24 }}>
              <SentinelAdvisor/>
            </div>
          </div>

          {/* Product 3 — Compliance Tracker */}
          <div className="product-feature">
            <div className="product-info">
              <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                <Pill solid hasDot>03</Pill>
                <span className="eyebrow">{s.p3Eyebrow}</span>
              </div>
              <h3 className="display" style={{ margin: 0, fontSize: "clamp(28px, 2.8vw, 44px)" }}>
                {s.p3Title}<br/><span className="italic accent">{s.p3TitleItal}</span>
              </h3>
              <p style={{ margin: 0, color: "var(--ink-soft)", fontSize: 16, lineHeight: 1.5 }}>{s.p3Desc}</p>
              <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 10 }}>
                {s.p3Bullets.map(text => (
                  <li key={text} style={{ display: "grid", gridTemplateColumns: "auto 1fr", gap: 12 }}>
                    <span style={{
                      width: 18, height: 18, borderRadius: "50%",
                      background: "var(--accent)", color: "var(--ink)",
                      display: "inline-flex", alignItems: "center", justifyContent: "center",
                      fontSize: 11, fontWeight: 700, marginTop: 3, flexShrink: 0
                    }}>✓</span>
                    <span style={{ fontSize: 14 }}>{text}</span>
                  </li>
                ))}
              </ul>
              <div>
                <button className="btn" onClick={() => go("contact")}>{s.p3Cta} <Arrow/></button>
              </div>
            </div>
            <div className="product-visual">
              <ComplianceTracker/>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section" style={{ borderTop: "none", background: "#f7f0e0" }}>
        <div className="shell-narrow" style={{ textAlign: "center" }}>
          <h2 className="display">
            {s.finalA}<br/><span className="italic accent">{s.finalB}</span>
          </h2>
          <p className="lede" style={{ marginTop: 24, marginLeft: "auto", marginRight: "auto" }}>{s.finalLede}</p>
          <button className="btn" style={{ marginTop: 28 }} onClick={() => go("contact")}>
            {s.finalCta} <Arrow/>
          </button>
        </div>
      </section>
    </div>
  );
}

Object.assign(window, { ServicesPage });
