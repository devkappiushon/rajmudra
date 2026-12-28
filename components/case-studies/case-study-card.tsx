import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SceneArt, type Ground, type Scene } from "@/components/kit/label";
import type { Pic } from "@/components/kit/types";
import { caseStudies, type CaseStudy } from "@/lib/case-studies";
import { catalog } from "@/lib/pages/catalog";

// Studies without a screenshot get a drawing: our own products, and client sites that are offline.
const SCENES: Record<string, { scene: Scene; ground: Ground }> = {
  "adetc-studios": { scene: "projector", ground: "magenta" },
  "power-consilium": { scene: "server", ground: "marigold" },
};
const BG: Record<Ground, string> = { orange: "#fe5100", marigold: "#ffb703", teal: "#0b7a6e", magenta: "#c90c69", indigo: "#231a5b", cream: "#fbf4e6", sky: "#bfe0dc" };

const GROUNDS: Ground[] = ["marigold", "teal", "orange", "indigo", "sky", "magenta"];

/** The colour behind a study, the same on its card and at the top of its page. */
export const studyGround = (cs: CaseStudy): Ground => (cs.image ? GROUNDS[caseStudies.indexOf(cs) % GROUNDS.length] : drawing(cs).ground);

const drawing = (cs: CaseStudy) =>
  SCENES[cs.slug] ?? catalog.find((p) => p.name === cs.name) ?? { scene: "signboard" as Scene, ground: "marigold" as Ground };

/** The picture for a study, for the kit's hero: the real site, or a label. */
export function studyPicture(cs: CaseStudy): Pic {
  if (cs.image) return { ...cs.image, alt: cs.slug === "the-parliament" ? "The home page of nnawca.org, which runs on The Parliament" : `The home page of the ${cs.name} website` };
  const { scene, ground } = drawing(cs);
  return { scene, ground, name: cs.name };
}

export function CaseStudyCard({ cs }: { cs: CaseStudy }) {
  const art = drawing(cs);
  return (
    <Link href={cs.href} className="group flex h-full flex-col overflow-hidden rounded-xl border-[3px] border-[#0f1111] bg-[#fffdf7] text-[#0f1111]">
      <div className="relative aspect-[8/5] overflow-hidden border-b-[3px] border-[#0f1111]" style={{ backgroundColor: BG[studyGround(cs)] }}>
        {cs.image ? (
          <div className="k-square absolute inset-x-[7%] bottom-0 top-[11%] flex flex-col overflow-hidden rounded-t-lg border-[3px] border-b-0 border-[#0f1111] bg-[#0f1111]">
            <div aria-hidden className="flex shrink-0 gap-1 px-2 py-1.5">{["#fe5100", "#ffb703", "#0e9384"].map((c) => <span key={c} className="size-1.5 rounded-full" style={{ background: c }} />)}</div>
            <div className="relative flex-1 bg-[#fbf4e6]"><Image src={cs.image.src} alt="" fill sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 340px" className="object-cover object-left-top" /></div>
          </div>
        ) : (
          <SceneArt scene={art.scene} className="absolute inset-x-0 bottom-0 mx-auto h-[92%] w-auto" />
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-sm text-[#0f1111]/70">{cs.category}</p>
        <h3 className="k-h3 mt-1 flex items-start justify-between gap-3">
          <span className="group-hover:underline group-hover:decoration-[#fe5100] group-hover:decoration-2 group-hover:underline-offset-4">{cs.name}</span>
          <ArrowUpRight className="mt-1 size-5 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
        </h3>
        <p className="mt-2 text-[15px] leading-relaxed">{cs.tagline}</p>
      </div>
    </Link>
  );
}
