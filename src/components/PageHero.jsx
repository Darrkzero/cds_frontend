import { Link } from "react-router-dom";
import { useInView } from "../hooks/useAnimations";
import { cld } from "../utils/img";
import { GOLD, WHITE, G50, G600, HEADING, BODY } from "../constants/theme";

export default function PageHero({
  breadcrumb,
  eyebrow,
  title,
  titleAccent,
  subtitle,
  minHeight,
  bgImage = "/school/hero.jpg",
  imageAlt = "Creators DigiTech School",
  imagePosition = "center center",
  ctaText = "Book a School Visit",
  ctaTo = "/contact",
  light,
}) {
  const [ref, inView] = useInView(0.1);

  if (light) {
    return (
      <section ref={ref} style={{ background: G50, padding: "clamp(44px,6.7vw,80px) clamp(20px,3.3vw,40px) clamp(35px,5.3vw,64px)", textAlign: "center" }}>
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <span
            className="pageHeroEyebrow"
            style={{
              margin: "0 auto 24px",
              opacity: inView ? 1 : 0,
              transform: inView ? "translateY(0)" : "translateY(18px)",
            }}
          >
            {breadcrumb}
          </span>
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
    <section ref={ref} className="pageHero" style={{ minHeight: minHeight || "min(720px, calc(100vh - 115px))" }}>
      <img src={cld(bgImage, 1920)} alt={imageAlt} className="pageHeroImage" fetchPriority="high" decoding="async" style={{ objectPosition: imagePosition }} />
      <div className="pageHeroOverlay" aria-hidden="true" />

      <div className="pageHeroContent">
        <span className="pageHeroEyebrow" style={{ opacity: inView ? 1 : 0, transform: inView ? "translateY(0)" : "translateY(18px)" }}>
          {eyebrow || breadcrumb}
        </span>
        <h1 className="pageHeroTitle" style={{ opacity: inView ? 1 : 0, transform: inView ? "translateY(0)" : "translateY(30px)" }}>
          {title}{titleAccent && <><br /><span>{titleAccent}</span></>}
        </h1>
        {subtitle && (
          <p className="pageHeroSubtitle" style={{ opacity: inView ? 1 : 0, transform: inView ? "translateY(0)" : "translateY(20px)" }}>
            {subtitle}
          </p>
        )}
        {ctaText && (
          <Link to={ctaTo} className="pageHeroCta btn-shine" style={{ color: WHITE, background: GOLD, opacity: inView ? 1 : 0, transform: inView ? "translateY(0)" : "translateY(18px)" }}>
            {ctaText}
          </Link>
        )}
      </div>
    </section>
  );
}
