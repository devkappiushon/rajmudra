import Link from "next/link";
import { SceneArt, type Scene } from "@/components/kit/label";

// How the pieces of a business's digital infrastructure join up: work comes in
// on the left, gets handled in the middle and is recorded on the right.
type Node = { scene: Scene; title: string; line: string; href?: string; tint: string };
const columns: { head: string; nodes: Node[] }[] = [
  { head: "Work comes in", nodes: [
    { scene: "laptop", title: "Website", line: "A visitor fills in a form", href: "/website-design-company-in-nagpur", tint: "bg-[#bfe0dc]" },
    { scene: "phone", title: "WhatsApp", line: "A customer sends a message", tint: "bg-[#ffb703]" },
    { scene: "shop", title: "Online store", line: "Someone places an order", href: "/shopify-development-company-in-nagpur", tint: "bg-[#fffdf7]" },
  ] },
  { head: "It gets handled", nodes: [
    { scene: "chip", title: "AI agent", line: "Replies, sorts and asks for approval when it matters", href: "/ai-automation-agency-in-nagpur", tint: "bg-[#fe5100]" },
    { scene: "computer", title: "Your software", line: "Runs the steps your team used to do by hand", href: "/custom-software-ai-apps", tint: "bg-[#ffb703]" },
  ] },
  { head: "You can see it", nodes: [
    { scene: "database", title: "One database", line: "Every customer, order and payment in one place", tint: "bg-[#bfe0dc]" },
    { scene: "chart", title: "Dashboard", line: "Today's numbers, without asking anyone", href: "/web-app-development-company-in-nagpur", tint: "bg-[#fffdf7]" },
    { scene: "receipt", title: "Billing", line: "The invoice goes out by itself", tint: "bg-[#fe5100]" },
  ] },
];

function Card({ n }: { n: Node }) {
  const inner = (
    <>
      <span className={`k-square block border-b-[3px] border-[#0f1111] px-4 pt-3 ${n.tint}`}><SceneArt scene={n.scene} className="mx-auto h-20 w-auto md:h-24" /></span>
      <span className="block p-4"><span className="k-h3 block font-extrabold" style={{ fontFamily: "var(--font-display)" }}>{n.title}</span><span className="mt-1 block text-[15px] leading-snug text-[#0f1111]/75">{n.line}</span></span>
    </>
  );
  const cls = "block overflow-hidden rounded-xl border-[3px] border-[#0f1111] bg-[#fffdf7] text-[#0f1111]";
  return n.href ? <Link href={n.href} className={`${cls} transition-transform hover:-translate-y-1`}>{inner}</Link> : <div className={cls}>{inner}</div>;
}

function Arrow() {
  return (
    <div aria-hidden className="grid place-items-center">
      <svg viewBox="0 0 90 40" className="h-10 w-[70px] rotate-90 lg:rotate-0"><path d="M4 20H74" stroke="#ffb703" strokeWidth="6" strokeLinecap="round" /><path className="k-flow" d="M4 20H74" stroke="#fffdf7" strokeWidth="6" strokeLinecap="round" /><path d="M66 6L84 20L66 34" fill="none" stroke="#ffb703" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" /></svg>
    </div>
  );
}

export function SystemMap() {
  return (
    <section className="border-b-[3px] border-[#0f1111] bg-[#231a5b] text-[#fffdf7]">
      <div className="mx-auto w-full max-w-6xl px-6 py-16 md:py-24">
        <h2 className="k-h2 max-w-3xl">Follow one enquiry through the system</h2>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-white/80">Most firms already have some of these pieces. The trouble is the gaps between them, where a person copies things from one place to the next. We build the pieces and close the gaps.</p>
        <div className="mt-12 grid gap-4 lg:grid-cols-[1fr_auto_1fr_auto_1fr] lg:items-center">
          {columns.flatMap((c, i) => [
            ...(i ? [<Arrow key={`a${i}`} />] : []),
            <div key={c.head}>
              <h3 className="mb-4 text-lg font-bold text-[#ffb703]">{c.head}</h3>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">{c.nodes.map((n) => <Card key={n.title} n={n} />)}</div>
            </div>,
          ])}
        </div>
      </div>
    </section>
  );
}
