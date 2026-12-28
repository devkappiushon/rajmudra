import type { Metadata } from "next";
import { PayForm } from "@/components/pay/pay-form";
import { PayIntro } from "@/components/pay/pay-intro";

// Payment page for invoices, deposits and one-off work, collected via Zoho Payments.
// Shareable prefilled links: /pay?amount=4999&for=Invoice%20TW-1042
// Utility page: kept out of search results, the sitemap and llms.txt.
export const metadata: Metadata = {
  title: "Make a Payment",
  description: "Pay Rajmudra securely via Zoho Payments: UPI, cards and net banking.",
  alternates: { canonical: "/pay" },
  robots: { index: false, follow: false },
};

const first = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? "";

export default async function PayPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const q = await searchParams;
  const amount = first(q.amount).trim();
  const purpose = first(q.for).trim().slice(0, 200);

  return (
    <section className="k-forms bg-[#bfe0dc]">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-6 py-12 md:py-20 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <PayIntro />
        <PayForm defaultAmount={/^\d+(\.\d{1,2})?$/.test(amount) ? amount : ""} defaultPurpose={purpose} />
      </div>
    </section>
  );
}
