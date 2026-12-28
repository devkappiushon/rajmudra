import type { Metadata } from "next";
import { ReviewFlow } from "@/components/review/review-flow";
import { GOOGLE_REVIEW_URL } from "@/lib/review";

export const metadata: Metadata = {
  title: "Review Our Work on Google",
  description:
    "Worked with Rajmudra? Pick what we did for you, read a few questions to jog your memory, and write a Google review in your own words, good or bad.",
  // Utility page for customers, not meant to appear in search.
  robots: { index: false, follow: false },
  alternates: { canonical: "/review" },
};

export default function ReviewPage() {
  return (
    <main className="min-h-dvh bg-[var(--desi-cream)] text-foreground">
      <ReviewFlow googleUrl={GOOGLE_REVIEW_URL} />
    </main>
  );
}
