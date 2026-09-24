import { useState } from "react";
import { useInView } from "../hooks/useAnimations";
import { BLUE, BLUE_D, GOLD, WHITE, G50, G100, G600, HEADING, BODY } from "../constants/theme";
import PageHero from "../components/PageHero";
import { cld } from "../utils/img";
import CtaStrip from "../components/CtaStrip";

const pillarsContent = [
  {
    num: "01",
    img: "https://res.cloudinary.com/fgf58lgk/image/upload/v1785844084/ChatGPT_Image_Aug_4_2026_12_18_20_PM_t06eau.png",
    color: "#2563eb",
    title: "ACADEMIC EXCELLENCE",
    subtitle: "Your child will understand. Not just pass.",
    body: "Strong mastery of all NERDC-required subjects, supported by Cambridge-informed methodology, structured assessment, research tasks and regular presentations. Your child will be WAEC-ready from Day 1.",
    detail: "Continuous assessment carries 40% of every term — classwork, quizzes, research, group tasks and presentations. The end-of-term examination carries the remaining 60%, testing content mastery, reasoning, application and communication.",
  },
  {
    num: "02",
    img: "https://res.cloudinary.com/fgf58lgk/image/upload/v1785656367/ChatGPT_Image_Aug_1_2026_06_55_43_PM_atwdub.png",
    imgPosition: "75% 15%",
    color: "#0891b2",
    title: "STEM & DIGITAL FLUENCY",
    subtitle: "The world runs on technology. Your child will too.",
    body: "Coding and electronics are compulsory for every student — not as extras, but as core disciplines. Every student also develops digital competence in productivity tools, design platforms and responsible AI usage.",
    detail: "By JSS3, every student can write structured, independent code, holds a foundational understanding of electronics and engineering, and works fluently across Microsoft tools, Google Workspace, Canva, Adobe and AI tools.",
  },
  {
    num: "03",
    img: "https://res.cloudinary.com/fgf58lgk/image/upload/v1785656380/ChatGPT_Image_Aug_1_2026_02_43_36_PM_fdvbka.png",
    color: "#c2410c",
    title: "APPLIED SKILL PATHWAYS",
    subtitle: "Real skill. Real hands. Real results.",
    body: "Students choose Furniture Design or Fashion Design and develop real, structured practical competence combined with enterprise thinking — understanding how skills become value.",
    detail: "Pathway work is judged the way real work is judged: practical project evaluation, design presentation, and cost awareness. Every student leaves with demonstrable competence in the pathway they chose.",
  },
  {
    num: "04",
    img: "https://res.cloudinary.com/fgf58lgk/image/upload/v1785868209/ChatGPT_Image_Aug_4_2026_07_26_26_PM_xangh4.png",
    color: "#16a34a",
    title: "ENTERPRISE & VALUE CREATION",
    subtitle: "Real ideas. Real practice. Real confidence.",
    body: "Students are trained to identify problems, design solutions and understand economic systems. Weekly entrepreneurship sessions use the Technovation methodology and structured case studies.",
    detail: "The outcome is measurable. Every graduate can identify a problem, propose a structured solution, and present that idea publicly with confidence — skills most adults never develop.",
  },
  {
    num: "05",
    img: "https://res.cloudinary.com/fgf58lgk/image/upload/v1785656367/ChatGPT_Image_Aug_1_2026_04_32_50_PM_wu8phm.png",
    color: "#BB8B1C",
    title: "LEADERSHIP, CREATIVITY & PERSONAL DEVELOPMENT",
    subtitle: "We are not just raising students. We are raising leaders.",
    body: "Students develop musical instrument competence, public speaking confidence, and collaboration skills — rounded individuals who can perform, present and lead.",
    detail: "Every student leaves with functional competence in at least one musical instrument and the confidence to stand in front of a room and present an idea — not just write one down.",
  },
  {
    num: "06",
    img: "https://res.cloudinary.com/fgf58lgk/image/upload/v1785848762/ChatGPT_Image_Aug_4_2026_02_03_53_PM_e1chc7.png",
    color: "#7c3aed",
    title: "CHRISTIAN CHARACTER FORMATION",
    subtitle: "The foundation before everything else.",
    body: "Daily devotion, structured Bible engagement and examinable CRS shape integrity, discipline and service-minded leadership. Faith is embedded, not decorative.",
    detail: "Every school day opens with Morning Devotion, Character Formation and Assembly — a full hour before the first academic period begins. We do not add faith to this school. We build this school on faith.",
  },
];

function PillarCard({ p, index }) {
  const [ref, iv] = useInView();
  const [imgErr, setImgErr] = useState(false);
  const isEven = index % 2 === 0;
  const bg = index % 4 < 2 ? WHITE : G50;

  const textPanel = (
    <div style={{ padding: "clamp(48px,15vh,128px) clamp(24px,8vw,72px)", background: bg, display: "flex", flexDirection: "column", justifyContent: "center", opacity: iv ? 1 : 0, transform: iv ? "translateX(0)" : isEven ? "translateX(-30px)" : "translateX(30px)", transition: "all .8s cubic-bezier(.16,1,.3,1)" }}>
      <div style={{ display: "inline-flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
        <span style={{ fontFamily: BODY, fontSize: 11, fontWeight: 700, letterSpacing: 2, textTransform: "uppercase", color: WHITE, background: p.color, padding: "4px 14px", borderRadius: 20 }}>Pillar {p.num}</span>
      </div>
      <h3 style={{ fontFamily: HEADING, fontSize: "clamp(22px,2.5vw,34px)", color: BLUE, marginBottom: 14, lineHeight: 1.2 }}>{p.title}</h3>
      <p style={{ fontFamily: BODY, fontSize: 16, color: GOLD, fontWeight: 600, marginBottom: 24, lineHeight: 1.6 }}>{p.subtitle}</p>
      <p style={{ fontFamily: BODY, fontSize: 15, color: G600, lineHeight: 1.85, marginBottom: 16 }}>{p.body}</p>
      <p style={{ fontFamily: BODY, fontSize: 15, color: G600, lineHeight: 1.85 }}>{p.detail}</p>
    </div>
  );

  const imagePanel = (
    <div style={{ position: "relative", minHeight: 500, background: G50, opacity: iv ? 1 : 0, transition: "opacity .8s cubic-bezier(.16,1,.3,1) .15s" }}>
      {!imgErr && <img src={cld(p.img, 1200)} loading="lazy" decoding="async" alt={p.title} onError={() => setImgErr(true)} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: p.imgPosition || "center", display: "block" }} />}
      {imgErr && (
        <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 8, border: `2px dashed ${G100}` }}>
          <div style={{ fontFamily: BODY, fontSize: 13, color: G600, fontWeight: 600 }}>{p.title}</div>
          <div style={{ fontFamily: BODY, fontSize: 12, color: "#aaa" }}>Add image at {p.img}</div>
        </div>
      )}
      <div style={{ position: "absolute", top: 24, ...(isEven ? { right: 24 } : { left: 24 }), fontFamily: BODY, fontSize: 80, fontWeight: 700, color: "rgba(255,255,255,.15)", lineHeight: 1, pointerEvents: "none" }}>{p.num}</div>
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 4, background: `linear-gradient(90deg,${p.color},${GOLD})` }} />
    </div>
  );

  return (
    <section ref={ref} style={{ display: "grid", gridTemplateColumns: "1fr 1fr", minHeight: 500 }} className="pillarCard">
      {isEven ? <>{textPanel}{imagePanel}</> : <>{imagePanel}{textPanel}</>}
    </section>
  );
}


export default function PillarsPage() {
  return (
    <>
      <PageHero
        breadcrumb="Our Six Pillars"
        title="Six pillars."
        titleAccent="One purpose."
        subtitle="At Creators DigiTech School, every decision — every subject, every session, every morning — is shaped by six non-negotiable pillars."
        light
      />
      {pillarsContent.map((p, i) => (
        <PillarCard key={i} p={p} index={i} />
      ))}
      <CtaStrip
        heading="Ready to see these pillars"
        accent="in action?"
        subtitle="Book a school visit. Come and see what a day at Creators DigiTech School actually looks like."
        buttonText="Book a School Visit"
        buttonTo="/contact"
      />
    </>
  );
}
