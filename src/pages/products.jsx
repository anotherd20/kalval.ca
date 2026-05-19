/* global React, Eyebrow, Pill, Arrow, SectionHead */
const { useState: useStateP, useEffect: useEffectP, useRef: useRefP } = React;
const { useLang: useLangP } = window;

// ---------- Local File Studio walkthrough ----------
function LocalFileVisual() {
  const { t: tr } = useLangP();
  const p = tr.products;
  const [step, setStep] = useStateP(0);
  const steps = [p.lfStep1, p.lfStep2, p.lfStep3, p.lfStep4, p.lfStep5];

  useEffectP(() => {
    const id = setInterval(() => {
      setStep(s => (s + 1) % steps.length);
    }, 2400);
    return () => clearInterval(id);
  }, [steps.length]);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 18, width: "100%" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ fontFamily: "var(--font-mono)", fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase", color: "rgba(255,255,255,0.5)" }}>
          {p.lfLabel}
        </div>
        <div style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "rgba(255,255,255,0.5)" }}>
          {p.lfPreview}
        </div>
      </div>

      <div className="lf-board">
        {steps.map((s, i) => {
          const cls = i === step ? "active" : i < step ? "done" : "";
          return (
            <div key={i} className={`lf-step ${cls}`}>
              <span className="num">{i + 1}</span>
              <span style={{ fontWeight: 600, minWidth: 90 }}>{s.t}</span>
              <span style={{ opacity: 0.7, marginLeft: "auto", textAlign: "right" }}>{s.d}</span>
            </div>
          );
        })}
        <div className="lf-progress">
          <div className="lf-progress-fill" style={{ width: `${((step + 1) / steps.length) * 100}%` }}/>
        </div>
      </div>
    </div>
  );
}

// ---------- AI Tax Advisor ----------
function SentinelAdvisor() {
  const { t: tr, lang } = useLangP();
  const p = tr.products;
  const [messages, setMessages] = useStateP([{ role: "bot", text: <>{p.advIntro}</> }]);
  const [input, setInput] = useStateP("");
  const [busy, setBusy] = useStateP(false);
  const scrollRef = useRefP(null);

  // Reset intro when language switches
  useEffectP(() => {
    setMessages([{ role: "bot", text: <>{tr.products.advIntro}</> }]);
  }, [lang]);

  const suggestions = p.advSuggestions;

  const fallback = () => ({ text: <>{p.advFallback}</> });

  const send = async (text) => {
    if (!text.trim() || busy) return;
    setMessages(m => [...m, { role: "user", text }]);
    setInput("");
    setBusy(true);
    setMessages(m => [...m, { role: "bot", typing: true }]);

    let answer;
    try {
      const langLabel = lang === "fr" ? "French" : "English";
      const prompt = `You are an AI research assistant for KalVal, a transfer pricing and international tax advisory firm focused on African markets. Answer the user's question concisely (3-5 sentences) in plain ${langLabel}. Do not invent specific statute section numbers, case citations, or ruling references — speak in general terms about how the area of law works. End by reminding the user a professional should review anything material. Question: ${text}`;
      const result = await Promise.race([
        window.claude.complete(prompt),
        new Promise((_, rej) => setTimeout(() => rej(new Error("timeout")), 8000)),
      ]);
      if (typeof result === "string" && result.length > 20) {
        answer = { text: result };
      } else {
        answer = fallback();
      }
    } catch (e) {
      answer = fallback();
    }

    setMessages(m => {
      const copy = m.filter(x => !x.typing);
      return [...copy, { role: "bot", text: answer.text }];
    });
    setBusy(false);
  };

  useEffectP(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages]);

  return (
    <div className="advisor">
      <div className="advisor-header">
        <span className="advisor-dot"></span>
        <span style={{ fontWeight: 600 }}>{p.advTitle}</span>
        <span style={{ marginLeft: "auto", fontFamily: "var(--font-mono)", fontSize: 11, opacity: 0.6 }}>
          {p.advDemoTag}
        </span>
      </div>
      <div className="advisor-body" ref={scrollRef}>
        {messages.map((m, i) => (
          <div key={i} className={`msg ${m.role}`}>
            {m.typing ? (
              <span className="msg-typing"><span></span><span></span><span></span></span>
            ) : m.text}
          </div>
        ))}
      </div>
      <div className="advisor-suggest">
        {suggestions.map(s => (
          <button key={s} onClick={() => send(s)} disabled={busy}>{s}</button>
        ))}
      </div>
      <form className="advisor-input" onSubmit={(e) => { e.preventDefault(); send(input); }}>
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder={p.advPlaceholder}
          disabled={busy}
        />
        <button type="submit" disabled={busy || !input.trim()}>{p.advAsk}</button>
      </form>
    </div>
  );
}

// ---------- Compliance Tracker ----------
function ComplianceTracker() {
  const { t: tr, lang } = useLangP();
  const p = tr.products;
  const today = new Date();
  const days = (d) => { const x = new Date(today); x.setDate(x.getDate() + d); return x; };
  const fmt = (d) => d.toLocaleDateString(lang === "fr" ? "fr-FR" : "en-GB", { day: "numeric", month: "short" });

  const initial = [
    { id: 1,  country: "KE", type: "CIT", nameKey: "cit_inst",    due: days(4),  status: "due" },
    { id: 2,  country: "KE", type: "VAT", nameKey: "vat_monthly", due: days(11), status: "due" },
    { id: 3,  country: "KE", type: "TP",  nameKey: "tp_disc",     due: days(34), status: "draft" },
    { id: 4,  country: "NG", type: "CIT", nameKey: "cit_annual",  due: days(-3), status: "overdue" },
    { id: 5,  country: "NG", type: "WHT", nameKey: "wht_monthly", due: days(7),  status: "due" },
    { id: 6,  country: "ZA", type: "CIT", nameKey: "cit_prov",    due: days(18), status: "due" },
    { id: 7,  country: "ZA", type: "TP",  nameKey: "tp_mf",       due: days(45), status: "draft" },
    { id: 8,  country: "TZ", type: "VAT", nameKey: "vat_monthly", due: days(13), status: "due" },
    { id: 9,  country: "EG", type: "CIT", nameKey: "cit_q",       due: days(2),  status: "due" },
    { id: 10, country: "GH", type: "WHT", nameKey: "wht_monthly", due: days(-1), status: "overdue" },
    { id: 11, country: "MA", type: "VAT", nameKey: "vat_q",       due: days(28), status: "filed" },
    { id: 12, country: "UG", type: "VAT", nameKey: "vat_monthly", due: days(9),  status: "filed" },
  ];

  const [items, setItems] = useStateP(initial);
  const [filterCountry, setFilterCountry] = useStateP("all");
  const [filterType, setFilterType] = useStateP("all");

  const countries = ["all", ...Array.from(new Set(initial.map(x => x.country)))];
  const types = ["all", ...Array.from(new Set(initial.map(x => x.type)))];

  const filtered = items
    .filter(x => filterCountry === "all" || x.country === filterCountry)
    .filter(x => filterType === "all" || x.type === filterType)
    .sort((a, b) => a.due - b.due);

  const overdue = items.filter(x => x.status === "overdue").length;
  const due30 = items.filter(x => {
    const d = (x.due - today) / 86400000;
    return x.status !== "filed" && d >= 0 && d <= 30;
  }).length;
  const filed = items.filter(x => x.status === "filed").length;
  const total = items.length;
  const pct = Math.round((filed / total) * 100);

  const toggleFiled = (id) => {
    setItems(items.map(x => x.id === id ? { ...x, status: x.status === "filed" ? "due" : "filed" } : x));
  };

  const statusBadge = (status, due) => {
    const dleft = Math.round((due - today) / 86400000);
    const styles = {
      filed:   { bg: "var(--sage)",        color: "var(--paper)", label: p.ctStatus.filed },
      due:     { bg: "var(--paper)",       color: "var(--ink)",   label: dleft <= 0 ? p.ctStatus.today : `${dleft}${p.ctStatus.days}` },
      overdue: { bg: "var(--accent-deep)", color: "var(--paper)", label: `${p.ctStatus.overdue} ${Math.abs(dleft)}${p.ctStatus.days}` },
      draft:   { bg: "var(--bg-deep)",     color: "var(--ink)",   label: p.ctStatus.draft },
    };
    const s = styles[status] || styles.due;
    return (
      <span style={{
        display: "inline-flex", alignItems: "center",
        background: s.bg, color: s.color,
        padding: "3px 10px",
        borderRadius: 999,
        fontFamily: "var(--font-mono)",
        fontSize: 10,
        letterSpacing: "0.05em",
        textTransform: "uppercase",
        border: status === "due" ? "1px solid var(--rule)" : "none",
        whiteSpace: "nowrap",
      }}>
        {s.label}
      </span>
    );
  };

  return (
    <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 16 }}>
      {/* KPI cards */}
      <div className="ct-kpis" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8 }}>
        {[
          { label: p.ctKpi.total,   value: total,   accent: false },
          { label: p.ctKpi.filed,   value: filed,   accent: false, color: "var(--sage)" },
          { label: p.ctKpi.due30,   value: due30,   accent: false },
          { label: p.ctKpi.overdue, value: overdue, accent: true },
        ].map((k, i) => (
          <div key={i} style={{
            background: k.accent ? "var(--accent-deep)" : "rgba(255,255,255,0.04)",
            color: k.accent ? "var(--paper)" : "inherit",
            padding: "12px 14px",
            borderRadius: 8,
            border: k.accent ? "none" : "1px solid rgba(255,255,255,0.06)"
          }}>
            <div style={{
              fontFamily: "var(--font-mono)",
              fontSize: 9,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              opacity: 0.6,
            }}>{k.label}</div>
            <div style={{
              fontFamily: "var(--font-display)",
              fontSize: 32,
              lineHeight: 1,
              marginTop: 4,
              color: k.color || "inherit"
            }}>{k.value}</div>
          </div>
        ))}
      </div>

      {/* Progress */}
      <div>
        <div style={{ display: "flex", justifyContent: "space-between", fontFamily: "var(--font-mono)", fontSize: 10, color: "rgba(255,255,255,0.55)", marginBottom: 4, textTransform: "uppercase", letterSpacing: "0.08em" }}>
          <span>{p.ctPosition}</span>
          <span style={{ color: "var(--accent)" }}>{pct}%</span>
        </div>
        <div style={{ height: 4, background: "rgba(255,255,255,0.08)", borderRadius: 2, overflow: "hidden" }}>
          <div style={{ width: `${pct}%`, height: "100%", background: "var(--accent)", transition: "width 0.4s ease" }}/>
        </div>
      </div>

      {/* Filters */}
      <div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap", fontFamily: "var(--font-mono)", fontSize: 10 }}>
        <span style={{ opacity: 0.6, textTransform: "uppercase", letterSpacing: "0.08em" }}>{p.ctFilter}</span>
        <select
          value={filterCountry}
          onChange={e => setFilterCountry(e.target.value)}
          style={{ background: "rgba(255,255,255,0.06)", color: "inherit", border: "1px solid rgba(255,255,255,0.1)", padding: "4px 8px", borderRadius: 6, fontFamily: "inherit", fontSize: 10, textTransform: "uppercase" }}
        >
          {countries.map(c => <option key={c} value={c}>{c === "all" ? p.ctAll : c}</option>)}
        </select>
        <select
          value={filterType}
          onChange={e => setFilterType(e.target.value)}
          style={{ background: "rgba(255,255,255,0.06)", color: "inherit", border: "1px solid rgba(255,255,255,0.1)", padding: "4px 8px", borderRadius: 6, fontFamily: "inherit", fontSize: 10, textTransform: "uppercase" }}
        >
          {types.map(typ => <option key={typ} value={typ}>{typ === "all" ? p.ctAllTypes : typ}</option>)}
        </select>
        <span style={{ marginLeft: "auto", opacity: 0.5 }}>{filtered.length} {p.ctCount}</span>
      </div>

      {/* Table */}
      <div className="ct-table-wrap" style={{
        background: "rgba(255,255,255,0.03)",
        border: "1px solid rgba(255,255,255,0.08)",
        borderRadius: 8,
        overflow: "hidden",
        maxHeight: 270,
        overflowY: "auto",
      }}>
        <div className="ct-table" style={{ minWidth: 480 }}>
        <div style={{
          display: "grid",
          gridTemplateColumns: "32px 36px 50px 1fr 70px 90px",
          padding: "8px 12px",
          fontFamily: "var(--font-mono)",
          fontSize: 9,
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          color: "rgba(255,255,255,0.45)",
          borderBottom: "1px solid rgba(255,255,255,0.06)",
          gap: 8,
        }}>
          <span></span><span>{p.ctCols.jd}</span><span>{p.ctCols.type}</span><span>{p.ctCols.obligation}</span><span>{p.ctCols.due}</span><span>{p.ctCols.status}</span>
        </div>
        {filtered.map(item => (
          <div key={item.id} style={{
            display: "grid",
            gridTemplateColumns: "32px 36px 50px 1fr 70px 90px",
            padding: "10px 12px",
            alignItems: "center",
            borderBottom: "1px solid rgba(255,255,255,0.05)",
            fontSize: 11,
            gap: 8,
            cursor: "pointer",
          }}
          onClick={() => toggleFiled(item.id)}
          >
            <input
              type="checkbox"
              checked={item.status === "filed"}
              onChange={() => toggleFiled(item.id)}
              onClick={e => e.stopPropagation()}
              style={{ accentColor: "var(--accent)", cursor: "pointer" }}
            />
            <span style={{ fontFamily: "var(--font-mono)", fontWeight: 600, color: "var(--accent)" }}>{item.country}</span>
            <span style={{ fontFamily: "var(--font-mono)", opacity: 0.7 }}>{item.type}</span>
            <span style={{
              opacity: item.status === "filed" ? 0.5 : 1,
              textDecoration: item.status === "filed" ? "line-through" : "none",
            }}>{p.ctNames[item.nameKey] || item.nameKey}</span>
            <span style={{ fontFamily: "var(--font-mono)", fontSize: 10, opacity: 0.7 }}>{fmt(item.due)}</span>
            <span>{statusBadge(item.status, item.due)}</span>
          </div>
        ))}
        </div>
      </div>
    </div>
  );
}

// ---------- Products page ----------
function ProductsPage({ go }) {
  return (
    <div className="page-enter" data-screen-label="03 Products">
      <section className="hero" style={{ paddingBottom: 60 }}>
        <div className="shell">
          <Eyebrow>Products</Eyebrow>
          <h1 className="display" style={{ marginTop: 24 }}>
            Software that<br/>
            <span className="italic accent">supports the work.</span>
          </h1>
          <p className="lede" style={{ marginTop: 32 }}>
            Two products built alongside our advisory practice. They are aids to
            professional judgement, not a replacement for it.
          </p>
        </div>
      </section>

      {/* Product 1 — LocalFile Studio */}
      <section className="section" style={{ paddingTop: 40 }}>
        <div className="shell">
          <div className="product-feature">
            <div className="product-info">
              <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                <Pill solid hasDot>01</Pill>
                <span className="eyebrow">LocalFile Studio</span>
              </div>
              <h2 className="display" style={{ margin: 0, fontSize: "clamp(36px, 3.6vw, 56px)" }}>
                Automating the<br/><span className="italic accent">Local File.</span>
              </h2>
              <p className="lede" style={{ margin: 0 }}>
                A workflow for Local File preparation. It guides intake of
                financial and contractual data, helps structure the analysis, and
                drafts chapters ready for professional review.
              </p>
              <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 12 }}>
                {[
                  ["Structured intake", "Standardised collection of trial balance, intercompany contracts and flows."],
                  ["Drafting support", "Chapter scaffolds aligned to OECD guidance, ready for editing."],
                  ["Annual roll-forward", "Re-use of prior-year material to support contemporaneous documentation."],
                ].map(([t, d]) => (
                  <li key={t} style={{ display: "grid", gridTemplateColumns: "auto 1fr", gap: 14 }}>
                    <span style={{
                      width: 22, height: 22, borderRadius: "50%",
                      background: "var(--accent)", color: "var(--ink)",
                      display: "inline-flex", alignItems: "center", justifyContent: "center",
                      fontSize: 12, fontWeight: 600, marginTop: 2, flexShrink: 0
                    }}>✓</span>
                    <div>
                      <div style={{ fontWeight: 600 }}>{t}</div>
                      <div style={{ color: "var(--ink-mute)", fontSize: 14 }}>{d}</div>
                    </div>
                  </li>
                ))}
              </ul>
              <div style={{ display: "flex", gap: 12 }}>
                <button className="btn" onClick={() => go("contact")}>Request a demo <Arrow/></button>
              </div>
            </div>
            <div className="product-visual">
              <LocalFileVisual/>
            </div>
          </div>
        </div>
      </section>

      {/* Product 2 — AI Advisor */}
      <section className="section" style={{ paddingTop: 0, borderTop: "none" }}>
        <div className="shell">
          <div className="product-feature reverse">
            <div className="product-info">
              <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                <Pill solid hasDot>02</Pill>
                <span className="eyebrow">AI Tax Advisor</span>
              </div>
              <h2 className="display" style={{ margin: 0, fontSize: "clamp(36px, 3.6vw, 56px)" }}>
                A research<br/><span className="italic accent">starting point.</span>
              </h2>
              <p className="lede" style={{ margin: 0 }}>
                An AI assistant built on tax laws and case material. It offers a
                quick orientation on a question, with the expectation that a
                professional reviews anything material.
              </p>
              <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 12 }}>
                {[
                  ["Research support", "Helps narrow a question before deeper analysis."],
                  ["Plain language", "Answers in clear terms, with caveats where appropriate."],
                  ["Always reviewed", "Outputs are reviewed by a professional before being relied on."],
                ].map(([t, d]) => (
                  <li key={t} style={{ display: "grid", gridTemplateColumns: "auto 1fr", gap: 14 }}>
                    <span style={{
                      width: 22, height: 22, borderRadius: "50%",
                      background: "var(--accent)", color: "var(--ink)",
                      display: "inline-flex", alignItems: "center", justifyContent: "center",
                      fontSize: 12, fontWeight: 600, marginTop: 2, flexShrink: 0
                    }}>✓</span>
                    <div>
                      <div style={{ fontWeight: 600 }}>{t}</div>
                      <div style={{ color: "var(--ink-mute)", fontSize: 14 }}>{d}</div>
                    </div>
                  </li>
                ))}
              </ul>
              <div style={{ display: "flex", gap: 12 }}>
                <button className="btn" onClick={() => go("contact")}>Get in touch <Arrow/></button>
              </div>
            </div>
            <div className="product-visual light" style={{ padding: 28 }}>
              <SentinelAdvisor/>
            </div>
          </div>
        </div>
      </section>

      {/* Product 3 — Compliance Tracker */}
      <section className="section" style={{ paddingTop: 0, borderTop: "none" }}>
        <div className="shell">
          <div className="product-feature">
            <div className="product-info">
              <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                <Pill solid hasDot>03</Pill>
                <span className="eyebrow">Compliance Tracker</span>
              </div>
              <h2 className="display" style={{ margin: 0, fontSize: "clamp(36px, 3.6vw, 56px)" }}>
                Every filing,<br/><span className="italic accent">every jurisdiction.</span>
              </h2>
              <p className="lede" style={{ margin: 0 }}>
                One dashboard for tax compliance obligations across the African
                markets you operate in. Filing dates, status, and a clear view of
                what's due, what's filed, and what needs attention.
              </p>
              <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 12 }}>
                {[
                  ["Multi-jurisdiction", "Track CIT, VAT, WHT and TP obligations side-by-side across markets."],
                  ["Status at a glance", "Filed, in draft, due soon, overdue \u2014 with a single compliance position number."],
                  ["Filter and focus", "Slice the calendar by country, obligation type or entity \u2014 in one click."],
                ].map(([t, d]) => (
                  <li key={t} style={{ display: "grid", gridTemplateColumns: "auto 1fr", gap: 14 }}>
                    <span style={{
                      width: 22, height: 22, borderRadius: "50%",
                      background: "var(--accent)", color: "var(--ink)",
                      display: "inline-flex", alignItems: "center", justifyContent: "center",
                      fontSize: 12, fontWeight: 600, marginTop: 2, flexShrink: 0
                    }}>✓</span>
                    <div>
                      <div style={{ fontWeight: 600 }}>{t}</div>
                      <div style={{ color: "var(--ink-mute)", fontSize: 14 }}>{d}</div>
                    </div>
                  </li>
                ))}
              </ul>
              <div style={{ display: "flex", gap: 12 }}>
                <button className="btn" onClick={() => go("contact")}>Request a demo <Arrow/></button>
              </div>
            </div>
            <div className="product-visual">
              <ComplianceTracker/>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

Object.assign(window, { ProductsPage });
