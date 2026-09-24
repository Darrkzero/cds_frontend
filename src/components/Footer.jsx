import { NavLink } from "react-router-dom";
import { BLUE_DD, GOLD, WHITE, HEADING, BODY } from "../constants/theme";
import logo from "../assets/logo.jpeg";

const PAGE_LINKS = [
  { label: "Home", to: "/" },
  { label: "About the School", to: "/about" },
  { label: "Our Six Pillars", to: "/pillars" },
  { label: "Academics", to: "/academics" },
  { label: "Admissions", to: "/admissions" },
  { label: "Contact & Apply", to: "/contact" },
];

export default function Footer() {
  const linkColor = "rgba(255,255,255,.6)";
  return (
    <footer style={{ background: BLUE_DD, padding: "clamp(35px,5.3vw,64px) clamp(20px,3.3vw,40px) clamp(28px,2.7vw,32px)", color: linkColor }}>
      <div style={{ maxWidth: 1400, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1.5fr 1fr 1fr 1.5fr", gap: 48, marginBottom: 48 }} className="fGrid">
          {/* Brand */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
              <img src={logo} alt="CDS" loading="lazy" decoding="async" style={{ height: 44, width: "auto" }} />
              <div>
                <div style={{ fontFamily: BODY, fontWeight: 700, fontSize: 14, color: WHITE }}>Creators DigiTech School</div>
                <div style={{ fontFamily: BODY, fontSize: 11, color: GOLD, letterSpacing: 1.5 }}>PORT HARCOURT, RIVERS STATE</div>
              </div>
            </div>
            <p style={{ fontFamily: BODY, fontSize: 13, lineHeight: 1.7, maxWidth: 340 }}>
              A Christian STEM and Enterprise Secondary School — raising leaders who learn, create, and transform.
            </p>
          </div>

          {/* Pages */}
          <div>
            <h4 style={{ fontFamily: BODY, fontSize: 12, fontWeight: 700, color: GOLD, letterSpacing: 2, marginBottom: 20 }}>PAGES</h4>
            {PAGE_LINKS.map((link) => (
              <NavLink key={link.to} to={link.to}
                style={{ display: "block", fontFamily: BODY, fontSize: 13, color: linkColor, textDecoration: "none", padding: "9px 0", marginBottom: 2, transition: "color .2s" }}
                onMouseEnter={(e) => e.target.style.color = GOLD}
                onMouseLeave={(e) => e.target.style.color = linkColor}>
                {link.label}
              </NavLink>
            ))}
          </div>

          {/* Contact */}
          <div>
            <h4 style={{ fontFamily: BODY, fontSize: 12, fontWeight: 700, color: GOLD, letterSpacing: 2, marginBottom: 20 }}>CONTACT</h4>
            <div style={{ fontFamily: BODY, fontSize: 13, lineHeight: 2 }}>
              <div>admissions@creatorsdigitechschool.com</div>
              <div>info@creatorsdigitechschool.com</div>
              <div>08169563758</div>
              <div>No. 55 Airport Road, Rukpoku</div>
              <div>Port Harcourt, Rivers State</div>
            </div>
          </div>
          {/* Map */}
          <div>
            <h4 style={{ fontFamily: BODY, fontSize: 12, fontWeight: 700, color: GOLD, letterSpacing: 2, marginBottom: 20 }}>FIND US</h4>
            <div style={{ borderRadius: 12, overflow: "hidden", border: "1px solid rgba(255,255,255,.1)" }}>
              <iframe
                title="Creators DigiTech School Location"
                src="https://maps.google.com/maps?q=Creators+Digitech+School,+Rukpoku,+Port+Harcourt&ll=4.9109125,6.9991271&z=17&output=embed"
                width="100%" height="200" style={{ border: "none", display: "block" }}
                allowFullScreen loading="lazy"
              />
            </div>
          </div>
        </div>

        <div style={{ borderTop: "1px solid rgba(255,255,255,.08)", paddingTop: 24, textAlign: "center" }}>
          <p style={{ fontFamily: BODY, fontSize: 12, color: "rgba(255,255,255,.35)" }}>
            © 2026 Creators DigiTech School. All rights reserved. · Learn. Create. Transform.
          </p>
        </div>
      </div>
    </footer>
  );
}
