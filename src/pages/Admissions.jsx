import { useState } from "react";
import { useInView } from "../hooks/useAnimations";
import { BLUE, BLUE_DD, GOLD, WHITE, G50, G100, G400, G600, HEADING, BODY } from "../constants/theme";
import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";

const termData = [
  {
    label: "ALPHA", sub: "1st Term", index: "01",
    items: [
      { name: "Tuition", amount: "200,000" },
      { name: "Coding & Robotics", amount: "48,500" },
      { name: "Books & Learning Resources", amount: "162,000", once: true },
      { name: "Uniform Package", amount: "120,000", once: true },
    ],
    total: "530,500",
  },
  {
    label: "RENEWAL", sub: "2nd Term", index: "02",
    items: [
      { name: "Tuition", amount: "200,000" },
      { name: "Coding & Robotics", amount: "48,500" },
    ],
    total: "248,500",
    note: "Books & uniform covered in 1st term",
  },
  {
    label: "OMEGA", sub: "3rd Term", index: "03",
    items: [
      { name: "Tuition", amount: "200,000" },
      { name: "Coding & Robotics", amount: "48,500" },
    ],
    total: "248,500",
    note: "Books & uniform covered in 1st term",
  },
];

function TermCard({ t, i, iv }) {
  const [hov, setHov] = useState(false);
  return (
    <div
      onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{
        background: WHITE, borderRadius: 20, overflow: "hidden",
        border: `1px solid ${hov ? BLUE : G100}`,
        boxShadow: hov ? "0 20px 56px rgba(26,35,90,.14)" : "0 2px 16px rgba(0,0,0,.05)",
        transform: iv ? (hov ? "translateY(-6px)" : "translateY(0)") : "translateY(30px)",
        opacity: iv ? 1 : 0,
        transition: `all .5s cubic-bezier(.16,1,.3,1) ${i * .12}s`,
        cursor: "default",
      }}>
      {/* card header */}
      <div style={{ background: BLUE, padding: "28px 32px" }}>
        <div style={{ fontFamily: BODY, fontSize: 13, fontWeight: 700, color: "rgba(255,255,255,.5)", letterSpacing: 3, marginBottom: 4 }}>{t.index}</div>
        <div style={{ fontFamily: HEADING, fontSize: 26, color: WHITE, fontWeight: 700 }}>{t.label}</div>
        <div style={{ fontFamily: BODY, fontSize: 16, color: GOLD, marginTop: 2 }}>{t.sub}</div>
      </div>

      {/* line items */}
      <div style={{ padding: "8px 32px 0" }}>
        {t.items.map((item, j) => (
          <div key={j} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "18px 0", borderBottom: `1px solid ${G100}` }}>
            <div>
              <span style={{ fontFamily: BODY, fontSize: 17, color: G600, fontWeight: 700 }}>{item.name}</span>
              {item.once && <span style={{ fontFamily: BODY, fontSize: 11, fontWeight: 700, color: GOLD, background: "rgba(187,139,28,.1)", padding: "2px 8px", borderRadius: 20, marginLeft: 8, letterSpacing: .5 }}>1ST TERM ONLY</span>}
            </div>
            <span style={{ fontFamily: BODY, fontSize: 17, fontWeight: 700, color: BLUE }}>₦{item.amount}</span>
          </div>
        ))}
      </div>

      {/* total */}
      <div style={{ margin: "20px 32px 28px", background: `linear-gradient(135deg,${BLUE},#0f1e55)`, borderRadius: 14, padding: "22px 28px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <div style={{ fontFamily: BODY, fontSize: 13, fontWeight: 700, color: "rgba(255,255,255,.5)", letterSpacing: 2, marginBottom: 6 }}>TOTAL THIS TERM</div>
          <div style={{ fontFamily: HEADING, fontSize: 32, color: GOLD, fontWeight: 700 }}>₦{t.total}</div>
        </div>
        {t.note && <div style={{ fontFamily: BODY, fontSize: 14, color: WHITE, maxWidth: 140, textAlign: "right", lineHeight: 1.5 }}>{t.note}</div>}
      </div>
    </div>
  );
}

function Fees() {
  const [ref, iv] = useInView();
  return (
    <section className="secPad" style={{ background: G50, padding: "100px 40px 56px" }}>
      <div ref={ref} style={{ maxWidth: 1400, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <span style={{ fontFamily: BODY, fontSize: 13, fontWeight: 700, color: GOLD, letterSpacing: 3, textTransform: "uppercase" }}>SCHOOL FEES — 2026/2027</span>
          <h2 style={{ fontFamily: HEADING, fontSize: "clamp(28px,3.5vw,40px)", color: BLUE, marginTop: 12 }}>Clear, <span className="shimmer-text">transparent pricing.</span></h2>
          <p style={{ fontFamily: BODY, fontSize: 16, color: G600, maxWidth: 560, margin: "16px auto 0" }}>Three terms, three clear fee breakdowns. No hidden charges.</p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 28 }} className="feesGrid">
          {termData.map((t, i) => <TermCard key={i} t={t} i={i} iv={iv} />)}
        </div>
        <p style={{ fontFamily: BODY, fontSize: 15, color: G400, marginTop: 28, fontStyle: "italic", textAlign: "center" }}>Skill pathway materials billed separately. Instalment plans available on formal written request, at least 7 working days before term begins.</p>
      </div>
    </section>
  );
}

function StepItem({ s, index, iv }) {
  const [hov, setHov] = useState(false);
  return (
    <div
      onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{
        display: "grid", gridTemplateColumns: "64px 1fr", gap: 24,
        padding: "28px 24px", borderRadius: 16,
        background: hov ? WHITE : "transparent",
        borderBottom: `1px solid ${G100}`,
        boxShadow: hov ? "0 4px 24px rgba(0,0,0,.07)" : "none",
        opacity: iv ? 1 : 0,
        transform: iv ? "translateX(0)" : "translateX(-20px)",
        transition: `all .5s cubic-bezier(.16,1,.3,1) ${index * .08}s`,
        cursor: "default",
      }}>
      <div style={{ width: 48, height: 48, borderRadius: "50%", background: `linear-gradient(135deg,${BLUE},${GOLD})`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: BODY, fontSize: 20, fontWeight: 700, color: WHITE, flexShrink: 0 }}>{s.n}</div>
      <div>
        <h3 style={{ fontFamily: HEADING, fontSize: 20, color: BLUE, marginBottom: 8 }}>{s.title}</h3>
        <p style={{ fontFamily: BODY, fontSize: 16, color: G600, lineHeight: 1.75 }}>{s.desc}</p>
      </div>
    </div>
  );
}

function HowToApply() {
  const [ref, iv] = useInView();
  const steps = [
    { n: "1", title: "Request the Application Form", desc: "Email or WhatsApp our admissions team. We will send you the form immediately." },
    { n: "2", title: "Submit with Supporting Documents", desc: "Return the completed form with your child's birth certificate, most recent school report card, and one passport photograph." },
    { n: "3", title: "Short Entrance Assessment", desc: "English and Mathematics. Short, focused, and fair. We are looking at how your child thinks — not what they have been drilled to reproduce." },
    { n: "4", title: "We Meet Your Child", desc: "A relaxed, informal conversation. No pressure, no interrogation. We simply want to know who your child is beyond their grades." },
    { n: "5", title: "Parent Alignment Conversation", desc: "Before any offer is made, we confirm that you and the school are fully aligned — on expectations, values, the no-phone policy, devotion, and academic standards." },
    { n: "6", title: "Offer Letter & Enrolment", desc: "Successful families receive a formal offer letter. Fee payment confirms and secures the space. Classes are capped at 15. Once full, they are closed." },
  ];
  return (
    <section className="secPad" style={{ background: G50, padding: "56px 40px 100px" }}>
      <div ref={ref} style={{ maxWidth: 1400, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <span style={{ fontFamily: BODY, fontSize: 13, fontWeight: 700, color: GOLD, letterSpacing: 3, textTransform: "uppercase" }}>HOW TO APPLY</span>
          <h2 style={{ fontFamily: HEADING, fontSize: "clamp(28px,3.5vw,40px)", color: BLUE, marginTop: 12 }}>Six simple steps.</h2>
        </div>
        <div style={{ maxWidth: 860, margin: "0 auto" }}>
          {steps.map((s, i) => <StepItem key={i} s={s} index={i} iv={iv} />)}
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
        <img src="https://res.cloudinary.com/fgf58lgk/image/upload/v1785656379/ChatGPT_Image_Aug_1_2026_07_08_33_PM_lywpio.png" alt="Admissions at Creators DigiTech School" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "center top", display: "block" }} onError={e => e.target.style.display = "none"} />
      </div>
      {/* Right — text */}
      <div style={{ padding: "15vh 8vw", display: "flex", flexDirection: "column", justifyContent: "center", background: WHITE, opacity: iv ? 1 : 0, transform: iv ? "translateX(0)" : "translateX(30px)", transition: "all .8s cubic-bezier(.16,1,.3,1) .2s" }}>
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
      label: "Classes Available", value: "JSS1 and JSS2",
    },
    {
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/></svg>,
      label: "Location", value: "No. 55 Airport Road, Rukpoku, Port Harcourt",
    },
    {
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>,
      label: "School Hours", value: "Mon–Thu: 7:30am–4:30pm · Fri: 7:30am–2:30pm",
    },
    {
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>,
      label: "Admissions Email", value: "admissions@creatorsdigitechschool.com",
    },
    {
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.4 2 2 0 0 1 3.6 1.22h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.78a16 16 0 0 0 6 6l.86-.86a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21.56 16z"/></svg>,
      label: "Phone / WhatsApp", value: "08169563758",
    },
  ];
  return (
    <section className="secPad" style={{ background: WHITE, padding: "100px 40px" }}>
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
    <section className="secPad" style={{ background: `linear-gradient(135deg,${BLUE},${BLUE_DD})`, padding: "80px 40px", textAlign: "center" }}>
      <div style={{ maxWidth: 700, margin: "0 auto" }}>
        <h2 style={{ fontFamily: HEADING, fontSize: "clamp(26px,3vw,38px)", color: WHITE, marginBottom: 16 }}>Spaces are limited <span className="shimmer-text">and will not wait.</span></h2>
        <p style={{ fontFamily: BODY, fontSize: 16, color: "rgba(255,255,255,.6)", marginBottom: 36 }}>Contact us today to begin your child's application.</p>
        <Link to="/contact" className="btn-shine lift" style={{ fontFamily: BODY, fontWeight: 700, fontSize: 14, background: GOLD, color: WHITE, padding: "16px 40px", borderRadius: 8, textDecoration: "none", border: `2px solid ${GOLD}`, display: "inline-block", boxShadow: "0 8px 24px rgba(187,139,28,.3)" }}>Contact Admissions →</Link>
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
    <Fees />
    <HowToApply />
    <KeyDetails />
    <FinalCta />
  </>);
}
