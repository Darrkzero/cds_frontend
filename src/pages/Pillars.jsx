import { useState } from "react";
import { useInView } from "../hooks/useAnimations";
import { BLUE, BLUE_D, GOLD, WHITE, G50, G100, G600, HEADING, BODY } from "../constants/theme";
import PageHero from "../components/PageHero";
import CtaStrip from "../components/CtaStrip";

const pillarsContent = [
  {
    num: "01",
    img: "https://res.cloudinary.com/fgf58lgk/image/upload/v1785844084/ChatGPT_Image_Aug_4_2026_12_18_20_PM_t06eau.png",
    color: "#2563eb",
    title: "ACADEMIC EXCELLENCE",
    subtitle: "Your child will understand. Not just pass.",
    body: "Every academic subject is taught at genuine international depth. Not drill. Not memorisation. Actual understanding — the kind that means your child can explain what they learned, apply it to real life, and reason about why it matters.",
    detail: "WAEC-ready from Day 1. Presented and assessed formally every term. And every lesson closes with your child producing proof of understanding — not just sitting quietly and hoping.",
  },
  {
    num: "02",
    img: "https://res.cloudinary.com/fgf58lgk/image/upload/v1785848762/ChatGPT_Image_Aug_4_2026_02_03_53_PM_e1chc7.png",
    color: "#7c3aed",
    title: "CHRISTIAN VALUE",
    subtitle: "The foundation before everything else.",
    body: "Every morning begins with Devotion — not as a school ritual, but as a genuine act of worship. Bible engagement, prayer, and Christian reflection anchor your child's day before a single lesson begins. Fellowship every Wednesday deepens that foundation as a whole-school community.",
    detail: "We do not add faith to this school. We build this school on faith. Every subject, every standard, every relationship in this building is shaped by Christian character — integrity, humility, service, and truth.",
  },
  {
    num: "03",
    img: "https://res.cloudinary.com/fgf58lgk/image/upload/v1785656367/ChatGPT_Image_Aug_1_2026_06_55_43_PM_atwdub.png",
    imgPosition: "75% 15%",
    color: "#0891b2",
    title: "DIGITAL & TECHNOLOGY",
    subtitle: "The world runs on technology. Your child will too.",
    body: "Coding, electronics, robotics, and Mandarin — compulsory for every student. No opt-outs. Because the economy your child will graduate into does not offer opt-outs either.",
    detail: "Technology is not a club or an extra here. It is a core discipline, taught to a mastery standard, from the very first term.",
  },
  {
    num: "04",
    img: "https://res.cloudinary.com/fgf58lgk/image/upload/v1785656380/ChatGPT_Image_Aug_1_2026_02_43_36_PM_fdvbka.png",
    color: "#c2410c",
    title: "CREATIVE & VOCATIONAL",
    subtitle: "Real skill. Real hands. Real results.",
    body: "Your child will choose a skill pathway — Furniture Design, Fashion Design or one of the approved NERDC vocations — and they will build real things with their hands. Not mock-ups. Not mood boards. Finished, functional work they are proud to show.",
    detail: "This pillar teaches what no textbook can — discipline, patience, precision, and the quiet confidence of someone who knows they can make something from nothing.",
  },
  {
    num: "05",
    img: "https://res.cloudinary.com/fgf58lgk/image/upload/v1785868209/ChatGPT_Image_Aug_4_2026_07_26_26_PM_xangh4.png",
    color: "#16a34a",
    title: "ENTERPRISE",
    subtitle: "Real ideas. Real practice. Real confidence.",
    body: "From JSS3, every student takes part in a hands-on enterprise programme — developing a simple business idea, learning basic money and budgeting skills, and pitching their ideas to their classmates and teachers. They learn to plan, adjust, and try again.",
    detail: "Enterprise at this school is not a theory class. It is a skill built over six years — so that by graduation, every student can think like a problem-solver and speak with confidence about their ideas.",
  },
  {
    num: "06",
    img: "https://res.cloudinary.com/fgf58lgk/image/upload/v1785656367/ChatGPT_Image_Aug_1_2026_04_32_50_PM_wu8phm.png",
    color: "#BB8B1C",
    title: "LEADERSHIP & CHARACTER",
    subtitle: "We are not just raising students. We are raising leaders.",
    body: "Every Friday, from JSS1 to SS3, your child is in a dedicated Leadership and Enterprise session. They study 54 leaders — Nigerian, African, and global. They learn to speak in public with confidence.",
    detail: "Character is not taught in a special class here. It is the atmosphere. It is what staff model. It is what we celebrate. It is what we hold students to when no one is watching.",
  },
];

function PillarCard({ p, index }) {
  const [ref, iv] = useInView();
  const [imgErr, setImgErr] = useState(false);
  const isEven = index % 2 === 0;
  const bg = index % 4 < 2 ? WHITE : G50;

  const textPanel = (
    <div style={{ padding: "15vh 8vw", background: bg, display: "flex", flexDirection: "column", justifyContent: "center", opacity: iv ? 1 : 0, transform: iv ? "translateX(0)" : isEven ? "translateX(-30px)" : "translateX(30px)", transition: "all .8s cubic-bezier(.16,1,.3,1)" }}>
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
      {!imgErr && <img src={p.img} alt={p.title} onError={() => setImgErr(true)} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: p.imgPosition || "center", display: "block" }} />}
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
