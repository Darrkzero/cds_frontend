import { BLUE_DD, BLUE_D, GOLD_P, BODY } from "../constants/theme";

export default function TopBar() {
  return (
    <div style={{ background: BLUE_DD, color: GOLD_P, fontSize: 13, padding: "7px 0", borderBottom: `1px solid ${BLUE_D}` }}>
      <div style={{ maxWidth: 1920, margin: "0 auto", padding: "0 40px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 8 }}>
        <div style={{ display: "flex", gap: 24, alignItems: "center", flexWrap: "wrap" }}>
          <span style={{ fontFamily: BODY }}>📞 08169563758</span>
          <span style={{ fontFamily: BODY }}>✉️ info@creatorsdigitechschool.com</span>
        </div>
        <div style={{ display: "flex", gap: 16 }}>
          {["Facebook", "Instagram", "WhatsApp"].map((s, i) => (
            <a key={i} href="#" style={{ color: GOLD_P, textDecoration: "none", fontFamily: BODY, fontSize: 12, opacity: 0.85 }}>{s}</a>
          ))}
        </div>
      </div>
    </div>
  );
}
