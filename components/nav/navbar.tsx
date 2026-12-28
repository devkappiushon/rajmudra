"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { SceneArt, type Scene } from "@/components/kit/label";
import { infrastructureLinks, mediaLinks, productLinks, type SiteLink } from "@/lib/site-links";
import { cn } from "@/lib/utils";

type Panel = { key: string; label: string; href: string; title: string; line: string; cta: string; scene: Scene; tint: string; links: SiteLink[] };

const panels: Panel[] = [
  { key: "infra", label: "Infrastructure", href: "/infrastructure", title: "Digital infrastructure", line: "AI agents, software and websites that do the daily work.", cta: "See the Infrastructure side", scene: "server", tint: "bg-[#ffb703] text-[#0f1111]", links: infrastructureLinks },
  { key: "media", label: "Media", href: "/multimedia-agency", title: "Multimedia agency", line: "Film, design, animation, social and ads from one team.", cta: "See the Media side", scene: "projector", tint: "bg-[#fe5100] text-[#0f1111]", links: mediaLinks },
];
const plain: SiteLink[] = [
  { label: "Products", href: "/solutions" },
  { label: "Work", href: "/case-studies" },
  { label: "Pricing", href: "/pricing" },
  { label: "About", href: "/about" },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  const [seen, setSeen] = useState(pathname);
  if (seen !== pathname) { setSeen(pathname); setOpen(null); setMobile(false); }

  // A short delay lets the pointer cross the gap between a menu word and its panel.
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const show = (k: string) => { if (timer.current) clearTimeout(timer.current); setOpen(k); };
  const hide = () => { timer.current = setTimeout(() => setOpen(null), 140); };

  useEffect(() => {
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(null); setMobile(false); } };
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, []);
  useEffect(() => { document.body.style.overflow = mobile ? "hidden" : ""; return () => { document.body.style.overflow = ""; }; }, [mobile]);

  // Over the homepage hero the bar is clear until you scroll, as it always was.
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => { const f = () => setScrolled(window.scrollY > 24); f(); window.addEventListener("scroll", f, { passive: true }); return () => window.removeEventListener("scroll", f); }, []);
  const clear = pathname === "/" && !scrolled && !mobile && !open;

  const link = "rounded-md px-3 py-2 text-[15px] font-semibold hover:bg-[#0f1111]/[0.07]";
  const active = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <header className={cn("sticky top-0 z-50 border-b-[3px] transition-colors duration-200", clear ? "border-transparent bg-transparent" : "border-[#0f1111] bg-[#fbf4e6]")}>
        <div className="mx-auto flex h-[68px] max-w-6xl items-center justify-between gap-4 px-6">
          <Link href="/" aria-label="Rajmudra home">
            <Image src="/brand/rajmudra/horizontal-full-color.svg" alt="Rajmudra" width={175} height={32} priority className="h-8 w-auto" />
          </Link>
          <nav aria-label="Main" className="hidden items-center gap-0.5 lg:flex">
            {panels.map((p) => (
              <div key={p.key} onMouseEnter={() => show(p.key)} onMouseLeave={hide}>
                <button type="button" aria-expanded={open === p.key} aria-controls={`menu-${p.key}`} onClick={() => setOpen(open === p.key ? null : p.key)}
                  className={cn(link, "flex items-center gap-1", (open === p.key || active(p.href)) && "bg-[#0f1111]/[0.07]")}>
                  {p.label}<ChevronDown className={cn("size-4 transition-transform", open === p.key && "rotate-180")} aria-hidden />
                </button>
                <div id={`menu-${p.key}`} className={cn("absolute inset-x-0 top-full px-6 pt-3", open !== p.key && "hidden")}>
                  <div className="mx-auto grid max-w-6xl grid-cols-[0.75fr_1.6fr] overflow-hidden rounded-xl border-[3px] border-[#0f1111] bg-[#fffdf7]">
                    <Link href={p.href} className={cn("group flex flex-col justify-between border-r-[3px] border-[#0f1111] p-6", p.tint)}>
                      <SceneArt scene={p.scene} className="h-32 w-auto self-start" />
                      <span className="mt-5 block"><span className="k-h3 k-h2 !text-2xl">{p.title}</span><span className="mt-1.5 block text-sm">{p.line}</span>
                        <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold">{p.cta}<ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden /></span></span>
                    </Link>
                    <ul className="grid grid-cols-2 gap-1 p-5">
                      {p.links.map((l) => (
                        <li key={l.href}><Link href={l.href} className="block h-full rounded-lg p-3.5 hover:bg-[#fbf4e6]"><span className="block font-bold">{l.label}</span><span className="text-sm text-muted-foreground">{l.note}</span></Link></li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
            {plain.map((l) => <Link key={l.href} href={l.href} className={cn(link, active(l.href) && "bg-[#0f1111]/[0.07]")}>{l.label}</Link>)}
          </nav>
          <div className="flex items-center gap-2">
            <Link href="/contact" className="btn hidden rounded-lg bg-[#0f1111] px-5 py-2.5 text-[15px] font-semibold text-[#fffdf7] sm:inline-block">Start a project</Link>
            <button type="button" className="grid size-11 place-items-center rounded-lg border-2 border-[#0f1111] lg:hidden" aria-expanded={mobile} aria-controls="mobile-menu" aria-label={mobile ? "Close menu" : "Open menu"} onClick={() => setMobile((v) => !v)}>
              {mobile ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>
      </header>

      <div id="mobile-menu" className={cn("fixed inset-x-0 bottom-0 top-[71px] z-40 overflow-y-auto bg-[#fbf4e6] px-6 pb-12 lg:hidden", !mobile && "hidden")}>
        {panels.map((p) => (
          <details key={p.key} className="border-b-2 border-[#0f1111]/15">
            <summary className="flex cursor-pointer list-none items-center justify-between py-5 text-xl font-bold [&::-webkit-details-marker]:hidden">{p.label}<ChevronDown className="size-5" aria-hidden /></summary>
            <ul className="pb-5">
              <li><Link href={p.href} className="block py-2.5 font-bold text-brand-text">{p.cta}</Link></li>
              {p.links.map((l) => <li key={l.href}><Link href={l.href} className="block py-2.5">{l.label}</Link></li>)}
            </ul>
          </details>
        ))}
        <details className="border-b-2 border-[#0f1111]/15">
          <summary className="flex cursor-pointer list-none items-center justify-between py-5 text-xl font-bold [&::-webkit-details-marker]:hidden">Products<ChevronDown className="size-5" aria-hidden /></summary>
          <ul className="pb-5">{productLinks.map((l) => <li key={l.href}><Link href={l.href} className="block py-2.5">{l.label}</Link></li>)}</ul>
        </details>
        {[...plain.slice(1), { label: "Contact", href: "/contact" }].map((l) => <Link key={l.href} href={l.href} className="block border-b-2 border-[#0f1111]/15 py-5 text-xl font-bold">{l.label}</Link>)}
        <Link href="/contact" className="btn mt-7 block rounded-lg bg-[#fe5100] px-6 py-4 text-center font-semibold text-[#0f1111]">Start a project</Link>
      </div>
    </>
  );
}
