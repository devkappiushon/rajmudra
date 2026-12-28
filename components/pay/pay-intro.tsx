import { SceneArt } from "@/components/kit/label";
import { site } from "@/lib/site";

/** Left side of /pay, shared with its loading screen. */
export function PayIntro({ loading }: { loading?: boolean }) {
  const H = loading ? "div" : "h1";
  return (
    <div>
      <H className="k-h1 k-h1-sm">Pay Rajmudra</H>
      <p className="mt-5 max-w-md text-lg leading-relaxed">For an invoice, a deposit or a project milestone. You&apos;ll get a receipt by email, and we&apos;re told as soon as the payment clears.</p>
      <ul className="mt-7 max-w-md border-t-[3px] border-[#0f1111]">
        {["UPI, cards and net banking", "Handled by Zoho Payments", `Questions? ${site.contact.phone}`].map((t) => <li key={t} className="border-b-2 border-[#0f1111]/20 py-3 font-semibold">{t}</li>)}
      </ul>
      <p className="mt-5 text-[15px]">Check that the amount and invoice number match the ones we sent you. If they don&apos;t, write to <a href={`mailto:${site.contact.email}`} className="font-semibold underline underline-offset-4">{site.contact.email}</a> before you pay.</p>
      <SceneArt scene="receipt" className="mt-8 hidden h-56 w-auto lg:block" />
    </div>
  );
}
