import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudyDetail, studyPage } from "@/components/case-studies/case-study-detail";
import { JsonLd } from "@/components/json-ld";
import { pageMetadata } from "@/components/kit/page";
import { caseStudies, getCaseStudy } from "@/lib/case-studies";
import { orgRef } from "@/lib/jsonld";
import { site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return caseStudies.map((cs) => ({ slug: cs.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const cs = getCaseStudy((await params).slug);
  return cs ? pageMetadata(studyPage(cs)) : {};
}

export default async function CaseStudyPage({ params }: Props) {
  const cs = getCaseStudy((await params).slug);
  if (!cs) notFound();
  const url = `${site.url}${cs.href}`;
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: cs.content.hero.title,
          description: cs.summary,
          articleSection: cs.category,
          ...(cs.image ? { image: `${site.url}${cs.image.src}` } : {}),
          mainEntityOfPage: url,
          author: orgRef(),
          publisher: orgRef(),
        }}
      />
      <CaseStudyDetail cs={cs} />
    </>
  );
}
