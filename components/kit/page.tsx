import type { Metadata } from "next";
import { familyOf, Hero, Sections } from "@/components/kit/sections";
import type { PageContent } from "@/components/kit/types";
import { JsonLd } from "@/components/json-ld";
import { breadcrumbLd, faqLd, localBusinessLd, orgRef, organizationLd, webPageLd } from "@/lib/jsonld";
import { social } from "@/lib/metadata";
import { site } from "@/lib/site";

/** Search tags for a kit page: `export const metadata = pageMetadata(content)`. */
export function pageMetadata(p: PageContent): Metadata {
  return {
    title: p.meta.title,
    description: p.meta.description,
    alternates: { canonical: `${site.url}${p.path}` },
    ...(p.noindex ? { robots: { index: false, follow: true } } : {}),
    ...social({ path: p.path, title: p.meta.title, description: p.meta.description }),
  };
}

function graph(p: PageContent) {
  const url = `${site.url}${p.path}`;
  const s = p.schema;
  const node = s && {
    "@type": s.type,
    "@id": `${url}#${s.type === "Service" ? "service" : "software"}`,
    name: s.name,
    url: s.url ?? url,
    description: p.meta.description,
    ...(s.type === "Service"
      ? { serviceType: s.serviceType ?? s.name, provider: orgRef(), areaServed: s.local ? [{ "@type": "City", name: "Nagpur" }, { "@type": "Country", name: "India" }] : { "@type": "Country", name: "India" } }
      : { applicationCategory: "BusinessApplication", operatingSystem: "Web", publisher: orgRef() }),
    ...(s.fromPrice ? { offers: { "@type": "Offer", priceCurrency: "INR", priceSpecification: { "@type": "PriceSpecification", priceCurrency: "INR", minPrice: s.fromPrice } } } : {}),
  };
  const page = { ...webPageLd({ name: p.meta.title, path: p.path, description: p.meta.description, ...(node ? { mainEntity: { "@id": node["@id"] } } : {}) }), ...(p.updated ? { dateModified: p.updated } : {}) };
  return { "@context": "https://schema.org", "@graph": [organizationLd(), page, ...(node ? [node] : [])] };
}

export function KitPage({ page }: { page: PageContent }) {
  const faqs = page.sections.flatMap((s) => (s.kind === "faq" ? s.items : []));
  const trail = [{ name: "Home", path: "/" }, ...(page.parent ? [page.parent] : []), { name: page.name, path: page.path }];
  return (
    <div className="overflow-x-clip">
      <JsonLd data={graph(page)} />
      <JsonLd data={breadcrumbLd(trail)} />
      {page.schema?.local && <JsonLd data={localBusinessLd()} />}
      {faqs.length > 0 && <JsonLd data={faqLd(faqs)} />}
      <Hero page={page} />
      <Sections items={page.sections} family={familyOf(page)} />
    </div>
  );
}
