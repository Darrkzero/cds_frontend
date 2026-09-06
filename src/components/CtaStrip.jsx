import { Link } from "react-router-dom";
import Reveal from "./Reveal";
import { BLUE, BLUE_DD, GOLD, GOLD_L, WHITE, HEADING, BODY } from "../constants/theme";

export default function CtaStrip({ heading, accent, subtitle, buttonText, buttonTo }) {
  return (
    <section style={{
      background: `linear-gradient(135deg,${BLUE},${BLUE_DD})`,
      backgroundSize: "200% 200%",
      animation: "gradientDrift 18s ease infinite",
      padding: "clamp(44px,6.7vw,80px) clamp(20px,3.3vw,40px)", textAlign: "center",
      position: "relative", overflow: "hidden",
    }}>
      <div className="anim-float-slow" style={{ position: "absolute", left: -100, top: -100, width: 350, height: 350, borderRadius: "50%", background: "radial-gradient(circle,rgba(187,139,28,.12),transparent 70%)", filter: "blur(6px)" }} />
      <div className="anim-float" style={{ position: "absolute", right: -120, bottom: -120, width: 380, height: 380, borderRadius: "50%", background: "radial-gradient(circle,rgba(36,58,142,.5),transparent 70%)", filter: "blur(8px)" }} />
      <Reveal style={{ maxWidth: 700, margin: "0 auto", position: "relative", zIndex: 2 }}>
        <h2 style={{ fontFamily: HEADING, fontSize: "clamp(26px,3vw,38px)", color: WHITE, marginBottom: 16, lineHeight: 1.2 }}>
          {heading} <span className="shimmer-text">{accent}</span>
        </h2>
        <p style={{ fontFamily: BODY, fontSize: 16, color: "rgba(255,255,255,.6)", lineHeight: 1.7, marginBottom: 36 }}>{subtitle}</p>
        <Link to={buttonTo || "/admissions"} className="btn-shine lift" style={{
          fontFamily: BODY, fontWeight: 700, fontSize: 14,
          background: GOLD, color: WHITE,
          padding: "16px clamp(20px,3.3vw,40px)", borderRadius: 8,
          textDecoration: "none", letterSpacing: 0.5,
          border: `2px solid ${GOLD}`,
          display: "inline-block",
          boxShadow: "0 8px 24px rgba(187,139,28,.3)",
        }}
          onMouseEnter={(e) => { e.currentTarget.style.background = GOLD_L; }}
          onMouseLeave={(e) => { e.currentTarget.style.background = GOLD; }}>
          {buttonText} →
        </Link>
      </Reveal>
    </section>
  );
}
