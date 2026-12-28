import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { footerRows, legalLinks, moreLinks } from "@/lib/site-links";
import { site } from "@/lib/site";

// Ink footer: contact first, four columns, then the name in Devanagari as a
// painted signboard across the full width.
const social = [
  { label: "LinkedIn", href: site.social.linkedin },
  { label: "Instagram", href: site.social.instagram },
  { label: "X", href: site.social.twitter },
  { label: "YouTube", href: site.social.youtube },
].filter((s) => s.href !== "#");

export function Footer() {
  return (
    <footer className="mt-auto overflow-hidden border-t-[3px] border-[#0f1111] bg-[#0f1111] text-[#fffdf7]">
      <div className="mx-auto max-w-6xl px-6 pt-14">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_2.1fr] lg:gap-14">
          <div>
            <Link href="/" aria-label="Rajmudra home"><Image src="/brand/rajmudra/horizontal-reversed.svg" alt="Rajmudra" width={190} height={35} className="h-9 w-auto" /></Link>
            <p className="mt-5 max-w-xs leading-relaxed text-white/70">We build the digital infrastructure your business runs on, and the media that gets it noticed.</p>
            <address className="mt-6 space-y-2 not-italic">
              <a className="block font-semibold hover:text-[#ffb703]" href={`mailto:${site.contact.email}`}>{site.contact.email}</a>
              <a className="block font-semibold hover:text-[#ffb703]" href={`tel:${site.contact.phone.replace(/\s/g, "")}`}>{site.contact.phone}</a>
              <a className="block font-semibold hover:text-[#ffb703]" href={`https://wa.me/${site.contact.whatsappDigits}`} target="_blank" rel="noopener noreferrer">WhatsApp us</a>
              <p className="pt-2 text-sm leading-relaxed text-white/60">Eureka Coworking, Mate Square,<br />Pratap Nagar Road, Nagpur 440022<br />{site.contact.hours}</p>
            </address>
          </div>
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4">
            {footerRows[0].map((g) => (
              <nav key={g.title} aria-label={g.title}>
                <h2 className="!text-[17px] font-bold text-[#ffb703]">{g.href ? <Link href={g.href} className="hover:underline">{g.title}</Link> : g.title}</h2>
                <ul className="mt-4 space-y-2.5">{g.links.map((l) => <li key={l.href}><Link href={l.href} className="text-[15px] text-white/75 hover:text-white">{l.label}</Link></li>)}</ul>
              </nav>
            ))}
          </div>
        </div>
        <ul className="mt-12 flex flex-wrap gap-x-6 gap-y-2.5 border-t border-white/20 pt-6 text-[15px]">
          {moreLinks.map((l) => <li key={l.href}><Link href={l.href} className="text-white/75 hover:text-white">{l.label}</Link></li>)}
          {social.map((s) => <li key={s.label}><a href={s.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-white/75 hover:text-white">{s.label}<ArrowUpRight className="size-3.5" aria-hidden /></a></li>)}
        </ul>
      </div>
      <p aria-hidden lang="mr" className="mt-10 select-none whitespace-nowrap text-center text-[clamp(5rem,21.5vw,21rem)] font-extrabold leading-[1.18] text-[#fe5100]" style={{ fontFamily: "'Anek Devanagari', var(--font-display)" }}>राजमुद्रा</p>
      <div className="bg-[#fe5100] text-[#0f1111]">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-6 py-5 text-sm md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} Rajmudra Media LLP. <span lang="mr">राजमुद्राची मराठी माणसं</span></p>
          <ul className="flex flex-wrap gap-x-4 gap-y-1.5">{legalLinks.map((l) => <li key={l.href}><Link href={l.href} className="hover:underline">{l.label}</Link></li>)}</ul>
        </div>
      </div>
    </footer>
  );
}
