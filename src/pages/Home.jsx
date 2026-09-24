import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useInView, useStaggerInView, useCounter, useTypewriter, useTilt } from "../hooks/useAnimations";
import { BLUE, BLUE_L, BLUE_D, BLUE_DD, GOLD, GOLD_L, GOLD_P, WHITE, G50, G100, G400, G600, HEADING, BODY } from "../constants/theme";
import logo from "../assets/logo.jpeg";
import { cld } from "../utils/img";

function HeroImg() {
  const [err, setErr] = useState(false);
  if (err) return (
    <div style={{ width:"100%", height:"100%", minHeight:"100vh", borderRadius:20, background:"rgba(255,255,255,.05)", border:"1px solid rgba(255,255,255,.08)", display:"flex", alignItems:"center", justifyContent:"center" }}>
      <div style={{ width:80, height:80, borderRadius:"50%", background:"rgba(255,255,255,.08)" }} />
    </div>
  );
  return <img src={cld("https://res.cloudinary.com/fgf58lgk/image/upload/v1785656394/ChatGPT_Image_Aug_2_2026_08_29_03_AM_lwu40p.png", 1200)} alt="Creators DigiTech School" onError={() => setErr(true)} style={{ width:"100%", height:"100%", minHeight:480, objectFit:"cover", objectPosition:"center", borderRadius:20, display:"block" }} />;
}

function Hero() {
  const [ref, iv] = useInView(0.1);
  const tilt = useTilt(7);
  const word = useTypewriter(["thinks", "builds", "leads", "creates"], { typeSpeed: 95, deleteSpeed: 45, pause: 1700 });

  // staggered reveal helper — children animate in one after another
  const reveal = (delay) => ({
    opacity: iv ? 1 : 0,
    transform: iv ? "translateY(0)" : "translateY(40px)",
    transition: `all .9s cubic-bezier(.16,1,.3,1) ${delay}s`,
  });

  return (
    <section ref={ref} style={{ position:"relative", minHeight:"calc(100vh - 120px)", maxHeight:960, background:`linear-gradient(135deg,${BLUE},${BLUE_D} 50%,${BLUE_DD})`, backgroundSize:"200% 200%", display:"flex", alignItems:"center", overflow:"hidden" }} className="anim-grad-bg">
      <img src={cld("https://res.cloudinary.com/fgf58lgk/image/upload/v1785656394/ChatGPT_Image_Aug_2_2026_08_29_03_AM_lwu40p.png", 1920)} alt="Creators DigiTech School" fetchPriority="high" decoding="async" style={{ position:"absolute", inset:0, width:"100%", height:"100%", objectFit:"cover", objectPosition:"center", zIndex:0 }} />

      {/* darkening overlay — light, even tint with a soft top vignette so copy stays legible without hiding the photo */}
      <div style={{ position:"absolute", inset:0, background:"linear-gradient(90deg,rgba(7,16,48,.66) 0%,rgba(7,16,48,.50) 38%,rgba(7,16,48,.12) 68%,rgba(255,255,255,.05) 100%)", zIndex:1 }} />

      {/* drifting brand gradient overlay */}
      <div className="anim-float-slow" style={{ position:"absolute", inset:0, animation:"gradientDrift 18s ease infinite", background:`linear-gradient(135deg,${BLUE},${BLUE_D} 50%,${BLUE_DD})`, backgroundSize:"200% 200%", opacity:.15, mixBlendMode:"multiply", zIndex:0 }} />

      {/* floating gold glow orbs */}
      <div className="anim-float" style={{ position:"absolute", top:"-10%", right:"8%", width:420, height:420, borderRadius:"50%", background:"radial-gradient(circle,rgba(187,139,28,.18),transparent 70%)", filter:"blur(8px)", zIndex:0 }} />
      <div className="anim-float-slow" style={{ position:"absolute", bottom:"-15%", left:"-5%", width:480, height:480, borderRadius:"50%", background:"radial-gradient(circle,rgba(36,58,142,.45),transparent 70%)", filter:"blur(10px)", zIndex:0 }} />

      {/* subtle grid texture */}
      <div style={{ position:"absolute", inset:0, opacity:.03, backgroundImage:"linear-gradient(rgba(255,255,255,.1) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.1) 1px,transparent 1px)", backgroundSize:"60px 60px", zIndex:1 }} />

      {/* animated gold accent bar with travelling sheen */}
      <div style={{ position:"absolute", left:0, top:"15%", width:4, height:"70%", background:`linear-gradient(180deg,transparent,${GOLD},transparent)`, overflow:"hidden", zIndex:1 }}>
        <div style={{ position:"absolute", left:0, right:0, height:"40%", background:"linear-gradient(180deg,transparent,rgba(245,230,200,.9),transparent)", animation:"sheen 3.5s ease-in-out infinite" }} />
      </div>

      <div style={{ maxWidth:1920, margin:"0 auto", padding:"clamp(33px,5.0vw,60px) clamp(20px,3.3vw,40px)", width:"100%", position:"relative", zIndex:2, display:"grid", gridTemplateColumns:"1fr 1fr", gap:60, alignItems:"center" }} className="hGrid">

        {/* Left — copy */}
        <div>
          <span style={{ ...reveal(0), display:"block", fontFamily:BODY, fontSize:13, fontWeight:800, color:"#F2A11A", letterSpacing:4, textTransform:"uppercase", marginBottom:28 }}>WELCOME TO CREATORS DIGITECH SCHOOL</span>

          <h1 style={{ ...reveal(.1), fontFamily:HEADING, fontSize:"clamp(34px,4vw,52px)", fontWeight:700, color:WHITE, lineHeight:1.15, marginBottom:24 }}>
            A nurturing, innovative <span className="shimmer-text" style={{ display:"block" }}>Christian school</span>
            where every student{" "}
            <span style={{ color:GOLD, display:"inline-flex", alignItems:"baseline", minWidth:160 }}>
              {word}<span className="type-caret">&nbsp;</span>
            </span>
          </h1>

          <p style={{ ...reveal(.25), fontFamily:BODY, fontSize:17, fontWeight:700, color:"rgba(255,255,255,.96)", lineHeight:1.7, marginBottom:40, maxWidth:540 }}>Cambridge-informed academics, compulsory coding, real skill-building, and a 6-year Leadership & Enterprise programme — in the heart of Port Harcourt.</p>

          <div style={{ ...reveal(.4), display:"flex", gap:16, flexWrap:"wrap" }}>
            <Link to="/admissions" className="btn-shine lift" style={{ fontFamily:BODY, fontWeight:700, fontSize:14, background:GOLD, color:WHITE, padding:"16px clamp(20px,3.0vw,36px)", borderRadius:8, textDecoration:"none", letterSpacing:.5, border:`2px solid ${GOLD}`, boxShadow:"0 8px 24px rgba(187,139,28,.35)" }}>Apply for Admission →</Link>
            <Link to="/about" className="lift" style={{ fontFamily:BODY, fontWeight:600, fontSize:14, background:"transparent", color:WHITE, padding:"16px clamp(20px,3.0vw,36px)", borderRadius:8, textDecoration:"none", border:"2px solid rgba(255,255,255,.25)", transition:"all .3s" }}>Discover the School</Link>
          </div>
        </div>

        {/* Right — school image with 3D tilt + glow */}
        

      </div>

      {/* scroll cue */}
      <div style={{ position:"absolute", bottom:28, left:"50%", transform:"translateX(-50%)", zIndex:3, display:"flex", flexDirection:"column", alignItems:"center", gap:8, opacity:iv?1:0, transition:"opacity 1s .8s" }}>
        <span style={{ fontFamily:BODY, fontSize:11, color:"rgba(255,255,255,.5)", letterSpacing:2, textTransform:"uppercase" }}>Scroll</span>
        <div style={{ width:24, height:38, borderRadius:14, border:"2px solid rgba(255,255,255,.3)", display:"flex", justifyContent:"center", paddingTop:6 }}>
          <div style={{ width:4, height:8, borderRadius:2, background:GOLD, animation:"scrollBob 1.6s ease-in-out infinite" }} />
        </div>
      </div>
    </section>
  );
}

const pillarsData = [
  { img:"https://res.cloudinary.com/fgf58lgk/image/upload/v1785844084/ChatGPT_Image_Aug_4_2026_12_18_20_PM_t06eau.png",  title:"Academic Excellence",     desc:"NERDC mastery with Cambridge-informed methodology. Structured assessment, research tasks, and regular presentations.", c:"#2563eb" },
  { img:"https://res.cloudinary.com/fgf58lgk/image/upload/v1785656367/ChatGPT_Image_Aug_1_2026_06_55_43_PM_atwdub.png",   title:"STEM & Digital Fluency",   desc:"Compulsory coding and electronics, plus digital competence in productivity tools, design platforms and responsible AI.", c:"#0891b2", imgPosition:"75% 25%" },
  { img:"https://res.cloudinary.com/fgf58lgk/image/upload/v1785656380/ChatGPT_Image_Aug_1_2026_02_43_36_PM_fdvbka.png",  title:"Applied Skill Pathways",   desc:"Furniture or Fashion Design — real practical competence, combined with the enterprise thinking that turns skill into value.", c:"#c2410c" },
  { img:"https://res.cloudinary.com/fgf58lgk/image/upload/v1785868209/ChatGPT_Image_Aug_4_2026_07_26_26_PM_xangh4.png",title:"Enterprise & Value Creation", desc:"Identify problems, design solutions, understand economic systems. Weekly sessions using the Technovation methodology.", c:"#16a34a" },
  { img:"https://res.cloudinary.com/fgf58lgk/image/upload/v1785656367/ChatGPT_Image_Aug_1_2026_04_32_50_PM_wu8phm.png",title:"Leadership, Creativity & Personal Development", desc:"Musical instrument competence, public speaking confidence, and collaboration — students who can perform, present and lead.", c:GOLD },
  { img:"https://res.cloudinary.com/fgf58lgk/image/upload/v1785848762/ChatGPT_Image_Aug_4_2026_02_03_53_PM_e1chc7.png", title:"Christian Character Formation", desc:"Daily devotion, structured Bible engagement, and examinable CRS. Faith is embedded, not decorative.", c:"#7c3aed" },
];

function PillarImg({ src, alt, color, position }) {
  const [err, setErr] = useState(false);
  if (err) return (
    <div style={{ width:"100%", height:230, background:`${color}18`, display:"flex", alignItems:"center", justifyContent:"center", marginBottom:0 }}>
      <div style={{ width:56, height:56, borderRadius:"50%", background:color, opacity:.25 }} />
    </div>
  );
  return <img src={cld(src, 800)} loading="lazy" decoding="async" alt={alt} onError={() => setErr(true)} style={{ width:"100%", height:230, objectFit:"cover", objectPosition: position || "center", display:"block" }} />;
}

function PillarCard({ p, style }) {
  const [hov, setHov] = useState(false);
  return (
    // Outer element owns the one-time scroll reveal (slow blur→sharp fade-up).
    <Link to="/pillars" style={{ ...style, display: "flex", textDecoration: "none" }}>
      {/* Inner wrapper owns the hover interaction with its own snappy easing,
          so the lift never inherits the reveal's slow, staggered timing. */}
      <div
        onMouseEnter={() => setHov(true)}
        onMouseLeave={() => setHov(false)}
        style={{
          background: WHITE, borderRadius: 16,
          border: `1px solid ${hov ? p.c : G100}`,
          position: "relative", overflow: "hidden",
          flex: 1, minWidth: 0,
          display: "flex", flexDirection: "column",
          boxShadow: hov ? "0 22px 60px rgba(10,30,66,.14)" : "0 2px 8px rgba(0,0,0,.04)",
          transform: hov ? "translateY(-8px)" : "translateY(0)",
          transition: "transform .45s cubic-bezier(.16,1,.3,1), box-shadow .45s cubic-bezier(.16,1,.3,1), border-color .45s cubic-bezier(.16,1,.3,1)",
        }}
      >
        <div style={{ position: "relative", overflow: "hidden" }}>
          <div style={{ transform: hov ? "scale(1.05)" : "scale(1)", transition: "transform .7s cubic-bezier(.16,1,.3,1)" }}>
            <PillarImg src={p.img} alt={p.title} color={p.c} position={p.imgPosition} />
          </div>
          {/* gradient wash that fades in on hover */}
          <div style={{ position: "absolute", inset: 0, background: `linear-gradient(180deg,transparent 55%,${p.c}22)`, opacity: hov ? 1 : 0, transition: "opacity .45s ease", pointerEvents: "none" }} />
          {/* accent bar grows from left on hover */}
          <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 4, background: `linear-gradient(90deg,${p.c},${GOLD})`, transform: hov ? "scaleX(1)" : "scaleX(.35)", transformOrigin: "left", transition: "transform .5s cubic-bezier(.16,1,.3,1)" }} />
        </div>
        <div style={{ padding: "28px clamp(17px,2.3vw,28px) clamp(28px,2.7vw,32px)", flex: 1, display: "flex", flexDirection: "column" }}>
          <h3 style={{ fontFamily: HEADING, fontSize: 20, color: hov ? p.c : BLUE, marginBottom: 10, transition: "color .35s ease" }}>{p.title}</h3>
          <p style={{ fontFamily: BODY, fontSize: 14, color: G600, lineHeight: 1.7, marginBottom: 16 }}>{p.desc}</p>
          <span style={{ fontFamily: BODY, fontSize: 13, fontWeight: 700, color: p.c, letterSpacing: .5, display: "inline-flex", alignItems: "center", gap: 6, marginTop: "auto", alignSelf: "flex-start" }}>
            Learn more
            <span style={{ display: "inline-block", transform: hov ? "translateX(5px)" : "translateX(0)", transition: "transform .35s cubic-bezier(.16,1,.3,1)" }}>→</span>
          </span>
        </div>
      </div>
    </Link>
  );
}

function PillarsSection() {
  const [ref, , reveal] = useStaggerInView();
  return (
    <section style={{ background:G50, padding:"clamp(55px,8.3vw,100px) clamp(20px,3.3vw,40px)" }}>
      <div ref={ref} style={{ maxWidth:1400, margin:"0 auto" }}>
        <div style={{ textAlign:"center", marginBottom:64 }}>
          <span style={{ ...reveal(0), display:"inline-block", fontFamily:BODY, fontSize:13, fontWeight:700, color:GOLD, letterSpacing:3, textTransform:"uppercase" }}>OUR SIX PILLARS</span>
          <h2 style={{ ...reveal(1), fontFamily:HEADING, fontSize:"clamp(28px,3.5vw,42px)", color:BLUE, marginTop:12, marginBottom:16 }}>Six pillars. <span style={{ color:GOLD }}>One purpose.</span></h2>
          <p style={{ ...reveal(2), fontFamily:BODY, fontSize:16, color:G600, maxWidth:540, margin:"0 auto" }}>Everything your child needs to become who they were made to be.</p>
        </div>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(340px,1fr))", gridAutoRows:"1fr", gap:24 }} className="pGrid">
          {pillarsData.map((p,i) => (
            <PillarCard key={i} p={p} style={reveal(i + 3)} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Stats() {
  const [c1,r1]=useCounter(6);const [c2,r2]=useCounter(54);const [c3,r3]=useCounter(6);
  const data=[{ref:r1,c:c1,l:"Core Pillars",s:"forming every student"},{ref:r2,c:c2,l:"Global Leaders",s:"studied across 6 years"},{ref:r3,c:c3,sx:" yrs",l:"Leadership Arc",s:"formation programme"}];
  return (
    <section style={{ background:BLUE, padding:"clamp(40px,6.0vw,72px) clamp(20px,3.3vw,40px)", position:"relative", overflow:"hidden" }}>
      <div style={{ position:"absolute", inset:0, background:`linear-gradient(90deg,transparent,rgba(187,139,28,.05),transparent)` }} />
      <div style={{ maxWidth:1400, margin:"0 auto", display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:32, position:"relative" }} className="sGrid">
        {data.map((d,i) => <div key={i} ref={d.ref} style={{ textAlign:"center" }}><div style={{ fontFamily:HEADING, fontSize:"clamp(36px,4.5vw,52px)", fontWeight:700, color:GOLD }}>{d.c}{d.sx||""}</div><div style={{ fontFamily:BODY, fontSize:15, fontWeight:700, color:WHITE, marginTop:8 }}>{d.l}</div><div style={{ fontFamily:BODY, fontSize:13, color:"rgba(255,255,255,.5)", marginTop:4 }}>{d.s}</div></div>)}
      </div>
    </section>
  );
}

function DirectorWelcome() {
  const [ref, iv] = useInView(0.1);
  const [imgErr, setImgErr] = useState(false);
  return (
    <section style={{ background: WHITE, padding: "clamp(55px,8.3vw,100px) clamp(20px,3.3vw,40px)" }}>
      <div ref={ref} style={{ maxWidth: 1400, margin: "0 auto", display: "grid", gridTemplateColumns: "580px 1fr", gap: 72, alignItems: "start", opacity: iv ? 1 : 0, transform: iv ? "translateY(0)" : "translateY(30px)", transition: "all .9s cubic-bezier(.16,1,.3,1)" }} className="dwGrid">

        {/* Director photo */}
        <div style={{ position: "sticky", top: 132 }}>
          <div style={{ borderRadius: 20, overflow: "hidden", boxShadow: "0 32px 80px rgba(10,30,66,.16)", position: "relative" }}>
            {imgErr ? (
              <div style={{ width: "100%", aspectRatio: "4/5", background: `linear-gradient(160deg,${BLUE},${BLUE_D})`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 12 }}>
                <div style={{ width: 80, height: 80, borderRadius: "50%", background: "rgba(255,255,255,.12)" }} />
                <span style={{ fontFamily: BODY, fontSize: 13, color: "rgba(255,255,255,.4)" }}>Director photo</span>
              </div>
            ) : (
              <img src={cld("https://res.cloudinary.com/fgf58lgk/image/upload/v1790249482/copy_of_img-20260905-wa0003_yb6jds.jpg", 900)} loading="lazy" decoding="async" alt="The Director" onError={() => setImgErr(true)} style={{ width: "100%", aspectRatio: "4/5", objectFit: "cover", objectPosition: "top", display: "block" }} />
            )}
            <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, background: "linear-gradient(transparent, rgba(10,30,66,.88))", padding: "clamp(33px,5.0vw,60px) clamp(17px,2.3vw,28px) 28px" }}>
              <p style={{ fontFamily: BODY, fontSize: 16, fontStyle: "italic", color: WHITE, marginBottom: 4 }}>The Director</p>
              <p style={{ fontFamily: BODY, fontSize: 13, color: GOLD, letterSpacing: 1 }}>Creators DigiTech School</p>
            </div>
          </div>
        </div>

        {/* Content */}
        <div>
          <span style={{ fontFamily: BODY, fontSize: 13, fontWeight: 700, color: GOLD, letterSpacing: 3, textTransform: "uppercase" }}>WELCOME</span>
          <h2 style={{ fontFamily: HEADING, fontSize: "clamp(28px,3.5vw,42px)", color: BLUE, marginTop: 12, marginBottom: 28 }}>Welcome to Creators DigiTech School.</h2>

          <p style={{ fontFamily: BODY, fontSize: 16, color: G600, lineHeight: 1.85, marginBottom: 20 }}>At Creators DigiTech School, we believe that education is far more than a pathway to examination success. It is a journey of transformation — where young Nigerians discover who they are, what they can build, and who they are becoming.</p>
          <p style={{ fontFamily: BODY, fontSize: 16, color: G600, lineHeight: 1.85, marginBottom: 36 }}>Our school is built on six strategic pillars: Academic Excellence; STEM & Digital Fluency; Applied Skill Pathways; Enterprise & Value Creation; Leadership, Creativity & Personal Development; and Christian Character Formation. These are not words on a wall. They are the structural framework of how we operate — in every classroom, every session, every day.</p>

          <h3 style={{ fontFamily: HEADING, fontSize: 20, color: BLUE, marginBottom: 14 }}>A Different Kind of Academic Delivery.</h3>
          <p style={{ fontFamily: BODY, fontSize: 16, color: G600, lineHeight: 1.85, marginBottom: 36 }}>Our academic subjects are taught through Cambridge-informed methodology — connecting every topic to real life, requiring students to reason (not just recall), and closing every lesson with a structured written or oral response. Our technology and vocational subjects use Chinese mastery delivery — teacher demonstrates, student replicates exactly, drills until mastered, then innovates. No shortcuts.</p>

          <h3 style={{ fontFamily: HEADING, fontSize: 20, color: BLUE, marginBottom: 14 }}>Formation, Not Just Education.</h3>
          <p style={{ fontFamily: BODY, fontSize: 16, color: G600, lineHeight: 1.85, marginBottom: 20 }}>By the time a student graduates from Creators DigiTech School, they will have run a real micro-business, completed a professional internship in Port Harcourt, studied 54 leaders from across the world and Africa, and publicly defended a Capstone Project before an external panel. That is not a certificate. That is a person ready to build Nigeria.</p>
          <p style={{ fontFamily: BODY, fontSize: 16, color: G600, lineHeight: 1.85, marginBottom: 40 }}>We invite you to explore who we are, what we offer, and why this school exists. We believe your child deserves more than an ordinary school.</p>

          <div style={{ marginBottom: 40 }}>
            <Link to="/about" style={{ fontFamily: BODY, fontWeight: 700, fontSize: 14, color: BLUE, textDecoration: "none", borderBottom: `2px solid ${GOLD}`, paddingBottom: 3, letterSpacing: .3 }}>Read more about the school →</Link>
          </div>
          <div>
            <p style={{ fontFamily: BODY, fontSize: 16, fontStyle: "italic", color: BLUE, marginBottom: 4 }}>The Director, Creators DigiTech School</p>
            <p style={{ fontFamily: BODY, fontSize: 13, color: G400 }}>Port Harcourt, Rivers State · Est. 2026</p>
          </div>
        </div>

      </div>
    </section>
  );
}

function TeachImg() {
  const [err, setErr] = useState(false);
  if (err) return (
    <div style={{ width:"100%", aspectRatio:"4/3", borderRadius:20, background:`linear-gradient(135deg,${BLUE},${BLUE_D})`, display:"flex", alignItems:"center", justifyContent:"center" }}>
      <div style={{ width:72, height:72, borderRadius:"50%", background:"rgba(255,255,255,.1)" }} />
    </div>
  );
  return <img src={cld("https://res.cloudinary.com/fgf58lgk/image/upload/v1785656391/ChatGPT_Image_Aug_1_2026_07_11_05_PM_dufctd.png", 1000)} loading="lazy" decoding="async" alt="Teaching at Creators DigiTech School" onError={() => setErr(true)} style={{ width:"100%", aspectRatio:"4/3", objectFit:"cover", borderRadius:20, display:"block", boxShadow:"0 24px 64px rgba(10,30,66,.14)" }} />;
}

function HowWeTeach() {
  const [ref, iv] = useInView(0.1);
  const items = [
    "Real-world application in every academic lesson",
    "WHY, not just WHAT — reasoning is the standard",
    "Drill → Replicate → Innovate for Tech & Vocational",
    "Bi-weekly presentations on every student's record",
  ];
  return (
    <section style={{ background: G50, padding: "clamp(55px,8.3vw,100px) clamp(20px,3.3vw,40px)" }}>
      <div ref={ref} style={{ maxWidth: 1320, margin: "0 auto", display: "grid", gridTemplateColumns: ".85fr 1.15fr", gap: 72, alignItems: "center", opacity: iv ? 1 : 0, transform: iv ? "translateY(0)" : "translateY(30px)", transition: "all .9s cubic-bezier(.16,1,.3,1)" }} className="htGrid">
        <div>
          <span style={{ fontFamily: BODY, fontSize: 13, fontWeight: 700, color: GOLD, letterSpacing: 3, textTransform: "uppercase" }}>HOW WE TEACH</span>
          <h2 style={{ fontFamily: HEADING, fontSize: "clamp(26px,3vw,38px)", color: BLUE, marginTop: 12, marginBottom: 24 }}>Two delivery methods. <span style={{ color: GOLD }}>One standard of excellence.</span></h2>
          <p style={{ fontFamily: BODY, fontSize: 15, color: G600, lineHeight: 1.8, marginBottom: 16 }}>We believe different subjects demand different pedagogies. Academic subjects are delivered through Cambridge-informed methodology. Technology and Vocational subjects use Chinese mastery delivery — the model that produces the world's best engineers and craftspeople.</p>
          <p style={{ fontFamily: BODY, fontSize: 15, color: G600, lineHeight: 1.8, marginBottom: 32 }}>The non-negotiable: every single lesson, regardless of subject, ends with a student producing something that demonstrates understanding — not just presence in the room.</p>
          <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 14 }}>
            {items.map((item, i) => (
              <li key={i} style={{ display: "flex", alignItems: "flex-start", gap: 12, fontFamily: BODY, fontSize: 15, color: G600, lineHeight: 1.6 }}>
                <span style={{ color: GOLD, fontWeight: 700, flexShrink: 0, marginTop: 2 }}>→</span>
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div style={{ position: "relative" }}>
          <TeachImg />
          <div style={{ position: "absolute", bottom: 24, left: 24, right: 24, background: `linear-gradient(135deg,${BLUE},${BLUE_D})`, borderRadius: 12, padding: "20px 24px", boxShadow: "0 8px 32px rgba(10,30,66,.3)" }}>
            <div style={{ fontFamily: BODY, fontSize: 15, fontStyle: "italic", color: WHITE, lineHeight: 1.5 }}>"Every Lesson Closes With Proof"</div>
            <div style={{ fontFamily: BODY, fontSize: 12, color: GOLD, marginTop: 6, letterSpacing: 1, textTransform: "uppercase" }}>A non-negotiable standard</div>
          </div>
        </div>
      </div>
    </section>
  );
}

function LeadershipEnterprise() {
  const [ref, iv] = useInView(0.1);
  const [imgErr, setImgErr] = useState(false);
  return (
    <section style={{ background: WHITE, padding: "clamp(55px,8.3vw,100px) clamp(20px,3.3vw,40px) 20px" }}>
      <div ref={ref} style={{ maxWidth: 1400, margin: "0 auto", opacity: iv ? 1 : 0, transform: iv ? "translateY(0)" : "translateY(30px)", transition: "all .9s cubic-bezier(.16,1,.3,1)" }}>

        <div style={{ textAlign: "center", marginBottom: 48 }}>
          <span style={{ fontFamily: BODY, fontSize: 13, fontWeight: 700, color: GOLD, letterSpacing: 3, textTransform: "uppercase" }}>LEADERSHIP & ENTERPRISE</span>
          <h2 style={{ fontFamily: HEADING, fontSize: "clamp(28px,3.5vw,42px)", color: BLUE, marginTop: 12, marginBottom: 20 }}>Six years building real <span style={{ color: GOLD }}>leaders and builders.</span></h2>
          <p style={{ fontFamily: BODY, fontSize: 16, color: G600, maxWidth: 680, margin: "0 auto", lineHeight: 1.75 }}>This is not a subject on a timetable. It is a six-year formation programme that runs every week and accumulates into a portfolio, a real business, and a graduation requirement.</p>
        </div>

        {/* Photo banner */}
        <div style={{ borderRadius: 16, overflow: "hidden", aspectRatio: "1672 / 941", marginBottom: 56, position: "relative", background: G50 }}>
          {!imgErr
            ? <img src={cld("https://res.cloudinary.com/fgf58lgk/image/upload/v1785849090/ChatGPT_Image_Aug_1_2026_02_05_07_PM_nlmgqd.png", 1600)} loading="lazy" decoding="async" alt="Leadership & Enterprise at Creators DigiTech School" onError={() => setImgErr(true)} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
            : null
          }
          <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 8, border: `2px dashed ${G100}`, pointerEvents: "none", opacity: imgErr ? 1 : 0 }}>
            <div style={{ fontFamily: BODY, fontSize: 13, color: G600, fontWeight: 600 }}>Leadership session / enterprise photo</div>
            <div style={{ fontFamily: BODY, fontSize: 12, color: "#aaa" }}>Place image at /public/images/leadership-banner.jpg</div>
          </div>
        </div>

      </div>
    </section>
  );
}

const tData=[
  {t:"My daughter came home after the first week talking about her coding project and her business idea. I have never seen that kind of excitement about school before.",n:"Mrs. Chinyere Obi",r:"Parent · JSS1"},
  {t:"The no-phone policy was my first question. Now I understand it completely. My son comes home focused and engaged. This school is building character, not just results.",n:"Mr. Emeka Nwosu",r:"Parent · JSS2"},
  {t:"When my daughter presented her business idea at the Term 2 Pitch Day, she was confident, structured, and compelling. The transformation is real and rapid.",n:"Dr. Ngozi Eze",r:"Parent · JSS1"},
  {t:"What sold me was the small class sizes. My son is not lost in a crowd. Every report card has specific, honest, actionable feedback.",n:"Mr. Biodun Adesanya",r:"Parent · JSS2"},
  {t:"The Leadership & Enterprise programme alone justifies the fees. My child is learning to identify problems, build solutions, and present ideas with confidence. Skills most adults never develop — being built at age 12.",n:"Mrs. Amaka Okafor",r:"Parent · JSS1"},
  {t:"The daily Devotion sets such a grounded tone for my child's day. The school lives its Christian values — not just as a name. My son talks about integrity and responsibility in ways I was not teaching him at home.",n:"Pastor Femi Adebayo",r:"Parent · JSS1"},
];

function Testimonials() {
  const [cur,setCur]=useState(0);
  const [ref,iv]=useInView();
  useEffect(()=>{const t=setInterval(()=>setCur(c=>(c+1)%tData.length),6000);return()=>clearInterval(t)},[]);
  return (
    <section style={{ background:WHITE, padding:"clamp(28px,4.2vw,50px) clamp(20px,3.3vw,40px) clamp(55px,8.3vw,100px)" }}>
      <div ref={ref} style={{ maxWidth:900, margin:"0 auto", textAlign:"center" }}>
        <span style={{ fontFamily:BODY, fontSize:13, fontWeight:700, color:GOLD, letterSpacing:3, textTransform:"uppercase" }}>PARENT VOICES</span>
        <h2 style={{ fontFamily:HEADING, fontSize:"clamp(26px,3vw,38px)", color:BLUE, marginTop:12, marginBottom:48 }}>What our families say</h2>
        <div style={{ position:"relative", minHeight:220, opacity:iv?1:0, transition:"opacity .6s" }}>
          {tData.map((t,i) => <div key={i} style={{ position:i===cur?"relative":"absolute", top:0, left:0, right:0, opacity:i===cur?1:0, transform:i===cur?"translateY(0)":"translateY(20px)", transition:"all .6s", pointerEvents:i===cur?"auto":"none" }}>
            <div style={{ color:GOLD, fontSize:20, marginBottom:20, letterSpacing:3 }}>★★★★★</div>
            <blockquote style={{ fontFamily:HEADING, fontSize:"clamp(17px,2vw,22px)", color:BLUE, lineHeight:1.7, fontStyle:"italic", marginBottom:28, padding:"0 20px" }}>\"{t.t}\"</blockquote>
            <div style={{ fontFamily:BODY, fontWeight:700, fontSize:15, color:BLUE }}>{t.n}</div>
            <div style={{ fontFamily:BODY, fontSize:13, color:GOLD, marginTop:4 }}>{t.r}</div>
          </div>)}
        </div>
        <div style={{ display:"flex", justifyContent:"center", gap:10, marginTop:32 }}>
          {tData.map((_,i) => <button key={i} onClick={()=>setCur(i)} aria-label={`Go to testimonial ${i+1}`} style={{ width:44, height:44, padding:0, display:"inline-flex", alignItems:"center", justifyContent:"center", background:"none", border:"none", cursor:"pointer" }}><span style={{ display:"block", width:i===cur?32:10, height:10, borderRadius:5, background:i===cur?GOLD:G100, transition:"all .3s" }} /></button>)}
        </div>
      </div>
    </section>
  );
}

function ContactCTA() {
  const [ref, iv] = useInView(0.1);
  return (
    <section style={{ background:`linear-gradient(135deg,${BLUE},${BLUE_D})`, padding:"clamp(44px,6.7vw,80px) clamp(20px,3.3vw,40px)", position:"relative", overflow:"hidden" }}>
      <div style={{ position:"absolute", inset:0, backgroundImage:`radial-gradient(circle at 80% 50%,rgba(187,139,28,.08),transparent 60%)` }} />
      <div ref={ref} style={{ maxWidth:700, margin:"0 auto", textAlign:"center", position:"relative", opacity:iv?1:0, transform:iv?"translateY(0)":"translateY(30px)", transition:"all .9s cubic-bezier(.16,1,.3,1)" }}>
        <span style={{ fontFamily:BODY, fontSize:13, fontWeight:700, color:GOLD, letterSpacing:3, textTransform:"uppercase" }}>GET IN TOUCH</span>
        <h2 style={{ fontFamily:HEADING, fontSize:"clamp(26px,3.5vw,40px)", color:WHITE, marginTop:12, marginBottom:16 }}>Discover everything we can <span style={{ color:GOLD }}>offer your family.</span></h2>
        <p style={{ fontFamily:BODY, fontSize:16, color:"rgba(255,255,255,.65)", lineHeight:1.8, marginBottom:40 }}>Enquire about September 2026 admissions, book a school visit, or simply learn more. We respond within 24 hours.</p>
        <div style={{ display:"flex", gap:16, justifyContent:"center", flexWrap:"wrap" }}>
          <Link to="/contact" style={{ fontFamily:BODY, fontWeight:700, fontSize:14, background:GOLD, color:WHITE, padding:"16px clamp(20px,3.0vw,36px)", borderRadius:8, textDecoration:"none", letterSpacing:.5 }}>Get in Touch →</Link>
          <Link to="/admissions" style={{ fontFamily:BODY, fontWeight:600, fontSize:14, background:"transparent", color:WHITE, padding:"16px clamp(20px,3.0vw,36px)", borderRadius:8, textDecoration:"none", border:"2px solid rgba(255,255,255,.25)" }}>Apply for Admission →</Link>
        </div>
      </div>
    </section>
  );
}

function Accred() {
  return (
    <section style={{ background:WHITE, padding:"clamp(28px,4.0vw,48px) clamp(20px,3.3vw,40px)", borderTop:`1px solid ${G100}`, borderBottom:`1px solid ${G100}` }}>
      <div style={{ maxWidth:1400, margin:"0 auto", textAlign:"center" }}>
        <span style={{ fontFamily:BODY, fontSize:11, fontWeight:700, color:G400, letterSpacing:3, textTransform:"uppercase", display:"block", marginBottom:24 }}>RECOGNISED BY</span>
        <div style={{ display:"flex", justifyContent:"center", flexWrap:"wrap", gap:20 }}>
          {["CAC REGISTERED","RIVERS STATE MoE","CAMBRIDGE INFORMED","NERDC 2025","TECHNOVATION"].map((b,i) => <div key={i} style={{ fontFamily:BODY, fontSize:12, fontWeight:700, color:BLUE, letterSpacing:1.5, padding:"12px 28px", borderRadius:8, border:`1px solid ${G100}`, background:G50 }}>{b}</div>)}
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (<>
    <Hero />
    <PillarsSection />
    <DirectorWelcome />
    <Stats />
    <HowWeTeach />
    <LeadershipEnterprise />
    <Testimonials />
    <ContactCTA />
    <Accred />
  </>);
}
