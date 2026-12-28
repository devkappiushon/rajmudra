import type { Metadata } from "next";
import { social } from "@/lib/metadata";
import { site } from "@/lib/site";

const TITLE = "Company Details | Rajmudra";
const DESC =
  "Company details for Rajmudra Media LLP: legal name, office address, billing email and phone for invoices, vendor registration and purchase orders.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESC,
  alternates: { canonical: "/legal/company" },
  ...social({ path: "/legal/company", title: TITLE, description: DESC }),
};

// Registration numbers are left out on purpose. Ask the founder before adding them back.
export default function CompanyPage() {
  const c = site.contact;
  const rows: [string, string][] = [
    ["Legal name", "Rajmudra Media LLP"],
    ["Brand name", "Rajmudra"],
    ["Office", `${c.streetAddress}, ${c.city}, ${c.addressRegion} ${c.postalCode}`],
    ["Billing email", c.email],
    ["Phone", c.phone],
  ];

  return (
    <div>
      <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-brand-text">
        Legal
      </p>
      <h1 className="mb-2 text-4xl font-black tracking-tight md:text-5xl">
        Company Details
      </h1>
      <p className="mb-10 text-sm text-muted-foreground">
        For invoices, vendor registration and purchase orders.
      </p>
      <article className="space-y-8 text-sm leading-relaxed text-muted-foreground">
        <section className="space-y-4">
          <h2 className="text-lg font-semibold text-foreground">Our details</h2>
          <div className="overflow-hidden rounded-2xl border border-border bg-card">
            <table className="w-full text-left text-sm">
              <tbody>
                {rows.map(([k, v]) => (
                  <tr key={k} className="border-b border-border/50 last:border-0 max-sm:block max-sm:py-3">
                    <th scope="row" className="px-5 align-top font-medium text-foreground max-sm:block sm:w-56 sm:py-3.5">
                      {k}
                    </th>
                    <td className="px-5 [overflow-wrap:anywhere] max-sm:block sm:py-3.5">{v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-lg font-semibold text-foreground">Invoices and GST</h2>
          <p>
            To get input tax credit, share your GSTIN and billing address before the invoice
            is raised.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-lg font-semibold text-foreground">Vendor forms and documents</h2>
          <p>
            Need a GST certificate, cancelled cheque or a filled vendor form? Email{" "}
            <a href={`mailto:${c.email}`} className="text-brand-text hover:underline">
              {c.email}
            </a>{" "}
            and we will send it within one business day.
          </p>
        </section>
      </article>
    </div>
  );
}
