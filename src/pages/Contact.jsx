import { useState, useRef } from "react";
import { useInView } from "../hooks/useAnimations";
import { BLUE, GOLD, WHITE, G50, G100, G400, G600, HEADING, BODY } from "../constants/theme";
import PageHero from "../components/PageHero";
import { WEB3FORMS_ACCESS_KEY, WEB3FORMS_ENDPOINT } from "../constants/forms";

function HoverLink({ href, base, hover, icon, label }) {
  const [hov, setHov] = useState(false);
  return (
    <a href={href}
      onMouseEnter={()=>setHov(true)} onMouseLeave={()=>setHov(false)}
      style={{ display:"flex", alignItems:"center", justifyContent:"center", gap:12, background: hov ? hover : base, color:WHITE, padding:"16px 24px", borderRadius:10, textDecoration:"none", fontFamily:BODY, fontWeight:700, fontSize:14, letterSpacing:.5, transform: hov ? "translateY(-3px)" : "translateY(0)", boxShadow: hov ? "0 8px 24px rgba(0,0,0,.18)" : "none", transition:"all .5s cubic-bezier(.16,1,.3,1)" }}>
      {icon}{label}
    </a>
  );
}

export default function Contact() {
  const [ref, iv] = useInView();
  const [fm, setFm] = useState({ fn:"", ln:"", em:"", ph:"", re:"", msg:"" });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const sub = async () => {
    if (!fm.fn || !fm.em || !fm.msg) { setError("Please fill in your name, email, and message."); return; }
    setError(""); setLoading(true);
    try {
      const res = await fetch(WEB3FORMS_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `New Enquiry from ${fm.fn} ${fm.ln} — ${fm.re || "General"}`,
          name: `${fm.fn} ${fm.ln}`,
          email: fm.em, phone: fm.ph, reason: fm.re, message: fm.msg,
        }),
      });
      const data = await res.json();
      if (data.success) { setSent(true); setFm({ fn:"", ln:"", em:"", ph:"", re:"", msg:"" }); }
      else { setError("Something went wrong. Please try again or call us directly."); }
    } catch { setError("Something went wrong. Please try again or call us directly."); }
    finally { setLoading(false); }
  };

  const iS = { width:"100%", padding:"12px 16px", borderRadius:8, border:`1px solid ${G100}`, fontFamily:BODY, fontSize:14, outline:"none", background:G50, transition:"border .2s", boxSizing:"border-box" };
  const lS = { fontFamily:BODY, fontSize:12, fontWeight:700, color:G600, letterSpacing:1, display:"block", marginBottom:6 };

  return (
    <section style={{ background:G50, padding:"clamp(44px,6.7vw,80px) clamp(20px,3.3vw,40px)" }}>
      <div ref={ref} style={{ maxWidth:1400, margin:"0 auto", display:"grid", gridTemplateColumns:"1fr 1fr", gap:48, alignItems:"start", opacity:iv?1:0, transform:iv?"translateY(0)":"translateY(30px)", transition:"all 1.2s cubic-bezier(.16,1,.3,1)" }} className="cGrid">

        {/* LEFT — Enquiry Form */}
        <div style={{ background:WHITE, borderRadius:20, padding:"clamp(28px,3.3vw,40px) clamp(20px,3.0vw,36px)", border:`1px solid ${G100}`, boxShadow:"0 4px 24px rgba(0,0,0,.04)" }}>
          {sent ? (
            <div style={{ textAlign:"center", padding:"clamp(33px,5.0vw,60px) 20px" }}>
              <div style={{ fontSize:48, marginBottom:16 }}>✅</div>
              <h3 style={{ fontFamily:HEADING, fontSize:22, color:BLUE, marginBottom:8 }}>Message sent!</h3>
              <p style={{ fontFamily:BODY, fontSize:15, color:G600 }}>We'll be in touch within 24 hours.</p>
              <button onClick={()=>setSent(false)} style={{ marginTop:24, padding:"12px 28px", borderRadius:8, border:`2px solid ${GOLD}`, background:"transparent", color:GOLD, fontFamily:BODY, fontWeight:700, fontSize:14, cursor:"pointer" }}>Send another message</button>
            </div>
          ) : (
            <div>
              <h3 style={{ fontFamily:HEADING, fontSize:22, color:BLUE, marginBottom:28 }}>Send us a message</h3>
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16, marginBottom:16 }}>
                <div><label style={lS}>FIRST NAME</label><input placeholder="Your name *" value={fm.fn} onChange={e=>setFm({...fm,fn:e.target.value})} style={iS} onFocus={e=>e.target.style.borderColor=GOLD} onBlur={e=>e.target.style.borderColor=G100} /></div>
                <div><label style={lS}>LAST NAME</label><input placeholder="Your surname *" value={fm.ln} onChange={e=>setFm({...fm,ln:e.target.value})} style={iS} onFocus={e=>e.target.style.borderColor=GOLD} onBlur={e=>e.target.style.borderColor=G100} /></div>
              </div>
              <div style={{ marginBottom:16 }}><label style={lS}>EMAIL ADDRESS</label><input type="email" placeholder="your@email.com *" value={fm.em} onChange={e=>setFm({...fm,em:e.target.value})} style={iS} onFocus={e=>e.target.style.borderColor=GOLD} onBlur={e=>e.target.style.borderColor=G100} /></div>
              <div style={{ marginBottom:16 }}><label style={lS}>PHONE NUMBER</label><input type="tel" placeholder="080XXXXXXXX *" value={fm.ph} onChange={e=>setFm({...fm,ph:e.target.value})} style={iS} onFocus={e=>e.target.style.borderColor=GOLD} onBlur={e=>e.target.style.borderColor=G100} /></div>
              <div style={{ marginBottom:16 }}><label style={lS}>REASON FOR ENQUIRY</label><select value={fm.re} onChange={e=>setFm({...fm,re:e.target.value})} style={{...iS,cursor:"pointer"}}><option value="">Select a reason...</option>{["Admissions Enquiry — JSS1","Admissions Enquiry — JSS2","General Information","Visit the School","Employment Opportunity","Partnership / Collaboration","Other"].map(o=><option key={o}>{o}</option>)}</select></div>
              <div style={{ marginBottom:24 }}><label style={lS}>MESSAGE</label><textarea placeholder="Message *" value={fm.msg} onChange={e=>setFm({...fm,msg:e.target.value})} rows={4} style={{...iS,resize:"vertical"}} onFocus={e=>e.target.style.borderColor=GOLD} onBlur={e=>e.target.style.borderColor=G100} /></div>
              {error && <div style={{ fontFamily:BODY, fontSize:13, color:"#dc2626", marginBottom:16, padding:"10px 14px", borderRadius:8, background:"#fef2f2", border:"1px solid #fecaca" }}>{error}</div>}
              <button onClick={sub} disabled={loading} className={loading ? "" : "btn-shine"} style={{ width:"100%", padding:"16px", borderRadius:10, border:"none", background:GOLD, color:WHITE, fontFamily:BODY, fontSize:15, fontWeight:700, cursor:loading?"not-allowed":"pointer", letterSpacing:.5, transition:"all .3s", opacity:loading?.7:1 }}>{loading ? "Sending…" : "Send Message →"}</button>
            </div>
          )}
        </div>

        {/* RIGHT — Visit Us */}
        <div style={{ display:"flex", flexDirection:"column", gap:24 }}>
          <div>
            <span style={{ fontFamily:BODY, fontSize:13, fontWeight:700, color:GOLD, letterSpacing:3, textTransform:"uppercase" }}>FIND US</span>
            <h2 style={{ fontFamily:HEADING, fontSize:"clamp(24px,3vw,36px)", color:BLUE, marginTop:8, marginBottom:6 }}>Visit us!</h2>
            <p style={{ fontFamily:BODY, fontSize:15, color:G600 }}>No. 55 Airport Road, Rukpoku, Port Harcourt, Rivers State, Nigeria.</p>
          </div>

          {/* Map */}
          <div style={{ borderRadius:16, overflow:"hidden", border:`1px solid ${G100}`, boxShadow:"0 4px 24px rgba(0,0,0,.06)", flexShrink:0 }}>
            <iframe
              title="Creators DigiTech School Location"
              src="https://maps.google.com/maps?q=Creators+Digitech+School,+Rukpoku,+Port+Harcourt&ll=4.9109125,6.9991271&z=17&output=embed"
              width="100%" height="340" style={{ border:"none", display:"block" }}
              allowFullScreen loading="lazy"
            />
          </div>

          {/* Can we help */}
          <div>
            <h3 style={{ fontFamily:HEADING, fontSize:"clamp(18px,2vw,24px)", color:BLUE, marginBottom:16 }}>Can we help you?</h3>
            <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
              <HoverLink href="mailto:info@creatorsdigitechschool.com" base={GOLD} hover="#a07418" icon={<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>} label="info@creatorsdigitechschool.com" />
              <HoverLink href="tel:08169563758" base={BLUE} hover="#0f1e55" icon={<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.4 2 2 0 0 1 3.6 1.22h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.78a16 16 0 0 0 6 6l.86-.86a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21.56 16z"/></svg>} label="08169563758" />
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
