import type { Metadata } from "next";
import type { ReactNode } from "react";
import { SceneArt } from "@/components/kit/label";

// Frame for the login and password pages, kept for existing accounts.
export const metadata: Metadata = { robots: { index: false, follow: true } };

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <section className="k-forms bg-[#ffb703]">
      <div className="mx-auto grid w-full max-w-5xl items-end gap-10 px-5 py-12 md:py-20 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <SceneArt scene="key" className="hidden w-full lg:block" />
        <div className="w-full max-w-lg justify-self-center lg:justify-self-end">{children}</div>
      </div>
    </section>
  );
}
