import type { ReactNode } from "react";

export function AuthCard({ title, intro, children, footer }: { title: string; intro?: ReactNode; children: ReactNode; footer?: ReactNode }) {
  return (
    <div className="rounded-xl border-[3px] border-[#0f1111] bg-[#fffdf7] p-6 text-[#0f1111] sm:p-9">
      <h1 className="k-h2">{title}</h1>
      {intro && <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{intro}</p>}
      <div className="mt-7">{children}</div>
      {footer && <div className="mt-7 border-t border-border pt-5 text-center text-sm text-muted-foreground">{footer}</div>}
    </div>
  );
}
