import { useState } from "react";
import { useInView } from "../hooks/useAnimations";
import { BLUE, BLUE_D, BLUE_DD, GOLD, WHITE, G50, G100, G600, HEADING, BODY } from "../constants/theme";
import PageHero from "../components/PageHero";
import { cld } from "../utils/img";
import CtaStrip from "../components/CtaStrip";
import logo from "../assets/logo.jpeg";

function QuoteStrip() {
  return (
    <section style={{ background:GOLD, padding:"clamp(28px,3.3vw,40px) clamp(20px,3.3vw,40px)", textAlign:"center" }}>
      <div style={{ maxWidth:800, margin:"0 auto" }}>
        <blockquote style={{ fontFamily:HEADING, fontSize:"clamp(18px,2.2vw,26px)", color:WHITE, fontStyle:"italic", lineHeight:1.5, marginBottom:8 }}>"The future rewards ability, not memorisation."</blockquote>
        <span style={{ fontFamily:BODY, fontSize:13, fontWeight:700, color:WHITE, letterSpacing:1.5, opacity:.7 }}>— CREATORS DIGITECH SCHOOL</span>
      </div>
    </section>
  );
}

function OurStory() {
  const [ref,iv]=useInView();
  return (
    <section ref={ref} style={{ display:"grid", gridTemplateColumns:"1fr 1.3fr", minHeight:560 }} className="stGrid">
      {/* Left — text */}
      <div style={{ padding:"clamp(48px,15vh,128px) clamp(24px,8vw,72px)", display:"flex", flexDirection:"column", justifyContent:"center", background:WHITE, opacity:iv?1:0, transform:iv?"translateX(0)":"translateX(-30px)", transition:"all .8s cubic-bezier(.16,1,.3,1)" }}>
        <span style={{ fontFamily:BODY, fontSize:13, fontWeight:700, color:GOLD, letterSpacing:3, textTransform:"uppercase" }}>OUR STORY</span>
        <h2 style={{ fontFamily:HEADING, fontSize:"clamp(28px,3.5vw,40px)", color:BLUE, marginTop:12, marginBottom:24, lineHeight:1.2 }}>Born from a clear conviction.</h2>
        <div style={{ fontFamily:BODY, fontSize:16, color:G600, lineHeight:1.85 }}>
          <p style={{ marginBottom:20 }}>Creators DigiTech School was founded on the conviction that Nigerian secondary education can be radically better — not by doing more of the same, but by doing something fundamentally different.</p>
          <p style={{ marginBottom:20 }}>We looked at what the world's fastest-growing economies demand of young people, and we built a school that prepares students for that world. Cambridge-informed academics for thinking clearly. Chinese mastery delivery for technical precision. A six-year enterprise programme for building real things. Christian character formation for leading with integrity.</p>
          <p>Located at No. 55 Airport Road, Rukpoku, Port Harcourt. Opening September 2026 with JSS1 and JSS2. Selective, small, and serious.</p>
        </div>
      </div>
      {/* Right — full-bleed image */}
      <div style={{ position:"relative", minHeight:480, background:G50, opacity:iv?1:0, transition:"opacity .8s cubic-bezier(.16,1,.3,1) .2s" }}>
        <img src={cld("https://res.cloudinary.com/fgf58lgk/image/upload/v1785656373/ChatGPT_Image_Aug_2_2026_07_37_36_AM_pszcja.png", 1200)} loading="lazy" decoding="async" alt="Creators DigiTech School" style={{ position:"absolute", inset:0, width:"100%", height:"100%", objectFit:"cover", display:"block" }} onError={e=>e.target.style.display="none"} />
      </div>
    </section>
  );
}

function VMCard({ label, icon, text, delay, iv }) {
  const [hov, setHov] = useState(false);
  return (
    <div
      onMouseEnter={()=>setHov(true)} onMouseLeave={()=>setHov(false)}
      style={{
        background: hov ? BLUE : WHITE,
        borderRadius:20, padding:"clamp(28px,4.0vw,48px) clamp(20px,3.7vw,44px)",
        border:`1px solid ${hov ? BLUE : G100}`,
        opacity:iv?1:0, transform:iv?(hov?"translateY(-6px)":"translateY(0)"):"translateY(30px)",
        transition:`all .45s cubic-bezier(.16,1,.3,1) ${delay}s`,
        position:"relative", overflow:"hidden", cursor:"default",
        boxShadow: hov ? `0 20px 60px rgba(26,35,90,.18)` : "0 2px 8px rgba(0,0,0,.04)",
      }}>
      <div style={{ position:"absolute", top:0, left:0, right:0, height:4, background:`linear-gradient(90deg,${BLUE},${GOLD})`, transform: hov?"scaleX(1)":"scaleX(.4)", transformOrigin:"left", transition:"transform .4s ease" }} />
      <div style={{ color: hov ? WHITE : GOLD, marginBottom:20, transition:"color .3s" }}>{icon}</div>
      <div style={{ fontFamily:BODY, fontSize:12, fontWeight:700, color: hov ? GOLD : GOLD, letterSpacing:3, marginBottom:16 }}>{label}</div>
      <p style={{ fontFamily:BODY, fontSize:16, color: hov ? "rgba(255,255,255,.8)" : G600, lineHeight:1.85, transition:"color .3s" }}>{text}</p>
    </div>
  );
}

function VisionMission() {
  const [ref,iv]=useInView();
  const items=[
    {label:"VISION", icon:<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m10.065 12.493-6.18 1.318a.934.934 0 0 1-1.108-.702l-.537-2.15a1.07 1.07 0 0 1 .691-1.265l13.504-4.44"/><path d="m13.56 11.747 4.332-.924"/><path d="m16 21-3.105-6.21"/><path d="M16.485 5.94a2 2 0 0 1 1.455-2.425l1.09-.272a1 1 0 0 1 1.212.727l1.515 6.06a1 1 0 0 1-.727 1.213l-1.09.272a2 2 0 0 1-2.425-1.455z"/><path d="m6.158 8.633 1.114 4.456"/><path d="m8 21 3.105-6.21"/><circle cx="12" cy="13" r="2"/></svg>, text:"To raise disciplined, high-performing young Christian leaders who combine academic excellence, technological mastery, and enterprise thinking to transform their communities, Nigeria, and Africa."},
    {label:"MISSION", icon:<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 13V2l8 4-8 4"/><path d="M20.561 10.222a9 9 0 1 1-12.55-5.29"/><path d="M8.002 9.997a5 5 0 1 0 8.9 2.02"/></svg>, text:"To deliver a high-quality Christian secondary education that equips every student to convert knowledge into solutions, skills into opportunity, and ideas into lasting impact."},
  ];
  return (
    <section style={{ background:`linear-gradient(160deg,${G50} 60%,rgba(187,139,28,.06))`, padding:"clamp(55px,8.3vw,100px) clamp(20px,3.3vw,40px)", position:"relative", overflow:"hidden" }}>
      <div style={{ position:"absolute", top:-120, right:-120, width:400, height:400, borderRadius:"50%", background:`radial-gradient(circle,rgba(187,139,28,.07),transparent)`, pointerEvents:"none" }} />
      <div style={{ position:"absolute", bottom:-80, left:-80, width:300, height:300, borderRadius:"50%", background:`radial-gradient(circle,rgba(26,35,90,.05),transparent)`, pointerEvents:"none" }} />
      <div ref={ref} style={{ maxWidth:1400, margin:"0 auto", position:"relative" }}>
        <div style={{ textAlign:"center", marginBottom:64 }}>
          <span style={{ fontFamily:BODY, fontSize:13, fontWeight:700, color:GOLD, letterSpacing:3, textTransform:"uppercase" }}>VISION & MISSION</span>
          <h2 style={{ fontFamily:HEADING, fontSize:"clamp(28px,3.5vw,42px)", color:BLUE, marginTop:12 }}>Where we're going. <span className="shimmer-text">Why it matters.</span></h2>
        </div>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:32 }} className="vmGrid">
          {items.map((it,i) => <VMCard key={i} {...it} delay={i*.15} iv={iv} />)}
        </div>
        <div style={{ marginTop:40, textAlign:"center", padding:"clamp(28px,4.0vw,48px) clamp(19px,2.7vw,32px)", background:`linear-gradient(135deg,${BLUE},${BLUE_D})`, borderRadius:20, position:"relative", overflow:"hidden" }}>
          <div style={{ position:"absolute", inset:0, opacity:.04, backgroundImage:"linear-gradient(rgba(255,255,255,.1) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.1) 1px,transparent 1px)", backgroundSize:"40px 40px" }} />
          <div style={{ fontFamily:HEADING, fontSize:"clamp(24px,3vw,40px)", color:WHITE, fontWeight:700, marginBottom:8, position:"relative" }}>Learn. <span className="shimmer-text">Create.</span> Transform.</div>
          <div style={{ fontFamily:BODY, fontSize:13, color:"rgba(255,255,255,.45)", letterSpacing:3, textTransform:"uppercase", position:"relative" }}>The Creators DigiTech School Pledge</div>
        </div>
      </div>
    </section>
  );
}

function GlanceCard({ icon, label, value, delay, iv }) {
  const [hov, setHov] = useState(false);
  return (
    <div
      onMouseEnter={()=>setHov(true)} onMouseLeave={()=>setHov(false)}
      style={{
        background: hov ? BLUE : G50,
        borderRadius:20, padding:"clamp(28px,3.3vw,40px) clamp(19px,2.7vw,32px)",
        border:`1px solid ${hov ? BLUE : G100}`,
        opacity:iv?1:0, transform:iv?(hov?"translateY(-6px)":"translateY(0)"):"translateY(25px)",
        transition:`all .4s cubic-bezier(.16,1,.3,1) ${delay}s`,
        textAlign:"center", cursor:"default",
        boxShadow: hov ? "0 20px 60px rgba(26,35,90,.18)" : "none",
      }}>
      <div style={{ color: hov ? WHITE : GOLD, marginBottom:16, display:"flex", justifyContent:"center", transition:"color .3s" }}>{icon}</div>
      <div style={{ fontFamily:BODY, fontSize:12, fontWeight:700, color:GOLD, letterSpacing:2, marginBottom:12 }}>{label.toUpperCase()}</div>
      <p style={{ fontFamily:BODY, fontSize:15, color: hov ? "rgba(255,255,255,.8)" : G600, lineHeight:1.7, transition:"color .3s" }}>{value}</p>
    </div>
  );
}

function AtAGlance() {
  const [ref,iv]=useInView();
  const facts=[
    {icon:<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"/><path d="M15 5.764v15"/><path d="M9 3.236v15"/></svg>,label:"Location",value:"No. 55 Airport Road, Rukpoku, Port Harcourt, Rivers State, Nigeria."},
    {icon:<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/><path d="M8 14h.01"/><path d="M12 14h.01"/><path d="M16 14h.01"/><path d="M8 18h.01"/><path d="M12 18h.01"/><path d="M16 18h.01"/></svg>,label:"Opening",value:"September 2026. JSS1 and JSS2. Classes strictly capped at 20 students each."},
    {icon:<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 6v6h4"/></svg>,label:"School Hours",value:<>Mon–Fri: 7:30am–4:00pm.<br/>Devotion at 7:30am sharp.<br/>Academic hours are fully protected.</>},
  ];
  return (
    <section style={{ background:WHITE, padding:"clamp(55px,8.3vw,100px) clamp(20px,3.3vw,40px)" }}>
      <div ref={ref} style={{ maxWidth:1400, margin:"0 auto" }}>
        <div style={{ textAlign:"center", marginBottom:56 }}>
          <span style={{ fontFamily:BODY, fontSize:13, fontWeight:700, color:GOLD, letterSpacing:3, textTransform:"uppercase" }}>AT A GLANCE</span>
          <h2 style={{ fontFamily:HEADING, fontSize:"clamp(28px,3.5vw,42px)", color:BLUE, marginTop:12 }}>Everything you need to know.</h2>
        </div>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:28 }} className="agGrid">
          {facts.map((f,i) => <GlanceCard key={i} {...f} delay={i*.12} iv={iv} />)}
        </div>
      </div>
    </section>
  );
}

export default function About() {
  return (<>
    <PageHero breadcrumb="About Us" title="Not another school." titleAccent="A different kind." subtitle="Built for one purpose — to produce young Nigerians who are academically strong, technologically capable, enterprise-aware, and grounded in unshakeable Christian character." minHeight="100vh" bgImage="https://res.cloudinary.com/fgf58lgk/image/upload/v1785656395/ChatGPT_Image_Aug_1_2026_01_55_33_PM_rjalba.png" />
    <QuoteStrip />
    <OurStory />
    <VisionMission />
    <AtAGlance />
    <CtaStrip heading="Ready to be" accent="part of this?" subtitle="Admission for September 2026 is open now. Spaces are limited." buttonText="View Admissions Process" buttonTo="/admissions" />
  </>);
}
