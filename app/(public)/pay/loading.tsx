import { PayIntro } from "@/components/pay/pay-intro";
import { Skeleton, SkeletonGroup } from "@/components/ui/skeleton";

// /pay reads ?amount= and ?for=, so it renders per request. The words show
// straight away; only the form is a placeholder, laid out like PayForm.
export default function Loading() {
  const field = (span = false) => (
    <div className={span ? "sm:col-span-2" : undefined}>
      <Skeleton className="h-4 w-24" />
      <Skeleton className="mt-2 h-[48px] w-full" />
    </div>
  );
  return (
    <section className="bg-[#bfe0dc]">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-6 py-12 md:py-20 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <PayIntro loading />
        <SkeletonGroup label="Loading payment form" className="self-start rounded-xl border-[3px] border-[#0f1111] bg-[#fffdf7] p-7 md:p-9">
          <div className="grid gap-4 sm:grid-cols-2">{field(true)}{field(true)}{field()}{field()}{field(true)}</div>
          <Skeleton className="mt-6 h-14 w-full rounded-lg" />
        </SkeletonGroup>
      </div>
    </section>
  );
}
