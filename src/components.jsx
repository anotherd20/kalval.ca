/* global React */
const { useState, useEffect, useRef, useMemo } = React;
const { useLang } = window;

// ----------------------------------------------------------------
// Brand / logo
// ----------------------------------------------------------------
function Brand({ size = 28, className = "", inverse = false }) {
  // 2.5 — Kal · double-chevron-V · al
  const chevSize = size * 1.4;
  const baseColor = inverse ? "#ffffff" : "var(--ink)";
  const accentColor = inverse ? "var(--accent)" : "var(--accent-deep)";
  return (
    <span
      className={className}
      style={{
        fontFamily: "'Space Grotesk', system-ui, sans-serif",
        fontWeight: 700,
        fontSize: size,
        lineHeight: 1,
        letterSpacing: "-0.03em",
        color: baseColor,
        display: "inline-flex",
        alignItems: "center",
        gap: 0,
      }}
    >
      <span>Kal</span>
      <span
        style={{
          margin: `0 ${-chevSize * 0.13}px`,
          display: "inline-flex",
        }}
      >
        <svg
          viewBox="0 0 100 100"
          width={chevSize}
          height={chevSize}
          fill="none"
          style={{ display: "block", overflow: "visible" }}
          aria-hidden="true"
        >
          <path
            d="M 16 30 L 50 76 L 84 30"
            stroke={accentColor}
            strokeWidth="13"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
          <path
            d="M 16 56 L 50 102 L 84 56"
            stroke={accentColor}
            strokeWidth="13"
            strokeLinejoin="round"
            strokeLinecap="round"
            opacity="0.45"
          />
        </svg>
      </span>
      <span style={{ fontStyle: "italic", color: accentColor }}>al</span>
    </span>
  );
}

// ----------------------------------------------------------------
// Eyebrow with dot
// ----------------------------------------------------------------
function Eyebrow({ children }) {
  return (
    <div className="eyebrow">
      <span className="dot">●</span> {children}
    </div>
  );
}

// ----------------------------------------------------------------
// Pill
// ----------------------------------------------------------------
function Pill({ children, solid, hasDot }) {
  return (
    <span className={`pill ${solid ? "solid" : ""}`}>
      {hasDot && <span className="dot"></span>}
      {children}
    </span>
  );
}

// ----------------------------------------------------------------
// Arrow icon
// ----------------------------------------------------------------
function Arrow({ size = 14, className = "arrow" }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 16 16" fill="none">
      <path d="M2 8h11M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

// ----------------------------------------------------------------
// Section header
// ----------------------------------------------------------------
function SectionHead({ eyebrow, title, desc }) {
  return (
    <div className="section-head">
      <div>
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2 className="display">{title}</h2>
      </div>
      <p className="lede desc">{desc}</p>
    </div>
  );
}

// ----------------------------------------------------------------
// Marquee
// ----------------------------------------------------------------
function Marquee({ items }) {
  const content = (
    <div className="marquee-item">
      {items.map((it, i) => (
        <React.Fragment key={i}>
          <span>{it}</span>
          <span className="star">✶</span>
        </React.Fragment>
      ))}
    </div>
  );
  return (
    <div className="marquee">
      <div className="marquee-track">
        {content}
        {content}
      </div>
    </div>
  );
}

// ----------------------------------------------------------------
// Footer
// ----------------------------------------------------------------
function Footer({ go }) {
  const { t: tr } = useLang();
  const f = tr.footer;
  return (
    <footer className="footer">
      <div className="shell">
        <div className="footer-grid">
          <div>
            <Brand size={40} inverse />
            <p className="footer-tagline">
              {f.tagA}<br/>
              <span className="italic">{f.tagB}</span>{f.tagC}
            </p>
          </div>
          <div>
            <h4>{f.practice}</h4>
            <ul>
              <li><a onClick={() => go("services")}>{f.links.tp}</a></li>
              <li><a onClick={() => go("services")}>{f.links.it}</a></li>
              <li><a onClick={() => go("industries")}>{f.links.industries}</a></li>
            </ul>
          </div>
          <div>
            <h4>{f.products}</h4>
            <ul>
              <li><a onClick={() => go("services")}>{f.links.lfs}</a></li>
              <li><a onClick={() => go("services")}>{f.links.ai}</a></li>
              <li><a onClick={() => go("services")}>{f.links.ct}</a></li>
            </ul>
          </div>
          <div>
            <h4>{f.company}</h4>
            <ul>
              <li><a onClick={() => go("industries")}>{f.links.industries}</a></li>
              <li><a onClick={() => go("contact")}>{f.links.contact}</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>{f.copyright}</span>
          <span style={{ opacity: 0.75 }}>{f.address}</span>
        </div>
      </div>
    </footer>
  );
}

// ----------------------------------------------------------------
// Export
// ----------------------------------------------------------------
Object.assign(window, { Brand, Eyebrow, Pill, Arrow, SectionHead, Marquee, Footer });
