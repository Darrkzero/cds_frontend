import { useState } from "react";
import { useInView } from "../hooks/useAnimations";
import { BLUE, BLUE_D, GOLD, WHITE, G50, G100, G600, HEADING, BODY } from "../constants/theme";
import PageHero from "../components/PageHero";
import CtaStrip from "../components/CtaStrip";

const tracks = [
  {
    img: "/images/academics-card-academic.jpg",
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
    img: "/images/academics-card-coding.jpg",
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
    img: "/images/academics-card-vocational.jpg",
    imgAlt: "Vocational and creative work",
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
      <div style={{ height: 190, position: "relative", background: G100 }}>
        {!imgErr
          ? <img src={t.img} alt={t.imgAlt} onError={() => setImgErr(true)} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
          : (
            <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 6, border: `2px dashed ${G100}` }}>
              <div style={{ fontFamily: BODY, fontSize: 12, color: G600, fontWeight: 600 }}>{t.title}</div>
              <div style={{ fontFamily: BODY, fontSize: 11, color: "#aaa" }}>Add image at {t.img}</div>
            </div>
          )
        }
      </div>
      {/* card content */}
      <div style={{ padding: "28px 32px 36px" }}>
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
    <section style={{ background: WHITE, padding: "100px 40px" }}>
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
    <section ref={ref} style={{ display: "grid", gridTemplateColumns: "1fr 1fr", minHeight: 560 }} className="stGrid">
      {/* Left — text */}
      <div style={{ padding: "15vh 8vw", display: "flex", flexDirection: "column", justifyContent: "center", background: G50, opacity: iv ? 1 : 0, transform: iv ? "translateX(0)" : "translateX(-30px)", transition: "all .8s cubic-bezier(.16,1,.3,1)" }}>
        <span style={{ fontFamily: BODY, fontSize: 13, fontWeight: 700, color: GOLD, letterSpacing: 3, textTransform: "uppercase" }}>INSIDE THE CLASSROOM</span>
        <h2 style={{ fontFamily: HEADING, fontSize: "clamp(28px,3.5vw,40px)", color: BLUE, marginTop: 12, marginBottom: 24, lineHeight: 1.2 }}>A lesson here looks different.</h2>
        <div style={{ fontFamily: BODY, fontSize: 16, color: G600, lineHeight: 1.85 }}>
          <p style={{ marginBottom: 20 }}>No passive listening. No copying from the board. Every lesson at Creators DigiTech closes with the student producing proof — written, spoken, or built — that they understood what was taught.</p>
          <p>Small classes of 15 mean every student is seen, every lesson. There is nowhere to hide, and no reason to. The environment is structured, high-expectation, and genuinely supportive.</p>
        </div>
      </div>
      {/* Right — full-bleed image */}
      <div style={{ position: "relative", minHeight: 480, background: G50, opacity: iv ? 1 : 0, transition: "opacity .8s cubic-bezier(.16,1,.3,1) .2s" }}>
        <img src="/images/academics-classroom.jpg" alt="A lesson at Creators DigiTech School" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", display: "block" }} onError={e => e.target.style.display = "none"} />
        <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 8, border: `2px dashed ${G100}`, pointerEvents: "none" }}>
          <div style={{ fontFamily: BODY, fontSize: 13, color: G600, fontWeight: 600 }}>Classroom photo</div>
          <div style={{ fontFamily: BODY, fontSize: 12, color: "#aaa" }}>Place image at /public/images/academics-classroom.jpg</div>
        </div>
      </div>
    </section>
  );
}

function SubjectTag({ label }) {
  const [hov, setHov] = useState(false);
  return (
    <span
      onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{
        fontFamily: BODY, fontSize: 14, fontWeight: 500,
        color: hov ? WHITE : BLUE,
        background: hov ? BLUE : WHITE,
        border: `1px solid ${hov ? BLUE : G100}`,
        padding: "10px 20px", borderRadius: 50,
        transition: "all .25s cubic-bezier(.16,1,.3,1)",
        cursor: "default",
        boxShadow: hov ? "0 4px 16px rgba(26,35,90,.15)" : "none",
        transform: hov ? "translateY(-2px)" : "translateY(0)",
      }}>
      {label}
    </span>
  );
}

function Curriculum() {
  const [ref, iv] = useInView();
  const [imgErr, setImgErr] = useState(false);
  const subjects = ["Digital Technologies", "STEM Coding", "Electronics & Robotics", "Innovation Lab", "Furniture Design", "Fashion Design", "Music & Performing Arts", "Leadership & Enterprise"];
  return (
    <section style={{ background: WHITE, padding: "100px 40px" }}>
      <div ref={ref} style={{ maxWidth: 1400, margin: "0 auto" }}>
        <div style={{ maxWidth: 700, marginBottom: 40 }}>
          <span style={{ fontFamily: BODY, fontSize: 13, fontWeight: 700, color: GOLD, letterSpacing: 3, textTransform: "uppercase" }}>THE CURRICULUM</span>
          <h2 style={{ fontFamily: HEADING, fontSize: "clamp(28px,3.5vw,40px)", color: BLUE, marginTop: 12, marginBottom: 16, lineHeight: 1.2 }}>Everything a strong student needs — <span className="shimmer-text">and more.</span></h2>
          <p style={{ fontFamily: BODY, fontSize: 16, color: G600, lineHeight: 1.8 }}>All core subjects are covered. But Creators DigiTech students also leave with something most Nigerian school leavers don't have — real technical skills, real communication ability, and real business experience.</p>
        </div>

        {/* Photo banner */}
        <div style={{ borderRadius: 16, overflow: "hidden", height: 300, marginBottom: 40, position: "relative", background: G50, opacity: iv ? 1 : 0, transform: iv ? "translateY(0)" : "translateY(20px)", transition: "all .7s cubic-bezier(.16,1,.3,1)" }}>
          {!imgErr
            ? <img src="/images/academics-lab.jpg" alt="Technology lab at Creators DigiTech School" onError={() => setImgErr(true)} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
            : null
          }
          <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 8, border: `2px dashed ${G100}`, pointerEvents: "none", opacity: imgErr ? 1 : 0 }}>
            <div style={{ fontFamily: BODY, fontSize: 13, color: G600, fontWeight: 600 }}>Lab / technology photo</div>
            <div style={{ fontFamily: BODY, fontSize: 12, color: "#aaa" }}>Place image at /public/images/academics-lab.jpg</div>
          </div>
        </div>

        <div style={{ opacity: iv ? 1 : 0, transform: iv ? "translateY(0)" : "translateY(20px)", transition: "all .6s .15s" }}>
          <div style={{ fontFamily: BODY, fontSize: 12, fontWeight: 700, color: GOLD, letterSpacing: 2, marginBottom: 16 }}>TECHNOLOGY & APPLIED PROGRAMME</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
            {subjects.map((s, i) => <SubjectTag key={i} label={s} />)}
          </div>
        </div>
      </div>
    </section>
  );
}

function TechSplit() {
  const [ref, iv] = useInView();
  return (
    <section ref={ref} style={{ display: "grid", gridTemplateColumns: "1fr 1fr", minHeight: 560 }} className="stGrid">
      {/* Left — full-bleed image */}
      <div style={{ position: "relative", minHeight: 480, background: G50, opacity: iv ? 1 : 0, transition: "opacity .8s cubic-bezier(.16,1,.3,1)" }}>
        <img src="/images/academics-tech.jpg" alt="Technology and vocational sessions" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", display: "block" }} onError={e => e.target.style.display = "none"} />
        <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 8, border: `2px dashed ${G100}`, pointerEvents: "none" }}>
          <div style={{ fontFamily: BODY, fontSize: 13, color: G600, fontWeight: 600 }}>Tech / vocational session photo</div>
          <div style={{ fontFamily: BODY, fontSize: 12, color: "#aaa" }}>Place image at /public/images/academics-tech.jpg</div>
        </div>
      </div>
      {/* Right — text */}
      <div style={{ padding: "15vh 8vw", display: "flex", flexDirection: "column", justifyContent: "center", background: WHITE, opacity: iv ? 1 : 0, transform: iv ? "translateX(0)" : "translateX(30px)", transition: "all .8s cubic-bezier(.16,1,.3,1) .2s" }}>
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

const days = [
  { label: "MON–THU", title: "Full Day", desc: "Morning Devotion. Academic sessions from 8:15am. Two supervised breaks. Applied technology and vocational sessions in the afternoon. School closes at 4:30pm.", color: BLUE },
  { label: "WEDNESDAY", title: "Fellowship + Sports", desc: "Academic morning as usual. Whole-school Fellowship at 12:40pm. Sports Activity for all students in the afternoon. Faith and physical wellbeing — in one day.", color: "#7c3aed" },
  { label: "FRIDAY", title: "Enrichment & Leadership", desc: "Two academic periods, then Leadership & Enterprise, independent project work, Music & Performing Arts, and a weekly closing assembly. School closes at 2:30pm.", color: GOLD },
];

function DayCard({ d, index, iv }) {
  const [hov, setHov] = useState(false);
  return (
    <div
      onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{
        background: hov ? BLUE : G50,
        borderRadius: 20, padding: "44px 36px",
        border: `1px solid ${hov ? BLUE : G100}`,
        opacity: iv ? 1 : 0,
        transform: iv ? (hov ? "translateY(-6px)" : "translateY(0)") : "translateY(25px)",
        transition: `all .45s cubic-bezier(.16,1,.3,1) ${index * .12}s`,
        position: "relative", overflow: "hidden", cursor: "default",
        boxShadow: hov ? "0 20px 60px rgba(26,35,90,.18)" : "none",
      }}>
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 4, background: d.color, transform: hov ? "scaleX(1)" : "scaleX(.4)", transformOrigin: "left", transition: "transform .4s ease" }} />
      <div style={{ fontFamily: BODY, fontSize: 13, fontWeight: 700, color: hov ? GOLD : d.color, letterSpacing: 2, marginBottom: 10, transition: "color .3s" }}>{d.label}</div>
      <h3 style={{ fontFamily: HEADING, fontSize: 24, color: hov ? WHITE : BLUE, marginBottom: 16, transition: "color .3s" }}>{d.title}</h3>
      <p style={{ fontFamily: BODY, fontSize: 16, color: hov ? "rgba(255,255,255,.8)" : G600, lineHeight: 1.75, transition: "color .3s" }}>{d.desc}</p>
    </div>
  );
}

function SchoolDay() {
  const [ref, iv] = useInView();
  return (
    <section style={{ background: G50, padding: "100px 40px" }}>
      <div ref={ref} style={{ maxWidth: 1400, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <span style={{ fontFamily: BODY, fontSize: 13, fontWeight: 700, color: GOLD, letterSpacing: 3, textTransform: "uppercase" }}>THE SCHOOL DAY</span>
          <h2 style={{ fontFamily: HEADING, fontSize: "clamp(28px,3.5vw,40px)", color: BLUE, marginTop: 12, marginBottom: 16 }}>Structured. Purposeful. <span className="shimmer-text">No wasted hours.</span></h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 28 }} className="sdGrid">
          {days.map((d, i) => <DayCard key={i} d={d} index={i} iv={iv} />)}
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
      bgImage="/images/academics-hero.jpg"
    />
    <Standard />
    <ClassroomSplit />
    <Curriculum />
    <TechSplit />
    <SchoolDay />
    <CtaStrip heading="Want to see this" accent="in action?" subtitle="Book a school visit and see how a Creators DigiTech lesson feels different." buttonText="Book a School Visit" buttonTo="/contact" />
  </>);
}
