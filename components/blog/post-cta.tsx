import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { NewsletterForm } from "@/components/newsletter-form";

// End-of-post conversion block: service CTA + newsletter signup.
export function PostCta() {
  return (
    <section className="mt-14 grid gap-6 rounded-xl border-[3px] border-[#0f1111] bg-[#ffb703] text-[#0f1111] p-8 md:grid-cols-2 md:p-10">
      <div>
        <h2 className="k-h3 text-2xl font-extrabold tracking-tight">Want us to do this for you?</h2>
        <p className="mt-3 text-sm text-[#0f1111]/80 md:text-base">
          Run a free audit of your site for Google and AI search, or tell us what you want fixed.
        </p>
        <div className="mt-5 flex flex-col gap-3 [&>*]:w-full [&>*]:justify-center sm:flex-row sm:flex-wrap sm:[&>*]:w-auto">
          <Link
            href="/seo-company-in-nagpur"
            className="group btn inline-flex items-center gap-2 rounded-lg bg-[#0f1111] px-5 py-2.5 text-sm font-semibold text-[#fffdf7]"
          >
            Get my free audit
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center rounded-lg border-2 border-[#0f1111] px-5 py-2.5 text-sm font-semibold"
          >
            Talk to us
          </Link>
        </div>
      </div>

      <div className="md:border-l md:border-[#0f1111]/40 md:pl-8">
        <h3 className="text-lg font-bold">Get the next guide in your inbox</h3>
        <p className="mt-2 text-sm text-[#0f1111]/80">
          Practical marketing and SEO for Indian businesses. No spam, unsubscribe anytime.
        </p>
        <NewsletterForm />
      </div>
    </section>
  );
}
