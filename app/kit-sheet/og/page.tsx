import { SceneArt, type Scene } from "@/components/kit/label";
const cards: [string, Scene, string, string, string][] = [
  ["home", "fort", "#ffb703", "#0f1111", "We build the digital infrastructure your business runs on."],
  ["infrastructure", "server", "#ffb703", "#0f1111", "AI agents, software and websites that do the daily work."],
  ["media", "projector", "#fe5100", "#0f1111", "A multimedia agency for brands that want to be noticed."],
  ["services", "train", "#bfe0dc", "#0f1111", "Planned, built and run by one team in Nagpur."],
  ["product", "computer", "#231a5b", "#fffdf7", "Our own software, built and run here."],
  ["case-study", "bridge", "#ffb703", "#0f1111", "Work you can open and check."],
  ["about", "fort", "#0b7a6e", "#fffdf7", "The people behind Rajmudra."],
  ["contact", "postbox", "#ffb703", "#0f1111", "Tell us what your team does by hand."],
  ["blog", "press", "#fbf4e6", "#0f1111", "Notes from the workshop."],
  ["legal", "ledger", "#bfe0dc", "#0f1111", "Policies and company details."],
];
export default function Og() {
  return <>{cards.map(([id, scene, bg, on, t]) => (
    <div key={id} id={id} style={{ width: 1200, height: 630, background: "#fffdf7", padding: 18, boxSizing: "border-box" }}>
      <div style={{ background: bg, color: on, border: "6px solid #0f1111", borderRadius: 14, height: "100%", display: "grid", gridTemplateColumns: "1.12fr .88fr", overflow: "hidden" }}>
        <div style={{ padding: "46px 24px 42px 52px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
          <p style={{ fontSize: 40, fontWeight: 800, fontFamily: "var(--font-display)" }}>Rajmudra</p>
          <p style={{ fontSize: t.length > 45 ? 68 : 82, lineHeight: 0.98, fontWeight: 800, letterSpacing: "-0.03em", fontFamily: "var(--font-display)", fontStretch: "84%" }}>{t}</p>
          <p style={{ fontSize: 26, fontWeight: 600 }}>rajmudramedia.com</p>
        </div>
        <div style={{ display: "flex", alignItems: "flex-end", borderLeft: "6px solid #0f1111" }}><SceneArt scene={scene} className="w-full" /></div>
      </div>
    </div>
  ))}</>;
}
