import type { ReactNode } from "react";
import { LegalSidebar } from "@/components/legal/legal-sidebar";

export default function LegalLayout({ children }: { children: ReactNode }) {
  return (
    <section className="bg-[var(--desi-cream)]">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-6 py-12 md:py-20 lg:flex-row lg:gap-16">
        <LegalSidebar />
        <div className="k-legal min-w-0 max-w-3xl flex-1">{children}</div>
      </div>
    </section>
  );
}
