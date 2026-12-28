import Link from "next/link";
import { Footer } from "@/components/footer";
import { Label } from "@/components/kit/label";
import { Button } from "@/components/kit/sections";
import { Navbar } from "@/components/nav/navbar";

const LINKS = [
  { label: "What we build", href: "/infrastructure" },
  { label: "What we make", href: "/multimedia-agency" },
  { label: "Our work", href: "/case-studies" },
  { label: "Pricing", href: "/pricing" },
  { label: "Every page", href: "/sitemap" },
];

// The root 404 renders outside the public layout, so it brings its own menu and footer.
export default function NotFoundPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 bg-[var(--desi-cream)]">
        <div className="mx-auto grid w-full max-w-6xl items-center gap-10 px-6 py-14 md:gap-14 md:py-20 lg:grid-cols-[1.35fr_0.65fr]">
          <div>
            <p className="mb-3 font-semibold text-brand-text">Error 404</p>
            <h1 className="k-h1 k-h1-sm">This page has left the station</h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-foreground/75 md:text-xl">
              The address may be old or mistyped. We rebuilt this website recently, so some pages have moved. Try one of these, or tell us what you were looking for.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button cta={{ label: "Go to the homepage", href: "/" }} />
              <Button cta={{ label: "Contact us", href: "/contact" }} kind="ghost" />
            </div>
            <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-3 border-t-2 border-[#0f1111] pt-5">
              {LINKS.map((l) => <li key={l.href}><Link href={l.href} className="k-link font-semibold">{l.label}</Link></li>)}
            </ul>
          </div>
          <Label scene="train" name="Wrong stop" ground="orange" right="404" className="mx-auto h-auto w-full max-w-[300px] lg:max-w-none" />
        </div>
      </main>
      <Footer />
    </>
  );
}
