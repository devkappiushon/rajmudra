import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/json-ld";
import { KitPage, pageMetadata } from "@/components/kit/page";
import { getJob, getJobSlugs, type Job } from "@/lib/jobs";
import { orgRef } from "@/lib/jsonld";
import { jobPage } from "@/lib/pages/job";
import { site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getJobSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const job = getJob((await params).slug);
  return job ? pageMetadata(jobPage(job)) : { title: "Role not found" };
}

// Lets the role show in Google for Jobs. No jobLocationType: Google accepts it
// only for fully remote roles, and ours are on-site or hybrid.
function jobPostingLd(job: Job) {
  return {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: job.title,
    description: [job.summary, job.intro, ...job.responsibilities, ...job.requirements, ...job.compensation].map((p) => `<p>${p}</p>`).join(""),
    datePosted: job.postedAt,
    employmentType: job.employmentTypeSchema,
    hiringOrganization: { ...orgRef(), "@type": "Organization", name: site.name, sameAs: site.url },
    jobLocation: {
      "@type": "Place",
      address: {
        "@type": "PostalAddress",
        streetAddress: site.contact.streetAddress,
        addressLocality: site.contact.city,
        addressRegion: site.contact.addressRegion,
        postalCode: site.contact.postalCode,
        addressCountry: "IN",
      },
    },
    occupationalCategory: job.occupationalCategory,
    experienceRequirements: job.experience,
    totalJobOpenings: 1,
    directApply: true,
    url: `${site.url}/careers/${job.slug}`,
  };
}

export default async function JobPage({ params }: Props) {
  const job = getJob((await params).slug);
  if (!job) notFound();
  return (
    <>
      <JsonLd data={jobPostingLd(job)} />
      <KitPage page={jobPage(job)} />
    </>
  );
}
