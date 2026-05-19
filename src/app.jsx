/* global React, ReactDOM, Brand, Footer, HomePage, ServicesPage, IndustriesPage, ContactPage, TweaksPanel, useTweaks, TweakSection, TweakRadio, LangProvider, useLang */
const { useState: useStateA, useEffect: useEffectA } = React;

function AppShell() {
  const { lang, t: tr, setLang } = useLang();

  const PAGES = [
    { id: "home", label: tr.nav.home },
    { id: "services", label: tr.nav.services },
    { id: "industries", label: tr.nav.industries },
    { id: "contact", label: tr.nav.contact },
  ];

  const [page, setPage] = useStateA("home");
  const [menuOpen, setMenuOpen] = useStateA(false);
  const [tw, setTweak] = useTweaks(window.__TWEAK_DEFAULTS);

  useEffectA(() => {
    document.documentElement.dataset.palette = tw.palette;
    document.documentElement.dataset.type = tw.typePair;
    document.documentElement.dataset.density = tw.density;
  }, [tw.palette, tw.typePair, tw.density]);

  // Lock body scroll while mobile menu is open
  useEffectA(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  const go = (id) => {
    setPage(id);
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const toggleLang = () => setLang(lang === "en" ? "fr" : "en");

  return (
    <>
      <nav className="nav">
        <div className="nav-row">
          <a onClick={() => go("home")} style={{ cursor: "pointer" }}>
            <Brand size={28} inverse/>
          </a>
          <ul className="nav-links">
            {PAGES.map(p => (
              <li key={p.id}>
                <button
                  className={`nav-link ${page === p.id ? "active" : ""}`}
                  onClick={() => go(p.id)}
                >
                  {p.label}
                </button>
              </li>
            ))}
          </ul>
          <div className="nav-right">
            <button
              className="lang-toggle"
              onClick={toggleLang}
              aria-label={tr.nav.switchTo}
              title={tr.nav.switchTo}
            >
              <span className={lang === "en" ? "on" : ""}>EN</span>
              <span className="sep">/</span>
              <span className={lang === "fr" ? "on" : ""}>FR</span>
            </button>
            <button className="btn nav-cta" onClick={() => go("contact")}>
              {tr.nav.bookCall}
            </button>
            <button
              className="nav-burger"
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(v => !v)}
            >
              <span className={menuOpen ? "open" : ""}></span>
              <span className={menuOpen ? "open" : ""}></span>
              <span className={menuOpen ? "open" : ""}></span>
            </button>
          </div>
        </div>

        {/* Mobile slide-down panel */}
        <div className={`nav-mobile ${menuOpen ? "open" : ""}`} onClick={() => setMenuOpen(false)}>
          <ul onClick={e => e.stopPropagation()}>
            {PAGES.map(p => (
              <li key={p.id}>
                <button
                  className={`nav-mobile-link ${page === p.id ? "active" : ""}`}
                  onClick={() => go(p.id)}
                >
                  {p.label}
                </button>
              </li>
            ))}
            <li>
              <button
                className="lang-toggle"
                onClick={toggleLang}
                style={{ marginTop: 16 }}
              >
                <span className={lang === "en" ? "on" : ""}>EN</span>
                <span className="sep">/</span>
                <span className={lang === "fr" ? "on" : ""}>FR</span>
              </button>
            </li>
            <li>
              <button
                className="btn"
                style={{ width: "100%", justifyContent: "center", marginTop: 12 }}
                onClick={() => go("contact")}
              >
                {tr.nav.bookCall}
              </button>
            </li>
          </ul>
        </div>
      </nav>

      <main key={page + lang}>
        {page === "home" && <HomePage go={go}/>}
        {page === "services" && <ServicesPage go={go}/>}
        {page === "industries" && <IndustriesPage go={go}/>}
        {page === "contact" && <ContactPage go={go}/>}
      </main>

      <Footer go={go}/>

      <TweaksPanel title="Tweaks">
        <TweakSection title="Palette">
          <PaletteSwatches
            value={tw.palette}
            onChange={v => setTweak("palette", v)}
            options={[
              { id: "saffron", label: "Saffron · aubergine & fire", colors: ["#1d1245", "#ff7a1f", "#f6ecd9"] },
              { id: "cobalt",  label: "Cobalt · electric + tangerine", colors: ["#0c1e6e", "#ff6b1a", "#f3f1ed"] },
              { id: "peony",   label: "Peony · wine + hot coral", colors: ["#3a0e1f", "#ff4d6d", "#faeee5"] },
              { id: "acid",    label: "Acid · charcoal + lime", colors: ["#0d0d0a", "#c8df1f", "#f0eee6"] },
              { id: "verdant", label: "Verdant · forest + ochre", colors: ["#0e2a1c", "#d8893d", "#f0ead8"] },
              { id: "boardroom", label: "Boardroom · blue + orange", colors: ["#0d1d4a", "#f06a25", "#ffffff"] },
            ]}
          />
        </TweakSection>

        <TweakSection title="Typography">
          <TweakRadio
            label="Pairing"
            value={tw.typePair}
            onChange={v => setTweak("typePair", v)}
            options={[
              { value: "serif-sans", label: "Serif + Sans" },
              { value: "sans-only", label: "Sans only" },
              { value: "serif-everywhere", label: "Serif body" },
            ]}
          />
        </TweakSection>

        <TweakSection title="Density">
          <TweakRadio
            label="Spacing"
            value={tw.density}
            onChange={v => setTweak("density", v)}
            options={[
              { value: "comfortable", label: "Comfortable" },
              { value: "compact", label: "Compact" },
            ]}
          />
        </TweakSection>
      </TweaksPanel>
    </>
  );
}

function App() {
  return (
    <LangProvider>
      <AppShell/>
    </LangProvider>
  );
}

function PaletteSwatches({ value, onChange, options }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: 8 }}>
      {options.map(opt => {
        const sel = opt.id === value;
        return (
          <button
            key={opt.id}
            onClick={() => onChange(opt.id)}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              padding: 8,
              border: sel ? "1.5px solid #111" : "1px solid rgba(0,0,0,0.12)",
              borderRadius: 8,
              background: sel ? "rgba(0,0,0,0.04)" : "#fff",
              cursor: "pointer",
              textAlign: "left",
              fontFamily: "inherit",
              fontSize: 12,
            }}
          >
            <div style={{ display: "flex", gap: 0, height: 24, width: 60, borderRadius: 4, overflow: "hidden", flexShrink: 0 }}>
              {opt.colors.map((c, i) => (
                <div key={i} style={{ background: c, flex: i === 0 ? 2 : 1 }}></div>
              ))}
            </div>
            <span style={{ flex: 1, color: "#111" }}>{opt.label}</span>
            {sel && <span style={{ color: "#111", fontSize: 14 }}>✓</span>}
          </button>
        );
      })}
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App/>);
