import type { PageContent } from "@/components/kit/types";

export const page: PageContent = {
  path: "/products/archflow",
  name: "Archflow",
  parent: { name: "Solutions", path: "/solutions" },
  meta: {
    title: "Project management software for architects: Archflow",
    description:
      "Archflow is project management software for architects and interior studios in India. Keep drawings, site issues, materials and tasks together. Ask for a demo.",
  },
  hero: {
    kicker: "Archflow, for architects",
    title: "Project software that starts with the drawing",
    lead: "The mason is holding revision B. The studio issued revision D on Tuesday. Archflow keeps the drawings, site issues, materials and tasks of a project together, so both sides look at the same sheet.",
    primary: { label: "Ask for a demo", href: "#contact" },
    secondary: { label: "Ask on WhatsApp", href: "https://wa.me/917904109359" },
    pic: { scene: "drawing", name: "Archflow", ground: "marigold" },
    look: "band",
    ground: "marigold",
    facts: [
      { k: "For", v: "Architects, interiors, site teams" },
      { k: "Works in", v: "Any web browser" },
      { k: "Status", v: "Built, shown by demo" },
    ],
  },
  sections: [
    {
      kind: "answer",
      q: "What software do architects use to manage projects?",
      a: "Many studios use a general task app, a shared drive and WhatsApp together. Archflow, built by Rajmudra, is project management software made for architects: drawings and their revisions, site issues with photos, material choices and tasks are all kept under the project they belong to.",
    },
    {
      kind: "tiles",
      title: "Four records, one project",
      intro: "A task app knows about tasks. A building also has sheets, snags and samples.",
      items: [
        { title: "Drawings", body: "Every sheet stays with its earlier revisions. The current one is on top, and the old ones are there when someone asks what changed.", ground: "marigold" },
        { title: "Site issues", body: "A crack, a wrong socket height, a missing slope. Log it with a photo, a place and the person who will fix it.", ground: "teal" },
        { title: "Materials", body: "Note the tile, the sample, the vendor and the approval against the room it is meant for.", ground: "sky" },
        { title: "Tasks", body: "Give each job an owner and a due date, then see what is late across all your sites.", ground: "orange" },
      ],
    },
    {
      kind: "split",
      flip: true,
      title: "One Tuesday, for example",
      body: [
        "Picture a house in Besa. The client moves the kitchen window by a foot. The architect uploads the new sheet, and the old one drops into the history.",
        "At the site, the engineer opens the project on a phone and sees that the lintel is already cast. They add a photo and assign the issue to the studio. The conversation now sits beside the drawing it is about, and it will still be there at handover.",
      ],
      pic: { scene: "bridge", name: "Studio to site", ground: "teal" },
    },
    {
      kind: "table",
      title: "WhatsApp and a shared drive, or Archflow",
      intro: "The first option is free and everyone knows it. For one small project it may be enough.",
      head: ["The job", "WhatsApp and a drive", "Archflow"],
      rows: [
        ["Find the current drawing", "Search the chat, then check the file name", "Open the project. The latest revision is shown first"],
        ["Follow a snag to the end", "Scroll back to the photo and ask again", "Each issue has an owner and stays open until it is closed"],
        ["Check who approved the stone", "Ask whoever was at the meeting", "The approval is noted against the material"],
        ["See all running sites", "Call each engineer", "One view across projects"],
        ["Get people to use it", "Nothing to learn", "The team needs a short introduction and a rule about where issues go"],
      ],
    },
    {
      kind: "faq",
      title: "What studios ask",
      items: [
        { q: "How much does Archflow cost?", a: "There is no public price list. We quote after a demo, once we know how many people and projects you have and whether you need changes. You get the figure in writing before any work starts." },
        { q: "Is it worth it for a studio of three people?", a: "Only if you run several sites at once. With one or two projects, a tidy shared drive and a clear file-naming rule will do most of the job. We'll say so on the call if that's your case." },
        { q: "Does Archflow replace AutoCAD or Revit?", a: "No. You keep drawing in the software you use now. Archflow is where the finished sheets go, along with everything that happens around them." },
        { q: "Can the contractor and client use it as well?", a: "Yes. Access is set by role, so you decide who can open which project and what they can see there." },
        { q: "Can you change it to fit how we work?", a: "Yes. We built Archflow, so we can also adapt it. Tell us about your approval stages or site report format in the demo, and we'll quote for the changes separately." },
        { q: "How do we start?", a: "Pick one running project. In the demo we look at how its drawings and site issues move today, then show you the same work in Archflow. You can judge from that before moving anything else." },
      ],
    },
    {
      kind: "links",
      title: "Related",
      items: [
        { label: "Custom software and AI apps", href: "/custom-software-ai-apps", note: "If your process needs its own tool" },
        { label: "Website design", href: "/website-design-company-in-nagpur", note: "A portfolio site for your studio" },
        { label: "Pricing", href: "/pricing", note: "Where our project prices start" },
        { label: "All our products", href: "/solutions", note: "The ten we build ourselves" },
      ],
    },
    {
      kind: "form",
      heading: "See it with one of your projects",
      blurb: "Tell us how many sites you have running and where your drawings live today.",
      services: ["Architecture studio", "Interior design studio", "Construction or site team", "Developer or project consultant"],
      source: "Archflow",
    },
  ],
  schema: { type: "SoftwareApplication", name: "Archflow" },
  updated: "2026-12-28",
};
