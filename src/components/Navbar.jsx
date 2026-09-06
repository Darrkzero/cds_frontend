import { useState } from "react";
import { NavLink } from "react-router-dom";
import { BLUE, GOLD, WHITE, G100, G700, BODY } from "../constants/theme";
import logo from "../assets/logo.jpeg";

const NAV_LINKS = [
  { label: "Home", to: "/" },
  { label: "About Us", to: "/about" },
  { label: "Academics", to: "/academics" },
  { label: "Our Six Pillars", to: "/pillars" },
  { label: "Admissions", to: "/admissions" },
  { label: "Contact", to: "/contact" },
];

export default function Navbar({ scrolled }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const linkStyle = (isActive) => ({
    fontFamily: BODY,
    fontSize: 15,
    fontWeight: 600,
    color: isActive ? GOLD : G700,
    textDecoration: "none",
    padding: "10px 18px",
    transition: "color .2s",
    letterSpacing: 0.2,
    borderBottom: isActive ? `2px solid ${GOLD}` : "2px solid transparent",
  });

  return (
    <nav style={{
      background: scrolled ? WHITE : "rgba(255,255,255,0.98)",
      boxShadow: scrolled ? "0 2px 20px rgba(0,0,0,0.08)" : "none",
      transition: "all .3s",
    }}>
      <div className="navInner" style={{
        maxWidth: 1920, margin: "0 auto", padding: "0 clamp(20px,3.3vw,40px)",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        height: scrolled ? 64 : 80, transition: "height .3s",
      }}>
        {/* Logo */}
        <NavLink to="/" style={{ display: "flex", alignItems: "center", textDecoration: "none" }}>
          <img src={logo} alt="Creators DigiTech School" style={{
            height: scrolled ? 48 : 58, width: "auto",
            transition: "height .3s", objectFit: "contain",
          }} />
        </NavLink>

        {/* Desktop links */}
        <div className="dNav" style={{ display: "flex", alignItems: "center", gap: 4 }}>
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              style={({ isActive }) => linkStyle(isActive)}
              onMouseEnter={(e) => { if (!e.target.classList.contains("active")) e.target.style.color = GOLD; }}
              onMouseLeave={(e) => { if (!e.target.classList.contains("active")) e.target.style.color = G700; }}
            >
              {link.label}
            </NavLink>
          ))}
          <NavLink to="/admissions" className="btn-shine" style={{
            fontFamily: BODY, fontSize: 13, fontWeight: 700,
            color: WHITE, background: GOLD, padding: "10px 28px",
            borderRadius: 6, textDecoration: "none", marginLeft: 20,
            letterSpacing: 0.5, textTransform: "uppercase",
            transition: "all .2s", border: `2px solid ${GOLD}`,
          }}
            onMouseEnter={(e) => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = GOLD; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = GOLD; e.currentTarget.style.color = WHITE; }}
          >
            Admissions
          </NavLink>
        </div>

        {/* Mobile toggle */}
        <button onClick={() => setMobileOpen(!mobileOpen)} className="mTog"
          style={{ display: "none", background: "none", border: "none", cursor: "pointer", flexDirection: "column", justifyContent: "center", alignItems: "center", gap: 5, padding: 8, minWidth: 44, minHeight: 44, marginRight: -8 }} aria-label={mobileOpen ? "Close menu" : "Open menu"} aria-expanded={mobileOpen}>
          {[0, 1, 2].map((j) => (
            <span key={j} style={{
              width: 24, height: 2.5, background: BLUE, borderRadius: 2, transition: ".3s",
              transform: mobileOpen && j === 0 ? "rotate(45deg) translate(5px,5px)" : mobileOpen && j === 2 ? "rotate(-45deg) translate(5px,-5px)" : "none",
              opacity: mobileOpen && j === 1 ? 0 : 1,
            }} />
          ))}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="mMenu" style={{ background: WHITE, borderTop: `1px solid ${G100}`, padding: "8px 20px 16px" }}>
          {NAV_LINKS.map((link) => (
            <NavLink key={link.to} to={link.to} onClick={() => setMobileOpen(false)}
              style={({ isActive }) => ({
                display: "block", padding: "14px 2px",
                color: isActive ? GOLD : G700,
                textDecoration: "none", fontFamily: BODY,
                fontWeight: 600, fontSize: 15,
                borderBottom: `1px solid ${G100}`,
              })}>
              {link.label}
            </NavLink>
          ))}
        </div>
      )}
    </nav>
  );
}
