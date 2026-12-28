import type { ReactNode } from "react";

// The Rajmudra picture style: a matchbox label. Mid-century Indian match labels
// put the machines and buildings of their day inside a bold printed frame with the
// maker's name in big letters. Ours are servers, chips and computers beside the
// projector, the shop and the post box. Flat colour, ink outlines, no gradients, no ornament.

export const C = {
  ink: "#0f1111", cream: "#fbf4e6", paper: "#fffdf7", orange: "#fe5100", marigold: "#ffb703",
  teal: "#0e9384", tealDark: "#0b7a6e", magenta: "#c90c69", indigo: "#231a5b", sky: "#bfe0dc", rust: "#c23400",
} as const;

export type Ground = "orange" | "marigold" | "teal" | "magenta" | "indigo" | "cream" | "sky";
const GROUND: Record<Ground, { bg: string; on: string }> = {
  orange: { bg: C.orange, on: C.ink },
  marigold: { bg: C.marigold, on: C.ink },
  teal: { bg: C.tealDark, on: C.paper },
  magenta: { bg: C.magenta, on: C.paper },
  indigo: { bg: C.indigo, on: C.paper },
  cream: { bg: C.cream, on: C.ink },
  sky: { bg: C.sky, on: C.ink },
};

// Drawing helpers. Every scene is 360 wide x 270 tall and stands on y=270.
const S = { stroke: C.ink, strokeWidth: 4, strokeLinejoin: "round", strokeLinecap: "round" } as const;
const B = (p: { x: number; y: number; w: number; h: number; f: string; r?: number }) => (
  <rect x={p.x} y={p.y} width={p.w} height={p.h} rx={p.r ?? 0} fill={p.f} {...S} />
);
const O = (p: { x: number; y: number; r: number; f: string }) => <circle cx={p.x} cy={p.y} r={p.r} fill={p.f} {...S} />;
const P = (p: { d: string; f?: string }) => <path d={p.d} fill={p.f ?? "none"} {...S} />;
const windows = (x: number, y: number, cols: number, rows: number, w: number, h: number, gx: number, gy: number, f: string) =>
  Array.from({ length: cols * rows }, (_, i) => (
    <rect key={i} x={x + (i % cols) * gx} y={y + Math.floor(i / cols) * gy} width={w} height={h} fill={f} />
  ));
const sun = (x: number, y: number, r: number, f: string = C.marigold) => <circle cx={x} cy={y} r={r} fill={f} />;

export const scenes = {
  server: (
    <>
      <P d="M0 270V246H360V270Z" f={C.ink} />
      {[34, 136, 238].map((x, r) => (
        <g key={x}>
          <B x={x} y={r === 1 ? 18 : 44} w={88} h={r === 1 ? 230 : 204} f={C.indigo} r={6} />
          {Array.from({ length: r === 1 ? 7 : 6 }, (_, i) => {
            const y = (r === 1 ? 32 : 58) + i * 30;
            return <g key={i}><rect x={x + 11} y={y} width={66} height={20} rx={2} fill={C.paper} /><circle cx={x + 21} cy={y + 10} r={4.5} fill={(i + r) % 3 ? C.teal : C.orange} /><circle cx={x + 34} cy={y + 10} r={4.5} fill={(i + r) % 4 ? C.marigold : C.magenta} /><path d={`M${x + 47} ${y + 7}H${x + 70}M${x + 47} ${y + 13}H${x + 70}`} stroke={C.ink} strokeWidth={2.5} /></g>;
          })}
        </g>
      ))}
    </>
  ),
  lighthouse: (
    <>
      <g><path d="M182 70L0 24V112Z" fill={C.marigold} /><path d="M198 70L360 34V104Z" fill={C.marigold} />
      <P d="M0 270V222Q45 206 90 222T180 222T270 222T360 222V270Z" f={C.teal} /></g>
      <P d="M110 270Q128 226 190 222T276 270Z" f={C.ink} />
      <P d="M160 232L172 96H208L220 232Z" f={C.paper} />
      <path d="M169 132H211L214 166H166ZM163 200H217L219 230H161Z" fill={C.orange} />
      <B x={162} y={84} w={56} h={12} f={C.ink} /><B x={174} y={54} w={32} h={30} f={C.marigold} />
      <P d="M168 54L190 32L212 54Z" f={C.orange} />
    </>
  ),
  chip: (
    <>
      <path d="M180 20V250M140 20V250M220 20V250M60 95H300M60 135H300M60 175H300" fill="none" {...S} strokeWidth={9} />
      <path d="M140 20H84V0M220 20H284V0M60 95H18V40M300 175H342V232M140 250H96V270M220 250H268V270" fill="none" {...S} strokeWidth={4} />
      {[[84, 6], [284, 6], [18, 40], [342, 232]].map(([x, y]) => <O key={`${x}${y}`} x={x} y={y} r={8} f={C.orange} />)}
      <B x={88} y={43} w={184} h={184} f={C.teal} r={12} /><B x={118} y={73} w={124} h={124} f={C.paper} r={6} />
      <circle cx={106} cy={61} r={6} fill={C.marigold} />
      <text x={180} y={158} textAnchor="middle" fontSize={66} fontWeight={800} fill={C.ink} style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}>AI</text>
    </>
  ),
  computer: (
    <>
      <B x={26} y={24} w={222} h={158} f={C.paper} r={10} /><B x={42} y={40} w={190} h={118} f={C.indigo} r={4} />
      <path d="M58 62H112M72 80H150M72 98H132M72 116H166M58 134H96" stroke={C.marigold} strokeWidth={7} strokeLinecap="round" /><path d="M124 62H176M162 80H200M144 98H214M178 116H198" stroke={C.sky} strokeWidth={7} strokeLinecap="round" />
      <P d="M114 182H160L170 216H104Z" f={C.orange} /><B x={78} y={214} w={118} h={12} f={C.ink} />
      <B x={262} y={40} w={76} h={196} f={C.orange} r={6} /><B x={274} y={54} w={52} h={16} f={C.paper} /><B x={274} y={78} w={52} h={10} f={C.ink} />
      <O x={300} y={122} r={11} f={C.marigold} /><path d="M276 160H324M276 174H324M276 188H324M276 202H324" stroke={C.ink} strokeWidth={4} />
      <P d="M36 238H232L246 264H22Z" f={C.teal} /><path d="M50 246H218M46 255H224" stroke={C.ink} strokeWidth={3} strokeDasharray="10 5" /><path d="M0 268H360" stroke={C.ink} strokeWidth={5} />
    </>
  ),
  database: (
    <>
      <path d="M118 150H180V74H232M180 150V222H232" fill="none" {...S} strokeWidth={6} />
      {[0, 1, 2].map((i) => <P key={i} d={`M26 ${188 - i * 56}V${226 - i * 56}A48 16 0 0 0 122 ${226 - i * 56}V${188 - i * 56}Z`} f={[C.teal, C.orange, C.marigold][i]} />)}
      {[0, 1, 2].map((i) => <ellipse key={i} cx={74} cy={188 - i * 56} rx={48} ry={16} fill={[C.teal, C.orange, C.marigold][i]} {...S} />)}
      <B x={230} y={32} w={104} h={84} f={C.paper} r={6} /><path d="M246 98V80M264 98V62M282 98V72M300 98V50M318 98V66" stroke={C.magenta} strokeWidth={9} />
      <B x={230} y={174} w={104} h={84} f={C.paper} r={6} /><path d="M230 198H334M264 174V258M298 174V258M230 228H334" stroke={C.ink} strokeWidth={4} /><rect x={266} y={200} width={30} height={26} fill={C.marigold} />
    </>
  ),
  laptop: (
    <>
      <B x={56} y={28} w={248} h={176} f={C.ink} r={12} /><B x={70} y={42} w={220} h={148} f={C.paper} r={3} />
      <path d="M70 62H290" stroke={C.ink} strokeWidth={4} />{[82, 95, 108].map((x, i) => <circle key={x} cx={x} cy={52} r={4} fill={[C.orange, C.marigold, C.teal][i]} />)}
      <rect x={82} y={74} width={112} height={56} fill={C.orange} /><path d="M206 80H276M206 95H262M206 110H270" stroke={C.ink} strokeWidth={6} /><rect x={206} y={120} width={40} height={12} fill={C.teal} />
      {[C.marigold, C.magenta, C.teal].map((f, i) => <rect key={f} x={82 + i * 67} y={142} width={58} height={36} fill={f} />)}
      <P d="M24 204H336L352 236Q352 244 342 244H18Q8 244 8 236Z" f={C.sky} /><path d="M146 206H214L210 218H150Z" fill={C.ink} /><path d="M0 256H360" stroke={C.ink} strokeWidth={5} />
    </>
  ),
  projector: (
    <>
      <path d="M150 128L0 40V236Z" fill={C.marigold} />
      <O x={196} y={62} r={42} f={C.orange} /><O x={284} y={74} r={34} f={C.teal} />
      {[[196, 62, 22], [284, 74, 18]].map(([x, y, d]) => [0, 120, 240].map((a) => (
        <circle key={`${x}${a}`} cx={Math.round(x + d * Math.cos((a * Math.PI) / 180))} cy={Math.round(y + d * Math.sin((a * Math.PI) / 180))} r={8} fill={C.ink} />
      )))}
      <B x={172} y={104} w={136} h={86} f={C.paper} r={6} /><B x={138} y={122} w={36} h={40} f={C.ink} />
      <O x={240} y={148} r={22} f={C.magenta} />
      <path d="M208 190L176 270M272 190L304 270M240 190V270" fill="none" {...S} strokeWidth={8} />
    </>
  ),
  loudspeaker: (
    <>
      <path d="M20 60L70 82M6 128H62M20 196L70 172" fill="none" stroke={C.marigold} strokeWidth={12} strokeLinecap="round" />
      <P d="M206 104L94 44V212L206 152Z" f={C.orange} /><ellipse cx={94} cy={128} rx={20} ry={84} fill={C.paper} {...S} />
      <B x={204} y={100} w={48} h={56} f={C.ink} r={6} /><P d="M252 116Q296 112 296 150V270H276V156Q276 138 252 140Z" f={C.teal} />
      <B x={240} y={256} w={92} h={14} f={C.ink} />
    </>
  ),
  signboard: (
    <>
      <B x={58} y={28} w={244} h={120} f={C.paper} r={4} /><B x={70} y={40} w={220} h={96} f={C.magenta} r={2} />
      <text x={180} y={107} textAnchor="middle" fontSize={56} fontWeight={800} fill={C.marigold} style={{ fontFamily: "'Anek Devanagari', sans-serif" }}>रंगकाम</text>
      <path d="M92 148L70 270M268 148L290 270M80 214H280" fill="none" {...S} strokeWidth={8} />
      <g transform="rotate(38 262 150)"><B x={254} y={116} w={16} h={96} f={C.orange} r={4} /><B x={250} y={94} w={24} h={26} f={C.ink} /><P d="M250 94Q262 60 274 94Z" f={C.marigold} /></g>
      <B x={150} y={230} w={52} h={40} f={C.teal} r={4} /><path d="M150 242H202" stroke={C.ink} strokeWidth={4} />
    </>
  ),
  bioscope: (
    <>
      <B x={62} y={92} w={236} h={112} f={C.orange} r={4} />
      {[112, 180, 248].map((x, i) => <g key={x}><O x={x} y={148} r={28} f={C.ink} /><circle cx={x} cy={148} r={15} fill={[C.marigold, C.sky, C.paper][i]} /></g>)}
      <P d="M50 92L86 46H274L310 92Z" f={C.teal} /><path d="M126 46L112 92M180 46V92M234 46L248 92" stroke={C.ink} strokeWidth={4} />
      <path d="M92 204L64 270M268 204L296 270M136 204L152 270M224 204L208 270" fill="none" {...S} strokeWidth={8} />
      <path d="M298 128H326V108" fill="none" {...S} strokeWidth={6} /><circle cx={326} cy={102} r={8} fill={C.ink} />
    </>
  ),
  shop: (
    <>
      <B x={50} y={98} w={260} h={172} f={C.paper} /><B x={50} y={30} w={260} h={42} f={C.indigo} />
      <text x={180} y={61} textAnchor="middle" fontSize={28} fontWeight={800} fill={C.marigold} style={{ fontFamily: "'Anek Devanagari', sans-serif" }}>दुकान</text>
      {[0, 1, 2, 3, 4, 5].map((i) => <P key={i} d={`M${38 + i * 47.4} 72H${38 + (i + 1) * 47.4}V108a23.7 20 0 0 1-47.4 0Z`} f={i % 2 ? C.paper : C.orange} />)}
      <B x={74} y={152} w={132} h={74} f={C.sky} /><B x={228} y={150} w={58} h={120} f={C.teal} /><circle cx={276} cy={212} r={5} fill={C.ink} />
      <O x={108} y={206} r={16} f={C.marigold} /><O x={144} y={206} r={16} f={C.orange} /><O x={176} y={210} r={13} f={C.magenta} />
      <B x={62} y={226} w={156} h={44} f={C.orange} />
    </>
  ),
  train: (
    <>
      {sun(300, 62, 36)}
      <P d="M0 270V206L70 170L150 206L236 168L360 210V270Z" f={C.teal} />
      <B x={-10} y={140} w={150} h={90} f={C.magenta} /><B x={146} y={140} w={110} h={90} f={C.magenta} />
      <P d="M262 140H314Q350 150 354 230H262Z" f={C.orange} />
      {windows(12, 156, 3, 1, 28, 28, 40, 0, C.paper)}{windows(162, 156, 2, 1, 32, 28, 46, 0, C.paper)}
      <path d="M282 154H312Q326 160 330 182H282Z" fill={C.paper} /><path d="M0 206H352" stroke={C.marigold} strokeWidth={8} />
      {[24, 104, 172, 232, 288, 326].map((x) => <O key={x} x={x} y={238} r={13} f={C.ink} />)}<path d="M0 256H360" stroke={C.ink} strokeWidth={8} />
    </>
  ),
  fort: (
    <>
      {sun(180, 92, 62)}
      <path d="M180 118V30" stroke={C.ink} strokeWidth={5} /><path d="M182 30L224 45L182 60Z" fill={C.magenta} />
      <B x={20} y={184} w={320} h={86} f={C.rust} />
      {Array.from({ length: 11 }, (_, i) => <rect key={i} x={20 + i * 30} y={170} width={18} height={18} fill={C.rust} />)}
      <B x={86} y={128} w={54} h={142} f={C.orange} /><B x={220} y={128} w={54} h={142} f={C.orange} /><B x={136} y={114} w={88} h={156} f={C.orange} />
      {[86, 108, 126, 142, 164, 186, 208, 224, 246, 262].map((x) => <rect key={x} x={x} y={x > 136 && x < 220 ? 100 : 114} width={13} height={16} fill={C.orange} />)}
      <P d="M154 270V200A26 30 0 0 1 206 200V270Z" f={C.ink} /><path d="M106 160V178M254 160V178" stroke={C.ink} strokeWidth={8} />
    </>
  ),
  postbox: (
    <>
      <P d="M112 82Q112 34 180 34T248 82Z" f={C.orange} /><B x={120} y={82} w={120} h={164} f={C.orange} /><B x={106} y={76} w={148} h={18} f={C.ink} r={4} />
      <B x={142} y={116} w={76} h={14} f={C.ink} r={4} /><B x={146} y={150} w={68} h={48} f={C.paper} /><path d="M156 164H204M156 176H204M156 188H188" stroke={C.ink} strokeWidth={4} />
      <B x={104} y={244} w={152} h={26} f={C.ink} />
      <g transform="rotate(-14 292 96)"><B x={256} y={70} w={76} h={52} f={C.paper} /><path d="M256 70L294 100L332 70" fill="none" {...S} /></g>
    </>
  ),
  radio: (
    <>
      <path d="M250 60L308 14" stroke={C.ink} strokeWidth={6} strokeLinecap="round" /><circle cx={308} cy={14} r={7} fill={C.orange} />
      <B x={40} y={60} w={280} h={186} f={C.orange} r={18} /><B x={62} y={84} w={148} h={138} f={C.paper} r={10} />
      {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M76 ${102 + i * 15}H196`} stroke={C.ink} strokeWidth={5} />)}
      <B x={226} y={84} w={76} h={40} f={C.marigold} r={4} /><path d="M236 104H292M272 92V116" stroke={C.ink} strokeWidth={4} />
      <O x={264} y={170} r={30} f={C.ink} /><path d="M264 170L282 152" stroke={C.marigold} strokeWidth={6} strokeLinecap="round" /><B x={64} y={246} w={32} h={24} f={C.ink} /><B x={264} y={246} w={32} h={24} f={C.ink} />
    </>
  ),
  bridge: (
    <>
      {sun(180, 70, 44)}
      <P d="M0 270V228Q45 214 90 228T180 228T270 228T360 228V270Z" f={C.teal} />
      <path d="M84 230V44M276 230V44M60 230V44M300 230V44M60 70H84M60 110H84M60 150H84M276 70H300M276 110H300M276 150H300" fill="none" {...S} strokeWidth={8} />
      <path d="M0 164L72 48Q180 170 288 48L360 164" fill="none" {...S} strokeWidth={6} />
      {[24, 48, 112, 140, 180, 220, 248, 312, 336].map((x) => { const y = x < 72 ? 164 - (x / 72) * 116 : x > 288 ? 48 + ((x - 288) / 72) * 116 : 48 + 61 * (1 - ((x - 180) / 108) ** 2); return <path key={x} d={`M${x} ${y.toFixed(0)}V186`} stroke={C.ink} strokeWidth={3} />; })}
      <B x={-6} y={184} w={372} h={18} f={C.orange} />
    </>
  ),
  school: (
    <>
      <path d="M180 60V14" stroke={C.ink} strokeWidth={5} /><path d="M182 14L222 28L182 42Z" fill={C.orange} />
      <B x={36} y={136} w={288} h={134} f={C.paper} /><P d="M112 136L180 60L248 136Z" f={C.orange} /><B x={120} y={136} w={120} h={134} f={C.marigold} />
      <O x={180} y={110} r={14} f={C.paper} />{windows(54, 160, 2, 2, 22, 30, 34, 46, C.teal)}{windows(254, 160, 2, 2, 22, 30, 34, 46, C.teal)}
      <P d="M156 270V204A24 24 0 0 1 204 204V270Z" f={C.ink} />
    </>
  ),
  ticket: (
    <>
      <g transform="rotate(-9 180 140)">
        <P d="M52 82H308V116a22 22 0 0 0 0 44V196H52V160a22 22 0 0 0 0-44Z" f={C.paper} /><path d="M236 92V188" stroke={C.ink} strokeWidth={5} strokeDasharray="2 14" strokeLinecap="round" />
        <text x={150} y={134} textAnchor="middle" fontSize={36} fontWeight={800} fill={C.ink} style={{ fontFamily: "'Anek Devanagari', sans-serif" }}>प्रवेश</text>
        <path d="M100 156H200M100 172H168" stroke={C.orange} strokeWidth={7} />
        {windows(252, 108, 3, 5, 8, 8, 13, 14, C.ink)}
      </g>
    </>
  ),
  truck: (
    <>
      {sun(70, 72, 36)}
      <P d="M0 270V250H360V270Z" f={C.ink} />
      <B x={34} y={106} w={186} h={118} f={C.orange} /><B x={46} y={118} w={162} h={26} f={C.teal} /><path d="M46 162H208M46 184H208" stroke={C.ink} strokeWidth={4} />
      <text x={127} y={138} textAnchor="middle" fontSize={17} fontWeight={800} fill={C.paper} style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}>HORN OK PLEASE</text>
      <P d="M220 132H280L318 176V224H220Z" f={C.marigold} /><P d="M240 146H274L298 176H240Z" f={C.paper} />
      <O x={84} y={232} r={26} f={C.ink} /><O x={266} y={232} r={26} f={C.ink} /><circle cx={84} cy={232} r={9} fill={C.paper} /><circle cx={266} cy={232} r={9} fill={C.paper} />
    </>
  ),
  ledger: (
    <>
      <B x={56} y={66} w={248} h={182} f={C.orange} r={6} /><P d="M70 56H176V234H70Z" f={C.paper} /><P d="M184 56H290V234H184Z" f={C.paper} />
      {[84, 106, 128, 150, 172, 194].map((y) => <path key={y} d={`M84 ${y}H162M198 ${y}H276`} stroke={C.teal} strokeWidth={4} />)}
      <text x={237} y={222} textAnchor="middle" fontSize={34} fontWeight={800} fill={C.magenta} style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}>₹</text>
      <g transform="rotate(24 300 90)"><B x={292} y={20} w={16} h={120} f={C.marigold} r={3} /><P d="M292 140L300 162L308 140Z" f={C.ink} /></g>
    </>
  ),
  key: (
    <>
      <B x={104} y={112} w={152} h={132} f={C.orange} r={10} /><path d="M132 112V82A48 48 0 0 1 228 82V112" fill="none" stroke={C.ink} strokeWidth={24} /><path d="M132 112V82A48 48 0 0 1 228 82V112" fill="none" stroke={C.paper} strokeWidth={14} />
      <circle cx={180} cy={166} r={16} fill={C.ink} /><path d="M172 170H188L194 214H166Z" fill={C.ink} />
      <g transform="translate(22 224)"><O x={18} y={14} r={16} f={C.marigold} /><path d="M34 14H84M66 14V30M80 14V26" stroke={C.ink} strokeWidth={8} /></g>
    </>
  ),
  clock: (
    <>
      <P d="M126 70L180 14L234 70Z" f={C.orange} /><B x={132} y={70} w={96} h={200} f={C.paper} /><O x={180} y={122} r={36} f={C.marigold} />
      <path d="M180 122V98M180 122L198 134" stroke={C.ink} strokeWidth={6} strokeLinecap="round" /><path d="M132 176H228M132 188H228" stroke={C.ink} strokeWidth={4} />
      <P d="M160 270V226A20 20 0 0 1 200 226V270Z" f={C.ink} /><B x={30} y={204} w={102} h={66} f={C.teal} /><B x={228} y={204} w={102} h={66} f={C.teal} />
      {windows(46, 222, 3, 1, 16, 28, 27, 0, C.paper)}{windows(246, 222, 3, 1, 16, 28, 27, 0, C.paper)}
    </>
  ),
  cup: (
    <>
      <path d="M150 74q-18-20 0-36t0-30M190 74q-18-20 0-36t0-30" fill="none" stroke={C.marigold} strokeWidth={10} strokeLinecap="round" />
      <P d="M100 92H240L222 224H118Z" f={C.paper} /><path d="M109 146H231L224 206H116Z" fill={C.orange} /><path d="M126 92L136 224M170 92V224M214 92L204 224" stroke={C.ink} strokeWidth={3} />
      <ellipse cx={170} cy={92} rx={70} ry={12} fill={C.rust} {...S} /><P d="M70 224H270Q258 250 230 250H110Q82 250 70 224Z" f={C.teal} />
      <O x={288} y={236} r={14} f={C.marigold} /><O x={314} y={244} r={11} f={C.marigold} />
    </>
  ),
  drawing: (
    <>
      <B x={40} y={40} w={280} h={180} f={C.indigo} r={4} /><path d="M70 190V120L120 84L170 120V190ZM170 190V140H270V190M96 190V150H128V190M192 156H214V172H192ZM232 156H254V172H232Z" fill="none" stroke={C.sky} strokeWidth={4} />
      <path d="M70 206H270M70 200V212M270 200V212" stroke={C.marigold} strokeWidth={3} />
      <g transform="rotate(-24 260 210)"><P d="M168 198H352V222H168Z" f={C.marigold} />{Array.from({ length: 11 }, (_, i) => <path key={i} d={`M${180 + i * 16} 198V${i % 2 ? 206 : 211}`} stroke={C.ink} strokeWidth={3} />)}</g>
    </>
  ),
  cricket: (
    <>
      {sun(82, 74, 38)}<P d="M0 270V236Q180 214 360 236V270Z" f={C.teal} />
      {[156, 180, 204].map((x) => <B key={x} x={x} y={104} w={12} h={142} f={C.marigold} r={3} />)}<path d="M158 100H190M184 96H216" stroke={C.ink} strokeWidth={7} strokeLinecap="round" />
      <g transform="rotate(26 268 160)"><B x={252} y={96} w={36} h={136} f={C.paper} r={8} /><B x={264} y={40} w={12} h={58} f={C.ink} r={3} /></g>
      <O x={92} y={228} r={19} f={C.orange} /><path d="M80 216Q94 228 84 244" fill="none" stroke={C.paper} strokeWidth={3} />
    </>
  ),
  map: (
    <>
      <P d="M36 74L128 44L232 74L324 44V220L232 250L128 220L36 250Z" f={C.paper} /><path d="M128 44V220M232 74V250" stroke={C.ink} strokeWidth={4} />
      <path d="M60 210Q100 150 150 180T230 140T300 90" fill="none" stroke={C.teal} strokeWidth={10} strokeLinecap="round" /><path d="M60 110L112 96M250 200L306 184M150 90L210 108" stroke={C.marigold} strokeWidth={8} />
      <P d="M178 168C140 122 146 74 178 74S216 122 178 168Z" f={C.orange} /><circle cx={178} cy={108} r={12} fill={C.paper} />
    </>
  ),
  press: (
    <>
      <B x={60} y={120} w={240} h={106} f={C.teal} r={6} /><O x={118} y={120} r={38} f={C.orange} /><O x={196} y={108} r={48} f={C.marigold} />
      <path d="M118 120L140 104M196 108L222 82" stroke={C.ink} strokeWidth={6} strokeLinecap="round" />
      <P d="M236 152H340L324 200H236Z" f={C.paper} /><path d="M250 166H318M250 180H314" stroke={C.ink} strokeWidth={4} /><path d="M40 60H152V92" fill="none" {...S} strokeWidth={6} /><B x={28} y={46} w={70} h={52} f={C.paper} />
      <B x={84} y={226} w={24} h={44} f={C.ink} /><B x={252} y={226} w={24} h={44} f={C.ink} />
    </>
  ),
  desk: (
    <>
      <B x={20} y={176} w={320} h={18} f={C.orange} /><path d="M46 194V270M314 194V270" stroke={C.ink} strokeWidth={10} />
      <B x={104} y={88} w={128} h={78} f={C.ink} r={6} /><B x={114} y={98} w={108} h={58} f={C.sky} /><path d="M126 114H168M126 128H190M126 142H156" stroke={C.ink} strokeWidth={5} strokeLinecap="round" />
      <P d="M86 166H250L262 176H74Z" f={C.paper} />
      <P d="M276 140H308L304 176H280Z" f={C.paper} /><path d="M281 150H303L302 164H282Z" fill={C.rust} /><path d="M286 132q-8-9 0-18M298 132q-8-9 0-18" fill="none" stroke={C.marigold} strokeWidth={6} strokeLinecap="round" />
      <path d="M52 176V96L82 58" fill="none" {...S} strokeWidth={7} /><P d="M66 40L104 62L82 88Z" f={C.marigold} />
      <B x={130} y={210} w={84} h={12} f={C.teal} r={4} /><path d="M172 222V256M148 270L172 254L196 270" fill="none" {...S} strokeWidth={8} />
    </>
  ),
  phone: (
    <>
      <B x={116} y={16} w={128} h={238} f={C.ink} r={18} /><B x={126} y={34} w={108} h={194} f={C.magenta} r={6} />
      <circle cx={180} cy={112} r={40} fill={C.marigold} /><P d="M168 92L202 112L168 132Z" f={C.paper} /><path d="M138 190H196M138 206H178" stroke={C.paper} strokeWidth={7} strokeLinecap="round" />
      <P d="M214 164c-9-13-26 1 0 19c26-18 9-32 0-19Z" f={C.orange} /><circle cx={180} cy={242} r={5} fill={C.paper} />
      <path d="M92 70Q66 128 92 190M66 50Q28 128 66 208M268 70Q294 128 268 190M294 50Q332 128 294 208" fill="none" stroke={C.orange} strokeWidth={9} strokeLinecap="round" />
    </>
  ),
  parcel: (
    <>
      <B x={40} y={150} w={132} h={110} f={C.marigold} /><path d="M40 150H172M94 150V260M118 150V260" stroke={C.ink} strokeWidth={4} /><rect x={96} y={152} width={20} height={106} fill={C.orange} />
      <B x={188} y={128} w={136} h={132} f={C.paper} /><rect x={246} y={130} width={20} height={128} fill={C.teal} /><path d="M246 128V260M266 128V260" stroke={C.ink} strokeWidth={4} /><path d="M202 226H232M202 238H224" stroke={C.ink} strokeWidth={5} />
      <B x={106} y={54} w={112} h={74} f={C.orange} /><rect x={152} y={56} width={18} height={70} fill={C.paper} /><path d="M152 54V128M170 54V128" stroke={C.ink} strokeWidth={4} /><P d="M161 54Q132 22 124 42Q124 54 161 54Q198 54 198 42Q190 22 161 54Z" f={C.magenta} />
      <path d="M96 128H228V150" fill="none" {...S} /><path d="M10 262H350" stroke={C.ink} strokeWidth={6} />
    </>
  ),
  chart: (
    <>
      <path d="M96 230L70 270M264 230L290 270M180 230V270" stroke={C.ink} strokeWidth={8} strokeLinecap="round" /><B x={34} y={26} w={292} h={204} f={C.paper} r={6} />
      <path d="M62 200H300M62 52V200" stroke={C.ink} strokeWidth={5} strokeLinecap="round" />
      <B x={82} y={150} w={34} h={50} f={C.sky} /><B x={132} y={128} w={34} h={72} f={C.teal} /><B x={182} y={138} w={34} h={62} f={C.marigold} /><B x={232} y={86} w={34} h={114} f={C.orange} />
      <path d="M84 124L148 96L198 108L284 50" fill="none" stroke={C.magenta} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" /><P d="M296 42L288 70L268 50Z" f={C.magenta} />
    </>
  ),
  receipt: (
    <>
      <P d="M98 22H262V250L242 236L222 250L201 236L180 250L159 236L138 250L118 236L98 250Z" f={C.paper} />
      <text x={180} y={86} textAnchor="middle" fontSize={54} fontWeight={800} fill={C.orange} style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}>₹</text>
      <path d="M122 112H190M122 134H206M122 156H176M222 112H238M222 134H238M222 156H238" stroke={C.ink} strokeWidth={5} strokeLinecap="round" /><path d="M118 176H242" stroke={C.ink} strokeWidth={4} strokeDasharray="8 7" />
      <g transform="rotate(-14 214 196)"><rect x={156} y={184} width={96} height={34} rx={5} fill="none" stroke={C.tealDark} strokeWidth={6} /><text x={204} y={209} textAnchor="middle" fontSize={22} fontWeight={800} fill={C.tealDark} style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}>PAID</text></g>
    </>
  ),
} satisfies Record<string, ReactNode>;

export type Scene = keyof typeof scenes;

/** A framed picture. `name` is set in big letters at the foot, like the maker's name on a matchbox. */
export function Label({
  scene, name, ground = "marigold", left = "Rajmudra", right = "Nagpur", className, title,
}: { scene: Scene; name: string; ground?: Ground; left?: string; right?: string; className?: string; title?: string }) {
  const g = GROUND[ground];
  const size = Math.min(62, Math.floor(800 / Math.max(name.length, 6)));
  return (
    <svg viewBox="0 0 440 500" className={className} role="img" aria-label={title ?? `${name}, illustration in the style of an Indian matchbox label`}>
      <rect x="4" y="4" width="432" height="492" rx="14" fill={C.paper} stroke={C.ink} strokeWidth="6" />
      <rect x="20" y="20" width="400" height="460" rx="6" fill={g.bg} stroke={C.ink} strokeWidth="4" />
      <g fill={g.on} fontSize="19" fontWeight="700" style={{ fontFamily: "'Bricolage Grotesque', sans-serif", fontStretch: "82%" }}>
        <text x="40" y="52">{left}</text><text x="400" y="52" textAnchor="end">{right}</text>
      </g>
      <clipPath id="label-scene"><rect x="22" y="76" width="396" height="300" /></clipPath>
      <g clipPath="url(#label-scene)"><g transform="translate(22 79) scale(1.1)">{scenes[scene]}</g></g>
      <path d="M20 376H420V474a6 6 0 0 1-6 6H26a6 6 0 0 1-6-6Z" fill={C.ink} />
      <text x="220" y={428 + size * 0.34} textAnchor="middle" fontSize={size} fontWeight="800" fill={C.paper} style={{ fontFamily: "'Bricolage Grotesque', sans-serif", fontStretch: "80%", letterSpacing: "-0.01em" }}>{name}</text>
    </svg>
  );
}

/** The scene alone, for small tiles that already have a coloured background. */
export function SceneArt({ scene, className }: { scene: Scene; className?: string }) {
  return <svg viewBox="0 0 360 270" className={className} aria-hidden>{scenes[scene]}</svg>;
}
