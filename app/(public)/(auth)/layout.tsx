import type { Metadata } from "next";
import type { ReactNode } from "react";

// Frame for the login and password pages, kept for existing accounts.
export const metadata: Metadata = { robots: { index: false, follow: true } };

export default function AuthLayout({ children }: { children: ReactNode }) {
  return <section className="mx-auto w-full max-w-md px-4 py-14 md:py-20">{children}</section>;
}
