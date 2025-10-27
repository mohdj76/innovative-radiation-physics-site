import React, { useState } from "react";
import { CheckCircle2, Shield, Atom, Zap, ClipboardCheck, FileText, Target, Mail, Phone, MapPin, Building2, ArrowRight } from "lucide-react";

export default function App() {
  const [year] = useState(new Date().getFullYear());
  const maskedPhone = "+1 (978) ***‑****"; // Hide full number for privacy
  const maskedEmail = "Contact form required"; // Hide email, form preferred

  // ——— Contact form (Formspree) ———
  const FORMSPREE_FORM_ID = "YOUR_FORMSPREE_ID"; // e.g., "xwkgjvye" — replace after you create it
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    if (!FORMSPREE_FORM_ID || FORMSPREE_FORM_ID === "YOUR_FORMSPREE_ID") {
      setStatus("error");
      setErrorMsg("Form not configured yet. Add your Formspree ID.");
      return;
    }
    setStatus("loading");
    setErrorMsg("");
    const form = e.currentTarget;
    const data = new FormData(form);
    data.append("_subject", "New inquiry — Innovative Radiation Physics");
    if (data.get("_gotcha")) {
      setStatus("success");
      form.reset();
      return;
    }
    try {
      const res = await fetch(`https://formspree.io/f/${FORMSPREE_FORM_ID}`, {
        method: "POST",
        body: data,
        headers: { "Accept": "application/json" },
      });
      if (res.ok) {
        setStatus("success");
        form.reset();
      } else {
        const j = await res.json().catch(() => ({}));
        const msg = j?.errors?.[0]?.message || "Submission failed. Please email us.";
        setErrorMsg(msg);
        setStatus("error");
      }
    } catch (err) {
      setErrorMsg("Network error. Please try again or email us.");
      setStatus("error");
    }
  }

  const sectionStyle = { padding: "48px 16px", borderTop: "1px solid #e5e7eb" }
  const card = { border: "1px solid #e5e7eb", borderRadius: 16, padding: 16, background: "#fff" }
  const container = { maxWidth: 1100, margin: "0 auto" }

  return (
    <main style={{ minHeight: "100vh", background: "#fff", color: "#0f172a" }}>
      <header style={{ position: "sticky", top: 0, background: "rgba(255,255,255,.9)", backdropFilter: "blur(6px)", borderBottom: "1px solid #e5e7eb" }}>
        <div style={{ ...container, height: 64, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <a href="#home" style={{ fontWeight: 600, fontSize: 20, textDecoration: "none", color: "#0f172a" }}>Innovative Radiation Physics</a>
          <nav style={{ display: "flex", gap: 16, fontSize: 14 }}>
            <a href="#services" style={{ color: "#0f172a", textDecoration: "none" }}>Services</a>
            <a href="#naics" style={{ color: "#0f172a", textDecoration: "none" }}>NAICS</a>
            <a href="#contact" style={{ color: "#0f172a", textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 8 }}><Mail size={16}/>Contact</a>
          </nav>
        </div>
      </header>

      <section id="home" style={{ ...sectionStyle, borderTop: "none" }}>
        <div style={{ ...container, display: "grid", gridTemplateColumns: "1fr", gap: 24 }}>
          <div>
            <div style={{ display: "inline-flex", gap: 8, alignItems: "center", border: "1px solid #e5e7eb", borderRadius: 999, padding: "6px 10px", fontSize: 12 }}>
              <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}><CheckCircle2 size={16}/> SDVOSB • Veteran‑Owned</span>
              <span>•</span>
              <span>ABR‑Certified Medical Physicists</span>
            </div>
            <h1 style={{ marginTop: 16, fontSize: 36, lineHeight: 1.1, fontWeight: 800 }}>Safer Imaging. Stronger Compliance. Better Outcomes.</h1>
            <p style={{ marginTop: 8, fontSize: 18, color: "#475569", maxWidth: 720 }}>
              We help hospitals and imaging centers reduce radiation risk, pass inspections, and streamline medical physics operations—without slowing patient care.
            </p>
            <div style={{ marginTop: 16, display: "flex", gap: 12, flexWrap: "wrap" }}>
              <a href="#contact" style={{ ...card, display: "inline-flex", alignItems: "center", gap: 8, textDecoration: "none", color: "#0f172a" }}>Request a consult <ArrowRight size={16}/></a>
              <a href="/capabilities_statement.pdf" style={{ ...card, display: "inline-flex", alignItems: "center", gap: 8, textDecoration: "none", color: "#0f172a" }}>Download capabilities (PDF)</a>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" style={sectionStyle}>
        <div style={container}>
          <h2 style={{ fontSize: 28, fontWeight: 800 }}>Contact</h2>
          <p style={{ color: "#475569" }}>Request a discovery call or on‑site assessment. Typical replies within one business day.</p>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: 16 }}>
            <div style={card}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <Mail size={18}/><div>
                  <div style={{ fontSize: 12, color: "#64748b" }}>Email</div>
                  <div style={{ fontWeight: 600, color: "#334155" }}>{maskedEmail}</div>
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 12 }}>
                <Phone size={18}/><div>
                  <div style={{ fontSize: 12, color: "#64748b" }}>Phone</div>
                  <div style={{ fontWeight: 600, color: "#334155" }}>{maskedPhone}</div>
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 12 }}>
                <MapPin size={18}/><div>
                  <div style={{ fontSize: 12, color: "#64748b" }}>Based in</div>
                  <div style={{ fontWeight: 600 }}>Fairfax, Virginia • Serving nationwide</div>
                </div>
              </div>
            </div>

            <form onSubmit={handleSubmit} style={{ ...card, display: "grid", gap: 12 }}>
              <input type="text" name="_gotcha" style={{ display: "none" }} aria-hidden="true" tabIndex={-1} />
              <label>Name<br/><input name="name" required style={{ width: "100%", padding: 10, border: "1px solid #e5e7eb", borderRadius: 12 }} /></label>
              <label>Email<br/><input name="email" type="email" required style={{ width: "100%", padding: 10, border: "1px solid #e5e7eb", borderRadius: 12 }} /></label>
              <label>Organization<br/><input name="organization" style={{ width: "100%", padding: 10, border: "1px solid #e5e7eb", borderRadius: 12 }} /></label>
              <label>Message<br/><textarea name="message" style={{ width: "100%", height: 120, padding: 10, border: "1px solid #e5e7eb", borderRadius: 12 }} /></label>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <button disabled={status === "loading"} style={{ ...card, cursor: "pointer", opacity: status === "loading" ? 0.6 : 1 }}> 
                  {status === "loading" ? "Sending…" : "Send inquiry"} 
                </button>
                {status === "success" && (<span style={{ color: "#047857", fontSize: 14 }}>Thanks! We received your message and will reply by email.</span>)}
                {status === "error" && (<span style={{ color: "#be123c", fontSize: 14 }}>{errorMsg || "Something went wrong. Please try again."}</span>)}
              </div>
              <p style={{ fontSize: 12, color: "#64748b" }}>Your contact info remains private — messages are delivered securely via Formspree.</p>
            </form>
          </div>
        </div>
      </section>

      <footer style={{ borderTop: "1px solid #e5e7eb" }}>
        <div style={{ ...container, padding: "24px 0", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
          <div style={{ fontSize: 14, color: "#475569" }}>
            <div style={{ fontWeight: 600 }}>Innovative Radiation Physics</div>
            <div style={{ marginTop: 4, fontSize: 12, color: "#64748b" }}>
              <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}><Building2 size={12}/> UEI: UEI-PLACEHOLDER • CAGE: CAGE-PLACEHOLDER</span>
              {"  "}
              <span style={{ display: "inline-flex", alignItems: "center", gap: 6, marginLeft: 8 }}><Shield size={12}/> SDVOSB • Veteran‑Owned</span>
            </div>
          </div>
          <div style={{ fontSize: 12, color: "#94a3b8" }}>© {year} Innovative Radiation Physics. All rights reserved.</div>
        </div>
      </footer>
    </main>
  );
}
