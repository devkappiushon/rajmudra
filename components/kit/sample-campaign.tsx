import { C } from "@/components/kit/label";

// A made-up brand, drawn by us, to show how one idea moves across formats.
// It is labelled as invented on the page. Replace pieces with real client work
// as it arrives.
const D = { fontFamily: "'Anek Devanagari', sans-serif", fontWeight: 800 } as const;
const E = { fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: 800, fontStretch: "82%" } as const;
const S = { stroke: C.ink, strokeWidth: 4, strokeLinejoin: "round", strokeLinecap: "round" } as const;

const Orange = ({ r = 40, leaf = true }: { r?: number; leaf?: boolean }) => (
  <g><circle r={r} fill={C.orange} {...S} /><path d={`M${-r * 0.5} ${-r * 0.2}Q${-r * 0.35} ${-r * 0.65} ${r * 0.05} ${-r * 0.66}`} fill="none" stroke={C.paper} strokeWidth={r * 0.13} strokeLinecap="round" />{leaf && <path d={`M0 ${-r}Q${r * 0.2} ${-r * 1.7} ${r * 0.95} ${-r * 1.5}Q${r * 0.8} ${-r * 0.95} 0 ${-r}Z`} fill={C.teal} {...S} />}</g>
);
const Bottle = () => (
  <g>
    <path d="M-20 -150H20V-112Q20 -92 38 -70Q46 -58 46 -40V132Q46 150 28 150H-28Q-46 150 -46 132V-40Q-46 -58 -38 -70Q-20 -92 -20 -112Z" fill={C.marigold} {...S} />
    <rect x="-25" y="-166" width="50" height="20" rx="5" fill={C.magenta} {...S} /><path d="M-46 -26H46V88H-46Z" fill={C.paper} {...S} />
    <g transform="translate(0 6)"><Orange r={17} /></g><text y="60" textAnchor="middle" fontSize="31" fill={C.magenta} style={D}>संत्रा</text><text y="79" textAnchor="middle" fontSize="14" fill={C.ink} style={E}>SODA</text>
    <circle cx="-22" cy="112" r="5" fill={C.paper} /><circle cx="12" cy="122" r="4" fill={C.paper} /><circle cx="26" cy="104" r="6" fill={C.paper} /><path d="M-34 -36V-46Q-33 -56 -26 -66" fill="none" stroke={C.paper} strokeWidth="6" strokeLinecap="round" />
  </g>
);

function Piece({ title, note, className, children }: { title: string; note: string; className?: string; children: React.ReactNode }) {
  return (
    <figure className={`flex flex-col overflow-hidden rounded-xl border-[3px] border-[#0f1111] bg-[#fffdf7] ${className ?? ""}`}>
      <div className="k-square flex min-h-0 flex-1 border-b-[3px] border-[#0f1111]">{children}</div>
      <figcaption className="px-5 py-4"><span className="font-bold">{title}</span><span className="block text-[15px] leading-snug text-muted-foreground">{note}</span></figcaption>
    </figure>
  );
}
const art = "block h-full w-full";

export const Hoarding = () => (
  <svg viewBox="0 0 760 360" className={art} preserveAspectRatio="xMidYMid slice" role="img" aria-label="Roadside hoarding in Marathi: Nagpur's summer will cool down"><rect width="760" height="360" fill={C.sky} /><rect y="318" width="760" height="42" fill={C.ink} /><path d="M0 338H760" stroke={C.marigold} strokeWidth="5" strokeDasharray="34 24" />
              <path d="M150 262V322M610 262V322" stroke={C.ink} strokeWidth="14" /><rect x="60" y="34" width="640" height="232" rx="6" fill={C.magenta} {...S} strokeWidth={6} />
              <text x="96" y="130" fontSize="66" fill={C.paper} style={D}>नागपूरचा उन्हाळा.</text><text x="96" y="216" fontSize="66" fill={C.marigold} style={D}>थंड पडेल.</text><g transform="translate(626 176) rotate(12) scale(.9)"><Bottle /></g></svg>
);
const Reel = () => (
  <svg viewBox="0 0 360 520" className={art} preserveAspectRatio="xMidYMid slice" role="img" aria-label="A vertical reel of the bottle shaking and its cap flying off"><rect width="360" height="520" fill={C.indigo} /><rect x="66" y="30" width="228" height="460" rx="30" fill={C.ink} /><rect x="80" y="54" width="200" height="404" rx="10" fill={C.orange} />
              <clipPath id="reel-screen"><rect x="80" y="54" width="200" height="404" /></clipPath><g clipPath="url(#reel-screen)">{[0, 45, 90, 135, 180, 225, 270, 315].map((a) => <path key={a} d="M180 280L140 -20H220Z" fill={C.marigold} transform={`rotate(${a} 180 280)`} />)}</g><rect x="80" y="30" width="200" height="24" fill={C.ink} /><rect x="80" y="458" width="200" height="24" fill={C.ink} />
              <g className="k-shake" style={{ transformOrigin: "180px 420px" }}><g transform="translate(180 290) scale(.9)"><Bottle /></g></g>
              {[[130, 120], [226, 104], [178, 82], [246, 160], [112, 168]].map(([x, y], i) => <circle key={i} className="k-fizz" style={{ animationDelay: `${i * 0.3}s` }} cx={x} cy={y} r={7 + (i % 3) * 3} fill={C.paper} />)}<circle cx="180" cy="474" r="7" fill={C.paper} /></svg>
);

export function SampleCampaign() {
  return (
    <section className="bg-[var(--desi-cream)]">
      <div className="mx-auto w-full max-w-6xl px-6 py-16 md:py-24">
        <h2 className="k-h2 max-w-3xl">One idea, carried everywhere</h2>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-foreground/75">Santra Soda isn&apos;t a client. We invented an orange soda from the orange city and drew it here, so you can see what we mean by one brand across every format.</p>
        <div className="mt-10 grid gap-5 md:grid-cols-6">
          <Piece title="The name and logo" note="Reads from across the road, in Marathi first" className="md:col-span-2">
            <svg viewBox="0 0 360 360" className={art} preserveAspectRatio="xMidYMid slice" role="img" aria-label="Santra Soda logo: an orange with a leaf above the name in Marathi"><rect width="360" height="360" fill={C.marigold} /><g transform="translate(180 116)"><Orange r={52} /></g><text x="180" y="270" textAnchor="middle" fontSize="104" fill={C.magenta} style={D}>संत्रा</text><text x="180" y="318" textAnchor="middle" fontSize="42" fill={C.ink} style={E}>SODA</text></svg>
          </Piece>
          <Piece title="The hoarding" note="Four words, because nobody reads a hoarding twice" className="md:col-span-4">
            <Hoarding />
          </Piece>
          <Piece title="The reel" note="Six seconds: shake, pop, pour" className="md:col-span-2">
            <Reel />
          </Piece>
          <Piece title="The post" note="Same colours, one joke, no clutter" className="md:col-span-2">
            <svg viewBox="0 0 360 520" className={art} preserveAspectRatio="xMidYMid slice" role="img" aria-label="A social post with four oranges, one wearing sunglasses"><rect width="360" height="520" fill={C.teal} /><text x="180" y="96" textAnchor="middle" fontSize="42" fill={C.paper} style={E}>45 degrees.</text><text x="180" y="142" textAnchor="middle" fontSize="42" fill={C.marigold} style={E}>Still chilled.</text>
              <g transform="translate(104 262)"><Orange r={52} /></g><g transform="translate(256 262)"><Orange r={52} /></g><g transform="translate(104 408)"><Orange r={52} /></g><g transform="translate(256 408)"><Orange r={52} /><path d="M-46 -10H46M-40 -10Q-38 14 -20 14T-4 -10M4 -10Q6 14 24 14T40 -10" fill={C.ink} stroke={C.ink} strokeWidth="6" /><path d="M-14 27Q2 38 18 27" fill="none" {...S} /></g></svg>
          </Piece>
          <Piece title="The crate" note="Packaging that advertises on the shop floor" className="md:col-span-2">
            <svg viewBox="0 0 360 520" className={art} preserveAspectRatio="xMidYMid slice" role="img" aria-label="A printed crate with six bottles"><rect width="360" height="520" fill={C.cream} />{[82, 180, 278].map((x) => <g key={x} transform={`translate(${x} 236) scale(.86)`}><Bottle /></g>)}<path d="M26 268H334L318 462H42Z" fill={C.orange} {...S} strokeWidth={5} /><rect x="118" y="292" width="124" height="34" rx="17" fill={C.ink} /><text x="180" y="410" textAnchor="middle" fontSize="82" fill={C.paper} style={D}>संत्रा</text><path d="M14 464H346" stroke={C.ink} strokeWidth="6" strokeLinecap="round" /></svg>
          </Piece>
        </div>
      </div>
    </section>
  );
}
