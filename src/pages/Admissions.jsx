import { useState } from "react";
import { useInView } from "../hooks/useAnimations";
import { BLUE, BLUE_DD, GOLD, WHITE, G50, G100, G600, HEADING, BODY } from "../constants/theme";
import { WEB3FORMS_ACCESS_KEY, WEB3FORMS_ENDPOINT } from "../constants/forms";
import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";
import { cld } from "../utils/img";

const applySteps = [
  <>Request the application form — email <a href="mailto:admissions@creatorsdigitechschool.com" style={{ color: GOLD, fontWeight: 700, textDecoration: "none" }}>admissions@creatorsdigitechschool.com</a> or WhatsApp <a href="https://wa.me/2348169563758" target="_blank" rel="noopener noreferrer" style={{ color: GOLD, fontWeight: 700, textDecoration: "none" }}>08169563758</a>. We send it back immediately.</>,
  <><b style={{ color: BLUE }}>Submit the application form.</b> Complete the official form and return it with your child&apos;s supporting documents:</>,
  <><b style={{ color: BLUE }}>Pay the application fee.</b> This is payable on submission and is non-refundable.</>,
  <><b style={{ color: BLUE }}>Entrance assessment.</b> English comprehension, Mathematics and logical reasoning. We test thinking — not memorisation.</>,
  <><b style={{ color: BLUE }}>Student interaction session.</b> A relaxed conversation with your child. We want to know who they are beyond their grades.</>,
  <><b style={{ color: BLUE }}>Parent alignment interview.</b> We confirm that parent and school are fully aligned — on values, policies and expectations — before any offer is made.</>,
  <><b style={{ color: BLUE }}>Admission offer &amp; acceptance.</b> A formal offer letter is issued to successful families. Welcome to Creators DigiTech School!</>,
  <><b style={{ color: BLUE }}>Fee payment &amp; enrolment confirmation.</b> Payment confirms and secures the space. Classes are capped at 20 — once full, a waiting list applies.</>,
];


const supportingDocs = ["Birth certificate", "Most recent school report card", "One passport photograph"];

function NextSteps() {
  const [docsOpen, setDocsOpen] = useState(false);
  const [btnHov, setBtnHov] = useState(false);
  const [applyHov, setApplyHov] = useState(false);
  return (
    <div className="ntPanel" style={{ background: G50, borderRadius: 20, padding: "clamp(33px,5.0vw,60px) clamp(20px,5.3vw,64px)", border: `1px solid ${G100}` }}>
      <h2 style={{ fontFamily: HEADING, fontSize: "clamp(28px,3vw,38px)", fontWeight: 800, marginBottom: 28, lineHeight: 1.15 }}>
        <span style={{ color: GOLD }}>Next</span> <span style={{ color: BLUE }}>Steps</span>
      </h2>

      <ol style={{ listStyle: "none", padding: 0, margin: 0 }}>
        {applySteps.map((step, i) => (
          <li key={i} style={{ display: "flex", gap: 10, marginBottom: 16, fontFamily: BODY, fontSize: 17.5, color: G600, lineHeight: 1.75 }}>
            <span style={{ fontWeight: 800, color: BLUE, flexShrink: 0 }}>{i + 1}.</span>
            <span>
              {step}
              {i === 1 && (
                <>
                  <button
                    onClick={() => setDocsOpen(o => !o)}
                    onMouseEnter={() => setBtnHov(true)} onMouseLeave={() => setBtnHov(false)}
                    style={{ display: "block", marginTop: 14, background: btnHov ? "#a07418" : GOLD, color: WHITE, border: "none", borderRadius: 8, padding: "13px 26px", fontFamily: BODY, fontSize: 14, fontWeight: 700, letterSpacing: .3, cursor: "pointer", transition: "background .25s ease" }}>
                    Supporting documents {docsOpen ? "▴" : "▾"}
                  </button>
                  <ul style={{ listStyle: "none", padding: docsOpen ? "14px 0 4px" : 0, margin: 0, maxHeight: docsOpen ? 160 : 0, overflow: "hidden", transition: "all .4s cubic-bezier(.16,1,.3,1)" }}>
                    {supportingDocs.map((d, j) => (
                      <li key={j} style={{ display: "flex", gap: 10, alignItems: "flex-start", fontSize: 16.5, color: G600, marginBottom: 7 }}>
                        <span style={{ color: GOLD, fontWeight: 800 }}>·</span>{d}
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </span>
          </li>
        ))}
      </ol>

      <Link to="/contact"
        onMouseEnter={() => setApplyHov(true)} onMouseLeave={() => setApplyHov(false)}
        style={{ display: "inline-block", marginTop: 30, background: applyHov ? "#0f1e55" : BLUE, color: WHITE, padding: "15px clamp(20px,3.3vw,40px)", borderRadius: 8, fontFamily: BODY, fontSize: 14, fontWeight: 700, letterSpacing: .3, textDecoration: "none", transition: "background .25s ease" }}>
        Apply now
      </Link>
    </div>
  );
}

function EnquiryForm() {
  const [fm, setFm] = useState({ fn: "", ln: "", em: "", ph: "", cur: "", want: "", src: "", msg: "" });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [btnHov, setBtnHov] = useState(false);

  const submit = async () => {
    if (!fm.fn || !fm.em || !fm.ph) { setError("Please fill in your name, email and phone number."); return; }
    setError(""); setLoading(true);
    try {
      const res = await fetch(WEB3FORMS_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `Admissions Enquiry — ${fm.fn} ${fm.ln}${fm.want ? ` (${fm.want})` : ""}`,
          name: `${fm.fn} ${fm.ln}`,
          email: fm.em,
          phone: fm.ph,
          current_class: fm.cur,
          interested_class: fm.want,
          heard_about_us: fm.src,
          message: fm.msg,
        }),
      });
      const data = await res.json();
      if (data.success) { setSent(true); setFm({ fn: "", ln: "", em: "", ph: "", cur: "", want: "", src: "", msg: "" }); }
      else setError("Something went wrong. Please try again or call us directly.");
    } catch { setError("Something went wrong. Please try again or call us directly."); }
    finally { setLoading(false); }
  };

  const field = {
    width: "100%", padding: "14px 16px", borderRadius: 8,
    border: `1px solid ${G100}`, background: WHITE,
    fontFamily: BODY, fontSize: 14.5, color: BLUE,
    outline: "none", boxSizing: "border-box", transition: "border-color .2s",
  };
  const focus = e => (e.target.style.borderColor = GOLD);
  const blur = e => (e.target.style.borderColor = G100);

  return (
    <div className="ntPanel" style={{ background: "#FDFAF2", borderRadius: 20, padding: "clamp(33px,5.0vw,60px) clamp(20px,5.3vw,64px)", border: "1px solid rgba(187,139,28,.18)" }}>
      <h2 style={{ fontFamily: HEADING, fontSize: "clamp(28px,3vw,38px)", fontWeight: 800, color: GOLD, textAlign: "center", marginBottom: 12 }}>Admissions</h2>
      <p style={{ fontFamily: BODY, fontSize: 15, color: G600, textAlign: "center", marginBottom: 32 }}>Request information or schedule your visit now.</p>

      {sent ? (
        <div style={{ textAlign: "center", padding: "clamp(28px,4.0vw,48px) 20px" }}>
          <div style={{ fontSize: 44, marginBottom: 14 }}>✅</div>
          <h3 style={{ fontFamily: HEADING, fontSize: 21, color: BLUE, marginBottom: 8 }}>Enquiry sent!</h3>
          <p style={{ fontFamily: BODY, fontSize: 15, color: G600 }}>Our admissions team will be in touch within 24 hours.</p>
          <button onClick={() => setSent(false)} style={{ marginTop: 22, padding: "12px 26px", borderRadius: 8, border: `2px solid ${GOLD}`, background: "transparent", color: GOLD, fontFamily: BODY, fontWeight: 700, fontSize: 14, cursor: "pointer" }}>Send another</button>
        </div>
      ) : (
        <>
          <div className="efRow" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 14 }}>
            <input placeholder="Your name *" value={fm.fn} onChange={e => setFm({ ...fm, fn: e.target.value })} style={field} onFocus={focus} onBlur={blur} />
            <input placeholder="Your surname" value={fm.ln} onChange={e => setFm({ ...fm, ln: e.target.value })} style={field} onFocus={focus} onBlur={blur} />
          </div>
          <div className="efRow" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 14 }}>
            <input type="email" placeholder="Your email *" value={fm.em} onChange={e => setFm({ ...fm, em: e.target.value })} style={field} onFocus={focus} onBlur={blur} />
            <input type="tel" placeholder="Your phone number *" value={fm.ph} onChange={e => setFm({ ...fm, ph: e.target.value })} style={field} onFocus={focus} onBlur={blur} />
          </div>
          <div className="efRow" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 14 }}>
            <input placeholder="Current class" value={fm.cur} onChange={e => setFm({ ...fm, cur: e.target.value })} style={field} onFocus={focus} onBlur={blur} />
            <select value={fm.want} onChange={e => setFm({ ...fm, want: e.target.value })} style={{ ...field, cursor: "pointer", color: fm.want ? BLUE : "#9b9b9b" }} onFocus={focus} onBlur={blur}>
              <option value="">Class applying for</option>
              <option>JSS1</option>
              <option>JSS2</option>
            </select>
          </div>
          <select value={fm.src} onChange={e => setFm({ ...fm, src: e.target.value })} style={{ ...field, cursor: "pointer", marginBottom: 14, color: fm.src ? BLUE : "#9b9b9b" }} onFocus={focus} onBlur={blur}>
            <option value="">How did you learn about us?</option>
            {["Facebook or Instagram", "WhatsApp", "Google search", "A friend or family member", "Church", "Flyer or banner", "Other"].map(o => <option key={o}>{o}</option>)}
          </select>
          <textarea placeholder="Message" rows={4} value={fm.msg} onChange={e => setFm({ ...fm, msg: e.target.value })} style={{ ...field, resize: "vertical", marginBottom: 20 }} onFocus={focus} onBlur={blur} />

          {error && <div style={{ fontFamily: BODY, fontSize: 13, color: "#dc2626", marginBottom: 14, padding: "10px 14px", borderRadius: 8, background: "#fef2f2", border: "1px solid #fecaca" }}>{error}</div>}

          <button onClick={submit} disabled={loading}
            onMouseEnter={() => setBtnHov(true)} onMouseLeave={() => setBtnHov(false)}
            style={{ width: "100%", padding: "16px", borderRadius: 8, border: "none", background: btnHov && !loading ? "#0f1e55" : BLUE, color: WHITE, fontFamily: BODY, fontSize: 15, fontWeight: 700, letterSpacing: .3, cursor: loading ? "not-allowed" : "pointer", opacity: loading ? .7 : 1, transition: "background .25s ease" }}>
            {loading ? "Sending…" : "Send"}
          </button>
        </>
      )}
    </div>
  );
}

function HowToApply() {
  const [ref, iv] = useInView();
  return (
    <section className="secPad" style={{ background: WHITE, padding: "clamp(31px,4.7vw,56px) clamp(17px,2.3vw,28px) clamp(55px,8.3vw,100px)" }}>
      <div ref={ref} style={{ maxWidth: 1660, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 48 }}>
          <span style={{ fontFamily: BODY, fontSize: 13, fontWeight: 700, color: GOLD, letterSpacing: 3, textTransform: "uppercase" }}>HOW TO APPLY</span>
          <h2 style={{ fontFamily: HEADING, fontSize: "clamp(28px,3.5vw,40px)", color: BLUE, marginTop: 12 }}>From first enquiry <span className="shimmer-text">to first day.</span></h2>
        </div>
        <div className="htaGrid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 32, alignItems: "start", opacity: iv ? 1 : 0, transform: iv ? "translateY(0)" : "translateY(30px)", transition: "all .9s cubic-bezier(.16,1,.3,1)" }}>
          <NextSteps />
          <EnquiryForm />
        </div>
      </div>
    </section>
  );
}

function AdmissionsSplit() {
  const [ref, iv] = useInView();
  return (
    <section ref={ref} style={{ display: "grid", gridTemplateColumns: "1.3fr 1fr", minHeight: 680 }} className="stGrid">
      {/* Left — full-bleed image */}
      <div style={{ position: "relative", minHeight: 620, background: G50, opacity: iv ? 1 : 0, transition: "opacity .8s cubic-bezier(.16,1,.3,1)" }}>
        <img src={cld("https://res.cloudinary.com/fgf58lgk/image/upload/v1785656379/ChatGPT_Image_Aug_1_2026_07_08_33_PM_lywpio.png", 1200)} loading="lazy" decoding="async" alt="Admissions at Creators DigiTech School" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "center top", display: "block" }} onError={e => e.target.style.display = "none"} />
      </div>
      {/* Right — text */}
      <div style={{ padding: "clamp(48px,15vh,128px) clamp(24px,8vw,72px)", display: "flex", flexDirection: "column", justifyContent: "center", background: WHITE, opacity: iv ? 1 : 0, transform: iv ? "translateX(0)" : "translateX(30px)", transition: "all .8s cubic-bezier(.16,1,.3,1) .2s" }}>
        <span style={{ fontFamily: BODY, fontSize: 13, fontWeight: 700, color: GOLD, letterSpacing: 3, textTransform: "uppercase" }}>THE PROCESS</span>
        <h2 style={{ fontFamily: HEADING, fontSize: "clamp(28px,3.5vw,40px)", color: BLUE, marginTop: 12, marginBottom: 24, lineHeight: 1.2 }}>Built around <span className="shimmer-text">your child.</span></h2>
        <div style={{ fontFamily: BODY, fontSize: 16, color: G600, lineHeight: 1.85 }}>
          <p style={{ marginBottom: 20 }}>Our assessment is not designed to catch students out. It is designed to see them clearly — how they think, how they engage, and whether this environment is the right fit for them.</p>
          <p>From the first enquiry to the offer letter, every step is personal. We speak with you directly. We meet your child. We make sure that if we make an offer, everyone in the room is genuinely excited about it.</p>
        </div>
      </div>
    </section>
  );
}

function DetailCard({ d, index, iv }) {
  const [hov, setHov] = useState(false);
  const isAdmissionsEmail = d.label === "Admissions Email";
  return (
    <div
      className={isAdmissionsEmail ? "detailCard detailCardEmail" : "detailCard"}
      onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{
        display: "flex", gap: 20, alignItems: "flex-start",
        padding: "28px 28px", borderRadius: 20,
        background: hov ? BLUE : G50,
        border: `1px solid ${hov ? BLUE : G100}`,
        opacity: iv ? 1 : 0,
        transform: iv ? (hov ? "translateY(-6px)" : "translateY(0)") : "translateY(20px)",
        transition: `all .45s cubic-bezier(.16,1,.3,1) ${index * .07}s`,
        boxShadow: hov ? "0 20px 60px rgba(26,35,90,.18)" : "none",
        cursor: "default",
      }}>
      <div style={{ color: hov ? WHITE : GOLD, flexShrink: 0, transition: "color .3s" }}>{d.icon}</div>
      <div style={{ minWidth: 0 }}>
        <div style={{ fontFamily: BODY, fontSize: 11, fontWeight: 700, color: GOLD, letterSpacing: 1.5, marginBottom: 6 }}>{d.label.toUpperCase()}</div>
        <div className={isAdmissionsEmail ? "detailCardEmailValue" : undefined} style={{ fontFamily: BODY, fontSize: isAdmissionsEmail ? 14 : 15, color: hov ? "rgba(255,255,255,.9)" : BLUE, fontWeight: 500, lineHeight: 1.6, overflowWrap: isAdmissionsEmail ? "normal" : "anywhere", whiteSpace: isAdmissionsEmail ? "nowrap" : "normal", transition: "color .3s" }}>{d.value}</div>
      </div>
    </div>
  );
}

function KeyDetails() {
  const [ref, iv] = useInView();
  const details = [
    {
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/><path d="M8 14h.01"/><path d="M12 14h.01"/><path d="M16 14h.01"/><path d="M8 18h.01"/><path d="M12 18h.01"/><path d="M16 18h.01"/></svg>,
      label: "School Opens", value: "Tuesday, 8th September 2026",
    },
    {
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"/><path d="M22 10v6"/><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"/></svg>,
      label: "Entry Classes", value: "JSS1 (from Primary 5 & 6) · JSS2 (limited transfer)",
    },
    {
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/></svg>,
      label: "Location", value: "No. 55 Airport Road, Rukpoku, Port Harcourt",
    },
    {
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>,
      label: "School Hours", value: "Mon–Fri: 7:30am–4:00pm · Devotion 7:30am",
    },
    {
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>,
      label: "Admissions Email", value: "admissions@creatorsdigitechschool.com",
    },
    {
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.4 2 2 0 0 1 3.6 1.22h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.78a16 16 0 0 0 6 6l.86-.86a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21.56 16z"/></svg>,
      label: "Phone / WhatsApp", value: "08169563758",
    },
    {
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 20a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2Z"/></svg>,
      label: "Office Hours", value: "Mon–Fri: 8:00am–4:00pm · Sat: 10:00am–1:00pm (by appointment)",
    },
  ];
  return (
    <section className="secPad" style={{ background: WHITE, padding: "clamp(55px,8.3vw,100px) clamp(20px,3.3vw,40px)" }}>
      <div ref={ref} style={{ maxWidth: 1400, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <span style={{ fontFamily: BODY, fontSize: 13, fontWeight: 700, color: GOLD, letterSpacing: 3, textTransform: "uppercase" }}>KEY DETAILS</span>
          <h2 style={{ fontFamily: HEADING, fontSize: "clamp(28px,3.5vw,42px)", color: BLUE, marginTop: 12 }}>Everything you need <span className="shimmer-text">to know.</span></h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(400px,1fr))", gap: 20 }} className="kdGrid">
          {details.map((d, i) => <DetailCard key={i} d={d} index={i} iv={iv} />)}
        </div>
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section className="secPad" style={{ background: `linear-gradient(135deg,${BLUE},${BLUE_DD})`, padding: "clamp(44px,6.7vw,80px) clamp(20px,3.3vw,40px)", textAlign: "center" }}>
      <div style={{ maxWidth: 700, margin: "0 auto" }}>
        <h2 style={{ fontFamily: HEADING, fontSize: "clamp(26px,3vw,38px)", color: WHITE, marginBottom: 16 }}>Spaces are limited <span className="shimmer-text">and will not wait.</span></h2>
        <p style={{ fontFamily: BODY, fontSize: 16, color: "rgba(255,255,255,.6)", marginBottom: 36 }}>Contact us today to begin your child's application.</p>
        <Link to="/contact" className="btn-shine lift" style={{ fontFamily: BODY, fontWeight: 700, fontSize: 14, background: GOLD, color: WHITE, padding: "16px clamp(20px,3.3vw,40px)", borderRadius: 8, textDecoration: "none", border: `2px solid ${GOLD}`, display: "inline-block", boxShadow: "0 8px 24px rgba(187,139,28,.3)" }}>Contact Admissions →</Link>
      </div>
    </section>
  );
}

export default function Admissions() {
  return (<>
    <PageHero
      breadcrumb="Admissions"
      title="Your child belongs here."
      titleAccent="JSS1 · JSS2 · September 2026"
      subtitle="Creators DigiTech School is for the child whose parents want more than exam results. More than a certificate."
      minHeight="820px"
      bgImage="https://res.cloudinary.com/fgf58lgk/image/upload/v1785656367/ChatGPT_Image_Aug_1_2026_04_32_50_PM_wu8phm.png"
      imagePosition="center top"
      ctaText="Start Your Application"
      ctaTo="/contact"
    />
    <AdmissionsSplit />
    <HowToApply />
    <KeyDetails />
    <FinalCta />
  </>);
}
