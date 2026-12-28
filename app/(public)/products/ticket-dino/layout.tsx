import type { ReactNode } from "react";

// The (public) layout already adds the menu, <main> and footer.
export default function TicketDinoLayout({ children }: { children: ReactNode }) {
  return children;
}
