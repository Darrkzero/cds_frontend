import { useState } from "react";
import { useInView } from "../hooks/useAnimations";
import { BLUE, BLUE_D, GOLD, WHITE, G50, G100, G600, HEADING, BODY } from "../constants/theme";
import PageHero from "../components/PageHero";
import { cld } from "../utils/img";
import CtaStrip from "../components/CtaStrip";

const tracks = [
  {
    img: "https://res.cloudinary.com/fgf58lgk/image/upload/v1785656390/ChatGPT_Image_Aug_2_2026_09_09_57_AM_hnoieq.png",
    imgAlt: "Academic subjects at Creators DigiTech",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/>
      </svg>
    ),
    title: "Academic Subjects",
    desc: "Delivered at international depth, grounded in Nigerian reality. Students reason, apply, and articulate. WAEC-ready from Day 1.",
  },
  {
    img: "https://res.cloudinary.com/fgf58lgk/image/upload/v1785656391/ChatGPT_Image_Aug_1_2026_07_11_05_PM_dufctd.png",
    imgAlt: "Technology and coding session",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>
      </svg>
    ),
    title: "Technology & Coding",
    desc: "Compulsory for every student. Delivered using a mastery model — students prove they can do it before they move on.",
  },
  {
    img: "https://res.cloudinary.com/fgf58lgk/image/upload/v1785656367/ChatGPT_Image_Aug_1_2026_05_46_03_PM_vthmfs.png",
    imgAlt: "Vocational and creative work",
    imgPosition: "center top",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94z"/>
      </svg>
    ),
    title: "Vocational & Creative",
    desc: "Furniture Design or Fashion Design and other approved NERDC Vocational courses. Students build real things to a real standard. Technique before creativity. Always.",
  },
];

function TrackCard({ t, index, iv }) {
  const [hov, setHov] = useState(false);
  const [imgErr, setImgErr] = useState(false);
  return (
    <div
      onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{
        background: hov ? BLUE : G50,
        borderRadius: 20,
        border: `1px solid ${hov ? BLUE : G100}`,
        opacity: iv ? 1 : 0,
        transform: iv ? (hov ? "translateY(-6px)" : "translateY(0)") : "translateY(30px)",
        transition: `all .45s cubic-bezier(.16,1,.3,1) ${index * .12}s`,
        position: "relative", overflow: "hidden", cursor: "default",
        boxShadow: hov ? "0 20px 60px rgba(26,35,90,.18)" : "0 2px 8px rgba(0,0,0,.04)",
      }}>
      {/* accent bar on top of image */}
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 4, zIndex: 2, background: `linear-gradient(90deg,${BLUE},${GOLD})`, transform: hov ? "scaleX(1)" : "scaleX(.4)", transformOrigin: "left", transition: "transform .4s ease" }} />
      {/* card image */}
      <div style={{ height: 290, position: "relative", background: G100 }}>
        {!imgErr
          ? <img src={cld(t.img, 900)} loading="lazy" decoding="async" alt={t.imgAlt} onError={() => setImgErr(true)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: t.imgPosition || "center center", display: "block" }} />
          : (
            <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 6, border: `2px dashed ${G100}` }}>
              <div style={{ fontFamily: BODY, fontSize: 12, color: G600, fontWeight: 600 }}>{t.title}</div>
              <div style={{ fontFamily: BODY, fontSize: 11, color: "#aaa" }}>Add image at {t.img}</div>
            </div>
          )
        }
      </div>
      {/* card content */}
      <div style={{ padding: "28px clamp(19px,2.7vw,32px) clamp(28px,3.0vw,36px)" }}>
        <div style={{ color: hov ? WHITE : GOLD, marginBottom: 16, transition: "color .3s" }}>{t.icon}</div>
        <h3 style={{ fontFamily: HEADING, fontSize: 20, color: hov ? WHITE : BLUE, marginBottom: 12, transition: "color .3s" }}>{t.title}</h3>
        <p style={{ fontFamily: BODY, fontSize: 14, color: hov ? "rgba(255,255,255,.8)" : G600, lineHeight: 1.7, transition: "color .3s" }}>{t.desc}</p>
      </div>
    </div>
  );
}

function Standard() {
  const [ref, iv] = useInView();
  return (
    <section style={{ background: WHITE, padding: "clamp(55px,8.3vw,100px) clamp(20px,3.3vw,40px)" }}>
      <div ref={ref} style={{ maxWidth: 1400, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 64 }}>
          <span style={{ fontFamily: BODY, fontSize: 13, fontWeight: 700, color: GOLD, letterSpacing: 3, textTransform: "uppercase" }}>THE ACADEMIC STANDARD</span>
          <h2 style={{ fontFamily: HEADING, fontSize: "clamp(28px,3.5vw,42px)", color: BLUE, marginTop: 12, marginBottom: 16 }}>We teach differently. <span className="shimmer-text">The results show it.</span></h2>
          <p style={{ fontFamily: BODY, fontSize: 16, color: G600, maxWidth: 640, margin: "0 auto" }}>Most schools measure whether a student sat in the room. We measure whether they understood. Every lesson ends with proof of understanding — produced by the student, not assumed by the teacher.</p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 28 }} className="acGrid">
          {tracks.map((t, i) => <TrackCard key={i} t={t} index={i} iv={iv} />)}
        </div>
      </div>
    </section>
  );
}

function ClassroomSplit() {
  const [ref, iv] = useInView();
  return (
    <section ref={ref} style={{ display: "grid", gridTemplateColumns: "1fr 1.3fr", minHeight: 560 }} className="stGrid">
      {/* Left — text */}
      <div style={{ padding: "clamp(48px,15vh,128px) clamp(24px,8vw,72px)", display: "flex", flexDirection: "column", justifyContent: "center", background: G50, opacity: iv ? 1 : 0, transform: iv ? "translateX(0)" : "translateX(-30px)", transition: "all .8s cubic-bezier(.16,1,.3,1)" }}>
        <span style={{ fontFamily: BODY, fontSize: 13, fontWeight: 700, color: GOLD, letterSpacing: 3, textTransform: "uppercase" }}>INSIDE THE CLASSROOM</span>
        <h2 style={{ fontFamily: HEADING, fontSize: "clamp(28px,3.5vw,40px)", color: BLUE, marginTop: 12, marginBottom: 24, lineHeight: 1.2 }}>A lesson here looks different.</h2>
        <div style={{ fontFamily: BODY, fontSize: 16, color: G600, lineHeight: 1.85 }}>
          <p style={{ marginBottom: 20 }}>No passive listening. No copying from the board. Every lesson at Creators DigiTech closes with the student producing proof — written, spoken, or built — that they understood what was taught.</p>
          <p>Small classes of 20 mean every student is seen, every lesson. There is nowhere to hide, and no reason to. The environment is structured, high-expectation, and genuinely supportive.</p>
        </div>
      </div>
      {/* Right — full-bleed image */}
      <div style={{ position: "relative", minHeight: 480, background: G50, opacity: iv ? 1 : 0, transition: "opacity .8s cubic-bezier(.16,1,.3,1) .2s" }}>
        <img src={cld("https://res.cloudinary.com/fgf58lgk/image/upload/v1785656397/IMG_2810_z1f0ta.jpg", 1200)} loading="lazy" decoding="async" alt="A lesson at Creators DigiTech School" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", display: "block" }} onError={e => e.target.style.display = "none"} />
      </div>
    </section>
  );
}

function Curriculum() {
  const [ref, iv] = useInView();
  const [imgErr, setImgErr] = useState(false);
  return (
    <section style={{ background: WHITE, padding: "clamp(55px,8.3vw,100px) clamp(20px,3.3vw,40px)" }}>
      <div ref={ref} style={{ maxWidth: 1400, margin: "0 auto" }}>
        <div style={{ maxWidth: 700, marginBottom: 40 }}>
          <span style={{ fontFamily: BODY, fontSize: 13, fontWeight: 700, color: GOLD, letterSpacing: 3, textTransform: "uppercase" }}>THE CURRICULUM</span>
          <h2 style={{ fontFamily: HEADING, fontSize: "clamp(28px,3.5vw,40px)", color: BLUE, marginTop: 12, marginBottom: 16, lineHeight: 1.2 }}>Everything a strong student needs — <span className="shimmer-text">and more.</span></h2>
          <p style={{ fontFamily: BODY, fontSize: 16, color: G600, lineHeight: 1.8 }}>We follow the 2025 reviewed NERDC curriculum, enhanced with Cambridge-informed instructional depth. Every core subject is covered in full. But Creators DigiTech students also leave with something most Nigerian school leavers don't have — real technical skills, real communication ability, and real business experience.</p>
        </div>

        {/* Photo banner */}
        <div style={{ borderRadius: 16, overflow: "hidden", aspectRatio: "1448 / 1086", position: "relative", background: G50, opacity: iv ? 1 : 0, transform: iv ? "translateY(0)" : "translateY(20px)", transition: "all .7s cubic-bezier(.16,1,.3,1)" }}>
          {!imgErr
            ? <img src={cld("https://res.cloudinary.com/fgf58lgk/image/upload/v1785656367/ChatGPT_Image_Aug_1_2026_06_55_43_PM_atwdub.png", 1600)} loading="lazy" decoding="async" alt="Technology lab at Creators DigiTech School" onError={() => setImgErr(true)} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
            : null
          }
        </div>
      </div>
    </section>
  );
}

function TechSplit() {
  const [ref, iv] = useInView();
  return (
    <section ref={ref} style={{ display: "grid", gridTemplateColumns: "1.3fr 1fr", minHeight: 560 }} className="stGrid">
      {/* Left — full-bleed image */}
      <div style={{ position: "relative", minHeight: 480, background: G50, opacity: iv ? 1 : 0, transition: "opacity .8s cubic-bezier(.16,1,.3,1)" }}>
        <img src={cld("https://res.cloudinary.com/fgf58lgk/image/upload/v1785656381/ChatGPT_Image_Aug_1_2026_02_12_16_PM_m8gqkb.png", 1200)} loading="lazy" decoding="async" alt="Technology and vocational sessions" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", display: "block" }} onError={e => e.target.style.display = "none"} />
      </div>
      {/* Right — text */}
      <div style={{ padding: "clamp(48px,15vh,128px) clamp(24px,8vw,72px)", display: "flex", flexDirection: "column", justifyContent: "center", background: WHITE, opacity: iv ? 1 : 0, transform: iv ? "translateX(0)" : "translateX(30px)", transition: "all .8s cubic-bezier(.16,1,.3,1) .2s" }}>
        <span style={{ fontFamily: BODY, fontSize: 13, fontWeight: 700, color: GOLD, letterSpacing: 3, textTransform: "uppercase" }}>TECHNOLOGY & VOCATIONAL</span>
        <h2 style={{ fontFamily: HEADING, fontSize: "clamp(28px,3.5vw,40px)", color: BLUE, marginTop: 12, marginBottom: 24, lineHeight: 1.2 }}>Built with real hands. <span className="shimmer-text">Proved with real work.</span></h2>
        <div style={{ fontFamily: BODY, fontSize: 16, color: G600, lineHeight: 1.85 }}>
          <p style={{ marginBottom: 20 }}>Coding, electronics, and robotics are compulsory for every student from JSS1. Not as optional enrichment — as a core discipline, taught to mastery before the next level begins.</p>
          <p>Alongside technology, every student chooses a vocational pathway — Furniture Design or Fashion Design — and works in it every week until they can produce finished, presentable work they are proud to show.</p>
        </div>
      </div>
    </section>
  );
}

const schedule = [
  { time: "7:30am – 8:30am", title: "Morning Devotion, Character Formation & Assembly", color: "#7c3aed" },
  { time: "8:30am – 2:00pm", title: "Protected Academic Sessions", note: "7 periods × 45 minutes", color: BLUE },
  { time: "2:00pm – 2:15pm", title: "Break & Transition", color: "#94a3b8" },
  { time: "2:15pm – 4:00pm", title: "STEM, Applied Design, Leadership & Enterprise Sessions", color: GOLD },
];

function ScheduleRow({ s, index, iv, last }) {
  return (
    <div
      className="schedRow"
      style={{
        display: "grid", gridTemplateColumns: "220px 1fr", gap: 24, alignItems: "center",
        padding: "24px 28px",
        borderBottom: last ? "none" : `1px solid ${G100}`,
        opacity: iv ? 1 : 0,
        transform: iv ? "translateX(0)" : "translateX(-16px)",
        transition: `all .5s cubic-bezier(.16,1,.3,1) ${index * .08}s`,
        cursor: "default",
      }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <span style={{ width: 4, height: 28, borderRadius: 2, background: s.color, flexShrink: 0 }} />
        <span style={{ fontFamily: BODY, fontSize: 15, fontWeight: 700, color: BLUE, letterSpacing: .3 }}>{s.time}</span>
      </div>
      <div>
        <div style={{ fontFamily: BODY, fontSize: 16, color: G600, lineHeight: 1.6 }}>{s.title}</div>
        {s.note && <div style={{ fontFamily: BODY, fontSize: 13, color: GOLD, fontWeight: 700, marginTop: 4, letterSpacing: .5 }}>{s.note}</div>}
      </div>
    </div>
  );
}

function SchoolDay() {
  const [ref, iv] = useInView();
  return (
    <section style={{ background: G50, padding: "clamp(55px,8.3vw,100px) clamp(20px,3.3vw,40px)" }}>
      <div ref={ref} style={{ maxWidth: 1400, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <span style={{ fontFamily: BODY, fontSize: 13, fontWeight: 700, color: GOLD, letterSpacing: 3, textTransform: "uppercase" }}>THE SCHOOL DAY</span>
          <h2 style={{ fontFamily: HEADING, fontSize: "clamp(28px,3.5vw,40px)", color: BLUE, marginTop: 12, marginBottom: 16 }}>Structured. Purposeful. <span className="shimmer-text">No wasted hours.</span></h2>
          <p style={{ fontFamily: BODY, fontSize: 16, color: G600, maxWidth: 640, margin: "0 auto" }}>Academic hours are fully protected. STEM and enterprise sessions run every afternoon. This extended day model is one of our key differentiators.</p>
        </div>
        <div style={{ maxWidth: 900, margin: "0 auto", background: WHITE, borderRadius: 20, border: `1px solid ${G100}`, overflow: "hidden", boxShadow: "0 2px 16px rgba(0,0,0,.04)" }}>
          {schedule.map((s, i) => <ScheduleRow key={i} s={s} index={i} iv={iv} last={i === schedule.length - 1} />)}
        </div>
      </div>
    </section>
  );
}

const outcomes = [
  "Strong mastery of all NERDC-required academic subjects",
  "Ability to write structured, independent code",
  "Foundational electronics and engineering understanding",
  "Digital fluency: Microsoft tools, Google Workspace, Canva, Adobe and AI tools",
  "Functional competence in Mandarin",
  "Practical competence in Furniture or Fashion Design",
  "Ability to identify a problem and propose a structured solution",
  "Confidence to present ideas publicly",
  "Functional competence in at least one musical instrument",
  "Demonstrated Christian character and disciplined conduct",
];

function OutcomeItem({ text, index, iv }) {
  return (
    <div
      style={{
        display: "flex", gap: 14, alignItems: "flex-start",
        padding: "18px 20px",
        opacity: iv ? 1 : 0,
        transform: iv ? "translateY(0)" : "translateY(16px)",
        transition: `all .45s cubic-bezier(.16,1,.3,1) ${index * .05}s`,
        cursor: "default",
      }}>
      <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={GOLD} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, marginTop: 2 }}><path d="M20 6 9 17l-5-5"/></svg>
      <span style={{ fontFamily: BODY, fontSize: 16, color: G600, lineHeight: 1.65 }}>{text}</span>
    </div>
  );
}

function Outcomes() {
  const [ref, iv] = useInView();
  return (
    <section style={{ background: G50, padding: "0 clamp(20px,3.3vw,40px) clamp(55px,8.3vw,100px)" }}>
      <div ref={ref} style={{ maxWidth: 1400, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 48 }}>
          <span style={{ fontFamily: BODY, fontSize: 13, fontWeight: 700, color: GOLD, letterSpacing: 3, textTransform: "uppercase" }}>BY JSS3 (YEAR 9)</span>
          <h2 style={{ fontFamily: HEADING, fontSize: "clamp(28px,3.5vw,42px)", color: BLUE, marginTop: 12, marginBottom: 16 }}>What your child will <span className="shimmer-text">graduate with.</span></h2>
          <p style={{ fontFamily: BODY, fontSize: 16, color: G600, maxWidth: 620, margin: "0 auto" }}>Not a list of aspirations. A list of things every Creators DigiTech student will be able to demonstrate.</p>
        </div>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }} className="outGrid">
          {outcomes.map((o, i) => <OutcomeItem key={i} text={o} index={i} iv={iv} />)}
        </div>
      </div>
    </section>
  );
}

export default function Academics() {
  return (<>
    <PageHero
      breadcrumb="Academics"
      title="Your child will understand."
      titleAccent="Not just pass."
      subtitle="Every subject. Every lesson. Every day — your child must be able to explain what they learned, not just repeat it."
      minHeight="100vh"
      bgImage="https://res.cloudinary.com/fgf58lgk/image/upload/v1785656368/ChatGPT_Image_Aug_1_2026_05_15_53_PM_itfdyz.png"
    />
    <Standard />
    <ClassroomSplit />
    <Curriculum />
    <TechSplit />
    <SchoolDay />
    <Outcomes />
    <CtaStrip heading="Want to see this" accent="in action?" subtitle="Book a school visit and see how a Creators DigiTech lesson feels different." buttonText="Book a School Visit" buttonTo="/contact" />
  </>);
}
