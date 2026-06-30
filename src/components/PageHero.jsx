import { Link } from "react-router-dom";
import { useInView } from "../hooks/useAnimations";
import { BLUE, BLUE_D, BLUE_DD, GOLD, WHITE, G50, G600, HEADING, BODY } from "../constants/theme";

export default function PageHero({ breadcrumb, title, titleAccent, subtitle, minHeight, bgImage, light }) {
  const [ref, inView] = useInView(0.1);

  if (light) {
    return (
      <section ref={ref} style={{ background: G50, padding: "80px 40px 64px", textAlign: "center" }}>
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, marginBottom: 24 }}>
            <Link to="/" style={{ fontFamily: BODY, fontSize: 13, color: G600, textDecoration: "none", opacity: .6 }}>Home</Link>
            <span style={{ color: G600, fontSize: 12, opacity: .4 }}>/</span>
            <span style={{ fontFamily: BODY, fontSize: 13, color: GOLD, fontWeight: 600 }}>{breadcrumb}</span>
          </div>
          <h1 style={{
            fontFamily: HEADING, fontSize: "clamp(32px,4.5vw,56px)", fontWeight: 700,
            color: GOLD, lineHeight: 1.15, marginBottom: 16,
            opacity: inView ? 1 : 0, transform: inView ? "translateY(0)" : "translateY(20px)",
            transition: "all .9s cubic-bezier(.16,1,.3,1)",
          }}>
            {title}{titleAccent && <> <span className="shimmer-text">{titleAccent}</span></>}
          </h1>
          {subtitle && (
            <p style={{
              fontFamily: BODY, fontSize: 17, color: G600, lineHeight: 1.75, maxWidth: 640, margin: "0 auto",
              opacity: inView ? 1 : 0, transform: inView ? "translateY(0)" : "translateY(16px)",
              transition: "all .9s cubic-bezier(.16,1,.3,1) .15s",
            }}>
              {subtitle}
            </p>
          )}
        </div>
      </section>
    );
  }

  return (
    <section ref={ref} style={{
      position: "relative", padding: "100px 40px 80px",
      minHeight: minHeight || "auto",
      display: minHeight ? "flex" : "block",
      alignItems: minHeight ? "center" : undefined,
      background: bgImage
        ? `linear-gradient(135deg,rgba(26,35,90,.82) 0%,rgba(15,22,65,.75) 100%)`
        : `linear-gradient(135deg,${BLUE} 0%,${BLUE_D} 60%,${BLUE_DD} 100%)`,
      backgroundImage: bgImage
        ? `linear-gradient(135deg,rgba(26,35,90,.82) 0%,rgba(15,22,65,.75) 100%), url(${bgImage})`
        : undefined,
      backgroundSize: bgImage ? "cover" : undefined,
      backgroundPosition: bgImage ? "center" : undefined,
      overflow: "hidden",
    }}>
      {!bgImage && <div style={{ position: "absolute", inset: 0, opacity: 0.04, backgroundImage: "linear-gradient(rgba(255,255,255,.1) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.1) 1px,transparent 1px)", backgroundSize: "60px 60px" }} />}
      <div className="anim-float" style={{ position: "absolute", right: -80, bottom: -80, width: 400, height: 400, borderRadius: "50%", background: "radial-gradient(circle,rgba(187,139,28,.12),transparent 70%)", filter: "blur(6px)" }} />
      <div className="anim-float-slow" style={{ position: "absolute", left: -100, top: -120, width: 360, height: 360, borderRadius: "50%", background: "radial-gradient(circle,rgba(36,58,142,.5),transparent 70%)", filter: "blur(8px)" }} />
      {/* animated gold accent bar */}
      <div style={{ position: "absolute", left: 0, top: "20%", width: 4, height: "60%", background: `linear-gradient(180deg,transparent,${GOLD},transparent)`, overflow: "hidden" }}>
        <div style={{ position: "absolute", left: 0, right: 0, height: "40%", background: "linear-gradient(180deg,transparent,rgba(245,230,200,.9),transparent)", animation: "sheen 3.5s ease-in-out infinite" }} />
      </div>

      <div style={{ maxWidth: 1400, margin: "0 auto", position: "relative", zIndex: 2 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 20 }}>
          <Link to="/" style={{ fontFamily: BODY, fontSize: 13, color: "rgba(255,255,255,.5)", textDecoration: "none" }}>Home</Link>
          <span style={{ color: "rgba(255,255,255,.3)", fontSize: 12 }}>/</span>
          <span style={{ fontFamily: BODY, fontSize: 13, color: GOLD }}>{breadcrumb}</span>
        </div>

        <h1 style={{
          fontFamily: HEADING, fontSize: "clamp(36px,4.5vw,56px)", fontWeight: 700,
          color: WHITE, lineHeight: 1.15, marginBottom: 20, maxWidth: 750,
          opacity: inView ? 1 : 0, transform: inView ? "translateY(0)" : "translateY(30px)",
          transition: "all .8s cubic-bezier(.16,1,.3,1)",
        }}>
          {title}<br /><span className="shimmer-text">{titleAccent}</span>
        </h1>

        {subtitle && (
          <p style={{
            fontFamily: BODY, fontSize: 18, color: "rgba(255,255,255,.65)", lineHeight: 1.7, maxWidth: 640,
            opacity: inView ? 1 : 0, transform: inView ? "translateY(0)" : "translateY(20px)",
            transition: "all .8s cubic-bezier(.16,1,.3,1) .15s",
          }}>
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
