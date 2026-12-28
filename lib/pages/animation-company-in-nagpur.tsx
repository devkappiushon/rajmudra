import type { PageContent } from "@/components/kit/types";

export const page: PageContent = {
  path: "/animation-company-in-nagpur",
  name: "Animation and AI video",
  parent: { name: "Multimedia agency", path: "/multimedia-agency" },
  meta: {
    title: "Animation Company in Nagpur for Explainers and AI Video",
    description: "Animation company in Nagpur for explainer videos, motion graphics and AI-made video. Which one fits, where AI video still fails and how we check every scene.",
  },
  hero: {
    kicker: "Animation company in Nagpur",
    title: "Show what a camera can't.",
    lead: "Software, money, medicine, machinery with the lid on: some things are easier to draw than to film. We make explainers, motion graphics and AI-made video, and we'll tell you which one your idea needs.",
    primary: { label: "Explain your idea to us", href: "#contact" },
    secondary: { label: "The limits of AI video", href: "#ai-video" },
    pic: { scene: "bioscope", name: "Motion", ground: "sky" },
    look: "reel",
    ground: "sky",
    frames: [{ scene: "drawing", ground: "marigold" }, { scene: "bioscope", ground: "orange" }, { scene: "chip", ground: "indigo" }, { scene: "phone", ground: "teal" }],
    facts: [
      { k: "Price", v: "quoted after a call" },
      { k: "AI-made scenes", v: "always declared to you" },
      { k: "Based in", v: "Nagpur, working across India" },
    ],
  },
  sections: [
    {
      kind: "answer",
      q: "What does an animation company make for a business?",
      a: "An animation company makes moving pictures that explain or sell: short explainer videos, animated logos and titles, charts that move, product walkthroughs and social clips. Rajmudra Media makes these in Nagpur using 2D animation, motion graphics and AI-generated video, with a person writing the script and checking every scene.",
    },
    {
      kind: "tiles",
      title: "Three ways to make it move",
      items: [
        { title: "Explainer video", body: "A short story with a problem, an answer and a next step. It suits an app, a loan process, an admission form or anything your staff explain ten times a day.", scene: "drawing", ground: "marigold" },
        { title: "Motion graphics", body: "Text, icons, charts and screens that move. Good for reports, ad creatives, event screens and showing an app without filming a phone.", scene: "press", ground: "teal" },
        { title: "AI-made video", body: "Scenes generated from written directions and reference pictures. Useful for a mood, a place or an idea that would cost too much to shoot.", scene: "projector", ground: "orange" },
      ],
    },
    {
      kind: "steps",
      title: "How an explainer gets made",
      items: [
        { title: "Script", body: "We listen to you explain it, then write it shorter. As a rough guide, sixty seconds holds about 130 to 150 spoken words." },
        { title: "Storyboard", body: "Each scene as a still picture. This is the cheapest moment to change your mind." },
        { title: "Style and voice", body: "You approve a finished sample frame and choose a voice in English, Hindi or Marathi." },
        { title: "Animation", body: "Movement, music and sound, then your comments on the full cut and the final files." },
      ],
    },
    { kind: "custom", node: <div id="ai-video" className="scroll-mt-24" /> },
    {
      kind: "table",
      title: "What AI video can and can't do",
      intro: "The tools improve every few months, and they still make mistakes a customer will spot. This is how we decide when to use them.",
      head: ["You want to show", "AI video", "What we'd do"],
      rows: [
        ["A mood, a landscape, an imagined future", "Good fit", "Generate it, then grade it to match your brand"],
        ["Your exact product, label or packaging", "Risky: shape and text can drift", "Film or photograph the real product"],
        ["Your doctor, teacher or founder speaking", "Wrong choice for trust", "Film the person"],
        ["Words, prices or a phone number on screen", "Often misspelt", "Add text separately as motion graphics"],
        ["A machine working or a medical process", "Can look right and be wrong", "Animate it from your drawings and have your expert approve it"],
        ["The same character in many scenes", "Possible, but takes many attempts", "Test two scenes before you commit"],
      ],
    },
    {
      kind: "split",
      title: "How an AI scene is checked",
      body: [
        "A generated clip can look perfect at first glance and have six fingers on the second. We go through each one slowly before it reaches you, and you get a list of the scenes that were made with AI.",
        "There's a legal side too. India's IT rules, amended in February 2026, require platforms to label realistic AI-made video, and platforms can ask the person uploading to declare it. We tell you which files that may affect.",
      ],
      list: ["Hands, faces, text and logos, frame by frame", "Facts and claims, checked against what you gave us", "No real person's face or voice without their written consent", "No scene passed off as real customers, results or premises"],
      pic: { scene: "lighthouse", name: "Second look", ground: "orange" },
      dark: true,
    },
    {
      kind: "rows",
      title: "What changes the price",
      items: [
        { title: "Length", body: "Each extra scene has to be designed and moved. Cutting a script from ninety seconds to sixty saves money and usually improves the video." },
        { title: "Detail", body: "Icons and text are quicker than characters who walk and talk. Drawn characters also need designing before they can move." },
        { title: "Languages", body: "A second voice track is a small addition if we plan for it. Text drawn into the scenes takes longer to replace." },
        { title: "Accuracy", body: "Medical, engineering and finance topics need review time from your expert. We put that in the schedule so it doesn't become a surprise." },
      ],
    },
    {
      kind: "faq",
      title: "Animation questions",
      items: [
        { q: "How much does an animated explainer video cost?", a: "We quote after a call, once we know the length, style, languages and number of scenes. If you send a draft script or a video you like, we can be more precise. The quote is fixed before work starts." },
        { q: "How long does a 60-second animation take?", a: "Studios commonly plan four to eight weeks for a custom one-minute explainer. Simple motion graphics take less. Our quote gives your dates, including the days on which we need your approval." },
        { q: "Is AI video cheaper than animation?", a: "Sometimes. It can save a shoot or a complex background, but time goes into rejected attempts, checks and repairs. For exact products, text and processes, normal animation is often the quicker route." },
        { q: "Do I have to label AI video in India?", a: "Realistic AI-made video needs a label on platforms under the amended IT rules, and you may be asked to declare it when you upload. Rules and platform settings change, so check the current one before a big campaign, and ask a lawyer if the topic is sensitive." },
        { q: "Can you animate our existing logo?", a: "Yes, if you have it as a vector file such as SVG, PDF or AI. If all you have is a JPG, we can redraw it first." },
        { q: "Can I see samples?", a: "Yes, on a call. We don't have a public showreel yet, so tell us the style you have in mind and we'll share what's relevant." },
      ],
    },
    {
      kind: "links",
      title: "Goes well with",
      items: [
        { label: "Video production", href: "/video-production-company-in-nagpur", note: "When real people and places should be on screen" },
        { label: "Branding", href: "/branding-agency-in-nagpur", note: "Characters, icons and colours that belong to you" },
        { label: "Social media", href: "/social-media-marketing-company-in-nagpur", note: "Put short clips into a monthly calendar" },
        { label: "AI and software projects", href: "/web-app-development-company-in-nagpur", note: "Build the product your explainer explains" },
      ],
    },
    {
      kind: "form",
      heading: "What's hard to explain?",
      blurb: "Write it the way you'd say it to a new customer. We'll tell you whether it needs animation, AI video or a plain film, within one business day.",
      services: ["Explainer video", "Motion graphics", "AI-made video", "Logo animation", "Social clips", "Not sure yet"],
      source: "Animation Company in Nagpur",
    },
  ],
  schema: { type: "Service", name: "Animation and motion graphics", serviceType: "Animation, motion graphics and AI video", local: true },
  updated: "2026-12-28",
};
