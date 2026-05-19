/* global React, Eyebrow, Arrow, useLang */
const { useState: useStateC } = React;

function ContactPage({ go }) {
  const { t: tr } = useLang();
  const c = tr.contact;

  const [form, setForm] = useStateC({
    name: "",
    company: "",
    email: "",
    role: "",
    needs: [],
    notes: "",
  });
  const [errors, setErrors] = useStateC({});
  const [sent, setSent] = useStateC(false);

  const toggleNeed = (n) => {
    setForm(f => ({
      ...f,
      needs: f.needs.includes(n) ? f.needs.filter(x => x !== n) : [...f.needs, n]
    }));
  };

  const submit = (e) => {
    e.preventDefault();
    const errs = {};
    if (!form.name.trim()) errs.name = c.required;
    if (!form.company.trim()) errs.company = c.required;
    if (!form.email.trim()) errs.email = c.required;
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = c.invalidEmail;
    setErrors(errs);
    if (Object.keys(errs).length === 0) {
      const subject = `Enquiry from ${form.name}${form.company ? ` (${form.company})` : ""}`;
      const lines = [
        `Name:     ${form.name}`,
        `Company:  ${form.company}`,
        form.role ? `Role:     ${form.role}` : null,
        `Email:    ${form.email}`,
        "",
        form.needs.length ? `Interested in:\n  • ${form.needs.join("\n  • ")}` : null,
        form.notes ? `\nNotes:\n${form.notes}` : null,
        "",
        "—",
        "Sent from kalval.ca contact form.",
      ].filter(Boolean);
      const mailto = `mailto:contact@kalval.ca?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
      window.location.href = mailto;
      setTimeout(() => {
        setSent(true);
        window.scrollTo({ top: 0, behavior: "smooth" });
      }, 300);
    }
  };

  if (sent) {
    return (
      <div className="page-enter" data-screen-label="06 Contact">
        <section className="hero" style={{ paddingBottom: 120, paddingTop: 120 }}>
          <div className="shell-narrow" style={{ textAlign: "center" }}>
            <Eyebrow>{c.sentEyebrow}</Eyebrow>
            <h1 className="display" style={{ marginTop: 24 }}>
              {c.sentTitle}<span className="italic accent">.</span>
            </h1>
            <p className="lede" style={{ margin: "32px auto" }}>
              {c.sentLedeA}
              <a href="mailto:contact@kalval.ca" style={{ borderBottom: "1px solid var(--rule)" }}>contact@kalval.ca</a>
              {c.sentLedeB}
            </p>
            <button className="btn btn-ghost" style={{ marginTop: 24 }} onClick={() => go("home")}>
              {c.sentBack}
            </button>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="page-enter" data-screen-label="06 Contact">
      <section className="hero" style={{ paddingBottom: 40, background: "#D04A02", color: "#ffffff" }}>
        <div className="shell">
          <div className="eyebrow" style={{ color: "#ffffff" }}>
            <span style={{ color: "#ffe4cf" }}>●</span> {c.eyebrow}
          </div>
          <h1 className="display" style={{ marginTop: 24, color: "#ffffff" }}>
            {c.h1A}<br/>
            <span className="italic" style={{ color: "#ffe4cf" }}>{c.h1B}</span>
          </h1>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 40, background: "#f7f0e0" }}>
        <div className="shell">
          <div className="contact-grid">
            <div>
              <p className="lede">{c.lede}</p>
              <div style={{ marginTop: 40, display: "flex", flexDirection: "column", gap: 20 }}>
                <div>
                  <div className="eyebrow" style={{ marginBottom: 6 }}>{c.emailLabel}</div>
                  <a
                    href="mailto:contact@kalval.ca"
                    style={{ fontSize: 16, borderBottom: "1px solid var(--rule)", paddingBottom: 1 }}
                  >contact@kalval.ca</a>
                </div>
                <div>
                  <div className="eyebrow" style={{ marginBottom: 6 }}>{c.coverageLabel}</div>
                  <div style={{ fontSize: 16 }}>{c.coverageValue}</div>
                </div>
                <div>
                  <div className="eyebrow" style={{ marginBottom: 6 }}>{c.addressLabel}</div>
                  <div style={{ fontSize: 16 }}>{c.addressValue}</div>
                </div>
              </div>
            </div>

            <form onSubmit={submit} className="card" style={{ padding: 40 }}>
              <h3 className="display" style={{ margin: "0 0 8px", fontSize: 28 }}>{c.cardTitle}</h3>
              <p className="muted" style={{ marginTop: 0, marginBottom: 28, fontSize: 14 }}>{c.cardSub}</p>

              <div className="field-row">
                <div className={`field ${errors.name ? "error" : ""}`}>
                  <label>{c.fullName} *</label>
                  <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })}/>
                  {errors.name && <span className="field-error">{errors.name}</span>}
                </div>
                <div className={`field ${errors.company ? "error" : ""}`}>
                  <label>{c.company} *</label>
                  <input value={form.company} onChange={e => setForm({ ...form, company: e.target.value })}/>
                  {errors.company && <span className="field-error">{errors.company}</span>}
                </div>
              </div>

              <div className="field-row">
                <div className={`field ${errors.email ? "error" : ""}`}>
                  <label>{c.workEmail} *</label>
                  <input type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })}/>
                  {errors.email && <span className="field-error">{errors.email}</span>}
                </div>
                <div className="field">
                  <label>{c.role}</label>
                  <input value={form.role} onChange={e => setForm({ ...form, role: e.target.value })} placeholder={c.roleOptional}/>
                </div>
              </div>

              <div className="field">
                <label>{c.discuss}</label>
                <div className="chip-group" style={{ marginTop: 4 }}>
                  {c.needs.map(n => (
                    <button
                      type="button"
                      key={n}
                      className={`chip ${form.needs.includes(n) ? "selected" : ""}`}
                      onClick={() => toggleNeed(n)}
                    >
                      {n}
                    </button>
                  ))}
                </div>
              </div>

              <div className="field">
                <label>{c.notes}</label>
                <textarea value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} placeholder={c.notesPlaceholder}/>
              </div>

              <button className="btn" type="submit" style={{ marginTop: 12 }}>
                {c.send} <Arrow/>
              </button>
              <p style={{ marginTop: 16, fontSize: 12, color: "var(--ink-mute)" }}>
                {c.confidential}
              </p>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}

Object.assign(window, { ContactPage });
