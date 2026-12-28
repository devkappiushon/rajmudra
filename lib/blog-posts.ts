import type { Ground, Scene } from "@/components/kit/label";

// Posts kept in the code, so the blog works without the database. lib/blog.ts
// adds any posts from the admin editor to these; if both have the same slug,
// the editor's version wins. Prices and rules below were checked on 28 Dec 2026
// against the pages each post links to.
export type FilePost = {
  slug: string;
  title: string;
  metaTitle: string;
  description: string;
  excerpt: string;
  category: string;
  tags: string[];
  /** ISO time. */
  date: string;
  updated?: string;
  scene: Scene;
  ground: Ground;
  keyword: string;
  tldr: string;
  html: string;
  faq: { q: string; a: string }[];
};

export const filePosts: FilePost[] = [
  {
    slug: "whatsapp-automation-cost-india",
    title: "What WhatsApp automation costs a business in India",
    metaTitle: "WhatsApp Automation Cost in India: Real Rates and Examples",
    description: "Meta charges ₹0.8631 for a marketing message in India and gives each number 1,000 free replies a month. See the full bill for a small business, worked out.",
    excerpt: "Meta's current rupee rates, what is free, and the monthly bill for a coaching class that gets 40 enquiries a day.",
    category: "AI and automation",
    tags: ["WhatsApp", "AI agents", "Pricing"],
    date: "2026-12-28T12:30:00+05:30",
    scene: "phone",
    ground: "teal",
    keyword: "whatsapp automation cost india",
    tldr: "Replying to customers on WhatsApp costs very little: Meta gives each business number 1,000 free service messages a month, then charges ₹0.115 each. Promotions cost more, at ₹0.8631 a message. The larger costs are building the automation and keeping its answers correct.",
    html: `
<p>Many quotes for WhatsApp automation give you one monthly figure. That figure hides four separate costs, and only one of them goes to WhatsApp. Once you can see all four, it's easy to tell whether a quote is fair.</p>

<h2>The four costs</h2>
<ul>
<li><strong>Messages.</strong> Meta, which owns WhatsApp, charges for each message delivered through its business platform.</li>
<li><strong>The platform or provider.</strong> Many businesses use a company that sits between them and Meta. It may add a monthly fee, a markup on each message, or both.</li>
<li><strong>The AI model.</strong> If an AI agent writes the replies, the model company charges by the amount of text it reads and writes.</li>
<li><strong>The build.</strong> Someone has to connect your calendar, price list and records, set the rules and test it.</li>
</ul>
<p>The WhatsApp Business app on your phone is still free. These charges start when software sends the messages for you.</p>

<h2>What Meta charges in India</h2>
<p>These are the rates in Meta's own rupee price list, in force since 1 October 2026. Meta's pricing page says rates in rupees for messages to India don't change on 1 January 2027.</p>
<table>
<thead><tr><th>Type of message</th><th>Example</th><th>Price per message</th></tr></thead>
<tbody>
<tr><td>Marketing</td><td>"Our summer batch opens Monday"</td><td>₹0.8631</td></tr>
<tr><td>Utility</td><td>A booking confirmation or payment receipt</td><td>₹0.115</td></tr>
<tr><td>Authentication</td><td>A one-time password</td><td>₹0.115</td></tr>
<tr><td>Service</td><td>A reply to a customer who wrote to you</td><td>First 1,000 a month free, then ₹0.115</td></tr>
</tbody>
</table>
<p>Messages from customers to you cost nothing. A service message is one you send within 24 hours of the customer's last message, and each new message from them restarts that clock. After 24 hours you can only send a template that Meta has approved.</p>
<p>The 1,000 free replies belong to a phone number. They don't carry over to the next month. You can read the current terms on <a href="https://developers.facebook.com/docs/whatsapp/pricing">Meta's pricing page</a>.</p>

<h2>A worked example</h2>
<p>Take a coaching class in Dharampeth that gets 40 enquiries a day. This is an example we made up, and the sums use the rates above.</p>
<ul>
<li>40 enquiries a day for 30 days is 1,200 chats.</li>
<li>If the agent sends 6 replies in each chat, that is 7,200 service messages.</li>
<li>The first 1,000 are free. The other 6,200 cost ₹0.115 each, which is <strong>₹713</strong>.</li>
<li>One admission notice to all 1,200 people at ₹0.8631 is <strong>₹1,036</strong>.</li>
</ul>
<p>So Meta's part is about ₹1,750 for the month, before tax and before any provider's markup. One promotion cost more than answering every enquiry.</p>

<h2>Where the real money goes</h2>
<p>At this size, messages are the smallest line on the bill. The build is the largest. At Rajmudra an AI agent <a href="/ai-automation-agency-in-nagpur">starts at ₹1.5 lakh</a>, because the work is in the connections and the rules: which questions it may answer, what it must never promise, and when it hands the chat to a person.</p>
<p>You may not need that. If people ask the same five things and nobody has to check a calendar, a ready-made reply tool costs far less and is enough. Pay for a custom agent when a reply depends on something in your own records, such as a free slot, a batch that is full or an order that has shipped.</p>

<h2>How to keep the bill down</h2>
<ol>
<li><strong>Reply inside 24 hours.</strong> Late replies need a paid template.</li>
<li><strong>Say it in one message.</strong> Three short messages cost three times as much as one, and they're more annoying to read.</li>
<li><strong>Send promotions to people who asked.</strong> A list of 300 interested parents is worth more than 3,000 old numbers, and it costs a tenth as much.</li>
<li><strong>Ask for the markup in writing.</strong> A provider should tell you Meta's rate and its own charge as separate lines.</li>
</ol>

<h2>Questions to ask before you sign</h2>
<p>Whoever you hire, ask these four:</p>
<ul>
<li>Is the WhatsApp number registered to my business, and can I take it with me?</li>
<li>What do you add on top of Meta's rate?</li>
<li>What does the agent do when it doesn't know the answer?</li>
<li>Can my own staff pause it?</li>
</ul>
`,
    faq: [
      { q: "Is the WhatsApp Business API free in India?", a: "No, but replies are close to it. Each business number gets 1,000 free service messages a month, and then each one costs ₹0.115. Marketing messages cost ₹0.8631 each from the first one. The WhatsApp Business app on a phone remains free." },
      { q: "Do I pay when a customer messages me?", a: "No. Meta charges for messages your business sends. A customer's message also opens a 24-hour window in which you can reply without an approved template." },
      { q: "Can I use my existing WhatsApp number?", a: "Often yes, but it depends on how the number is used today and which provider you choose. Check this first, because moving a number can affect the app on your phone." },
      { q: "Do these prices include GST?", a: "No. The figures here are Meta's list rates before tax. Your provider may bill you separately and add its own charges." },
    ],
  },
  {
    slug: "website-cost-nagpur",
    title: "How much does a website cost in Nagpur?",
    metaTitle: "Website Cost in Nagpur: What You Pay For and Why",
    description: "Rajmudra's websites start at ₹25,000. See what changes the price of a website in Nagpur, what you pay every year after launch and what to check in a quote.",
    excerpt: "One quote says ₹10,000 and another says ₹1 lakh. Here is what the difference buys, and the yearly costs people forget.",
    category: "Websites",
    tags: ["Website design", "Pricing", "Nagpur"],
    date: "2026-12-28T12:00:00+05:30",
    scene: "receipt",
    ground: "marigold",
    keyword: "website cost in nagpur",
    tldr: "Our websites in Nagpur start at ₹25,000. The price rises with the number of different page designs, who writes the words, and whether the site takes payments or logins. After launch, plan for a domain, hosting and GST every year.",
    html: `
<p>Ask five people in Nagpur for a website and you'll get five prices, sometimes ten times apart. Nobody has to be cheating for that to happen. They are pricing different things and calling all of them "a website".</p>

<h2>What the price is made of</h2>
<p>These are the things that move a quote, starting with the one people expect least.</p>
<h3>Who writes the words</h3>
<p>Someone has to decide what the site says. If you send finished text and good photos, the project is smaller. If you send a visiting card and say "you know what to write", that work goes into the price, or it gets skipped and you end up with filler.</p>
<h3>How many different pages</h3>
<p>Count designs and not pages. Twenty product pages that share one layout are one design. A home page, a doctor's profile, a treatment page and a contact page are four.</p>
<h3>What the site has to do</h3>
<p>A site that shows information and collects enquiries is the simplest kind. Taking payments, booking slots, logins and links to your accounts software each add building and testing.</p>
<h3>Who checks it</h3>
<p>A finished site has been opened on a cheap phone, had its form tested and had its old links redirected. A low quote often leaves this out, and you find out from a customer.</p>

<h2>What we charge</h2>
<table>
<thead><tr><th>Kind of site</th><th>Starts at</th><th>Good for</th></tr></thead>
<tbody>
<tr><td>Business website</td><td>₹25,000</td><td>Clinics, studios, coaching classes, local services</td></tr>
<tr><td>Online store</td><td>₹25,000</td><td>Shops that sell and deliver products</td></tr>
<tr><td>Web app or portal</td><td>₹1.5 lakh</td><td>Customers or staff who need to log in</td></tr>
</tbody>
</table>
<p>These are the lowest prices we work at, before GST. You get one fixed figure in writing after we understand the job. The <a href="/pricing">pricing page</a> shows what makes it go up or down.</p>

<h2>What you pay every year</h2>
<p>The build is paid once. These come back.</p>
<ul>
<li><strong>The domain.</strong> Your address on the internet. First-year offers can be almost free, so look at the renewal price. In early December 2026 a .com renewed at ₹1,499 a year with Hostinger and ₹1,699 with GoDaddy in India, before GST and registry fees, according to <a href="https://www.hostinger.com/in/compare/hostinger-domains-vs-godaddy-domains">Hostinger's own comparison</a>.</li>
<li><strong>Hosting.</strong> The computer your site lives on. The right plan depends on how the site is built, so ask for the yearly figure before you agree to the build.</li>
<li><strong>Paid tools.</strong> Shopify, booking tools and some plugins charge monthly. A site can also be built without any.</li>
<li><strong>Care.</strong> Somebody has to update software, keep backups and change the holiday timings. That can be you, or a small monthly plan.</li>
</ul>

<h2>When a cheap website is fine</h2>
<p>If you need a page this week that shows your address, timings and a WhatsApp button, use a free Google Business Profile and a simple one-page builder. You don't need us for that. Spend more when the website has a job, such as convincing a parent, taking an order or bringing in people who have never heard of you.</p>

<h2>How to compare two quotes</h2>
<p>Put them side by side and look for these seven lines. If one is missing, ask.</p>
<ol>
<li>Number of page designs</li>
<li>Who writes the text and who supplies photos</li>
<li>Rounds of changes included</li>
<li>Forms tested, and where enquiries go</li>
<li>Domain and hosting registered in your name</li>
<li>Yearly costs after launch</li>
<li>What happens if you want to leave</li>
</ol>
<p>The fifth line matters most. If the domain is in somebody else's name, you're renting your own business address. We list <a href="/web-development-company-in-nagpur#checks">six checks you can do yourself</a> before you pay the last bill.</p>
`,
    faq: [
      { q: "What is the minimum cost of a website in Nagpur?", a: "You can get a one-page site from a builder for very little, or free with a Google Business Profile. A designed and written business website from Rajmudra starts at ₹25,000 before GST." },
      { q: "How long does a business website take?", a: "Plan for two to three weeks for a small site and four to six for a larger one. Waiting for text and photos is the most common delay." },
      { q: "Is an online store more expensive than a website?", a: "Our stores also start at ₹25,000. The price rises with the number of products to prepare, shipping rules and any link to your billing software." },
      { q: "Should I pay the full amount in advance?", a: "Pay in stages tied to something you can see: an approved design, a working version, the finished site on your own domain. Ask for the stages in the quote." },
    ],
  },
  {
    slug: "get-found-in-chatgpt-and-google-ai",
    title: "How to get your business named in ChatGPT and Google's AI answers",
    metaTitle: "How to Get Found in ChatGPT and Google AI Answers",
    description: "Google and OpenAI both say what a website needs to appear in AI answers. A plain checklist for local businesses in India, with links to their official pages.",
    excerpt: "Google says no special file or code is needed. Here is what does help, taken from Google's and OpenAI's own pages.",
    category: "Search",
    tags: ["SEO", "AI search", "Local business"],
    date: "2026-12-28T11:30:00+05:30",
    scene: "lighthouse",
    ground: "indigo",
    keyword: "how to appear in chatgpt",
    tldr: "You don't need special files or code for AI search. Let the search crawlers in, answer real questions in plain text on your own pages, and keep your business details the same everywhere. Nobody can guarantee a mention.",
    html: `
<p>A customer used to type "dentist near me" and scan a list. Now some of them ask ChatGPT, or read the AI answer at the top of Google and stop there. If your business isn't in that answer, they may never see your website.</p>
<p>A lot of people are selling secrets about this. The companies that run these tools have published what they need from a website, and it's shorter than you would think.</p>

<h2>What Google says</h2>
<p>Google's <a href="https://developers.google.com/search/docs/appearance/ai-features">guide to its AI search features</a> makes three points that will save you money:</p>
<ul>
<li>Your page must be in Google's index and allowed to show a snippet, the short preview under a result. A page Google can't show there can't be used in the AI answer.</li>
<li>You don't need a special text file, a special format or special code. Google says files such as llms.txt neither help nor harm your ranking.</li>
<li>Structured data, the hidden labels that describe a page, isn't required for AI answers. Google still recommends it because it can earn richer search results.</li>
</ul>
<p>Google's view is that this is still SEO. If someone offers you a separate "AI ranking" package, ask what it includes that ordinary SEO doesn't.</p>

<h2>What OpenAI says</h2>
<p>ChatGPT finds sites with a crawler, a program that reads web pages, called OAI-SearchBot. <a href="https://developers.openai.com/api/docs/bots">OpenAI's documentation</a> says a site that blocks it won't be shown in ChatGPT's search answers, though it can still appear as a plain link.</p>
<p>Some websites block it by accident, because a security plugin or an old rule keeps out every robot it doesn't know. OpenAI has a separate crawler, GPTBot, that collects text for training its models. You can block that one and still appear in ChatGPT search.</p>
<p>To check your site, open <code>yourdomain.com/robots.txt</code> in a browser and look for the word OAI-SearchBot with "Disallow: /" under it. Our <a href="/seo-report">free site report</a> checks this too.</p>

<h2>Write pages that can be quoted</h2>
<p>An AI answer is stitched together from sentences that make sense on their own. Compare these two:</p>
<blockquote><p>We offer world-class solutions tailored to your unique needs.</p></blockquote>
<blockquote><p>A root canal at our clinic in Dharampeth usually takes two visits. We're open until 9 pm on weekdays.</p></blockquote>
<p>Only the second one answers a question. Go through your main pages and add sentences like it:</p>
<ol>
<li>Write down ten questions customers ask on the phone.</li>
<li>Put each question on the right page as a heading.</li>
<li>Answer it in the first two sentences, with a number, a place or a time where you have one.</li>
<li>Put it in ordinary text. Words inside a picture or a PDF are harder to read and quote.</li>
</ol>

<h2>Fix your Google Business Profile</h2>
<p>For local searches, Google says it looks at three things: how relevant you are, how far away you are and how well known you are. You can't change the distance. <a href="https://support.google.com/business/answer/7091">Google's advice</a> for the other two is simple:</p>
<ul>
<li>Complete every detail of the profile and verify it.</li>
<li>Keep the timings right, including holidays.</li>
<li>Add photos.</li>
<li>Collect reviews and reply to them. Google says more reviews and good ratings can help.</li>
</ul>
<p>The same page says there is no way to pay for a better local ranking.</p>

<h2>Be the same everywhere</h2>
<p>If your website says one phone number, Justdial says another and Instagram has the old address, a machine has to guess which is right. Search for your own business name, open the first ten results and correct anything that is out of date. It takes one afternoon.</p>

<h2>How to tell if it's working</h2>
<p>Write a fixed list of ten questions a customer might ask. Once a month, ask them in ChatGPT and in Google, and note whether you're named and which page is linked. Answers change from day to day, so look at the trend over a few months.</p>
<p>Google Search Console, which is free, also reports how often your pages appear in Google's AI answers and how many people click.</p>
`,
    faq: [
      { q: "Can I pay to appear in ChatGPT's answers?", a: "You can't buy a place in the answer itself. OpenAI does run ads in ChatGPT in some places, and those are separate from the answers. Be careful with anyone who guarantees a mention." },
      { q: "Do I need an llms.txt file?", a: "Not for Google, which says it neither helps nor harms your visibility there. It's harmless to have one, but it should be last on your list." },
      { q: "How long does it take to show up?", a: "OpenAI says a change to robots.txt takes about 24 hours to reach its search. New or rewritten pages take longer, because they have to be found, read and trusted. Judge it over months." },
      { q: "Is AI search replacing Google?", a: "People use both. Google's AI answers come from the same index as its normal results, so work that helps one usually helps the other." },
    ],
  },
  {
    slug: "film-a-month-of-reels-in-one-day",
    title: "How to film a month of reels in one day",
    metaTitle: "How to Film a Month of Reels in One Day: A Shoot Plan",
    description: "A one-day plan for a shop, clinic or restaurant to film twelve reels: how to pick the ideas, group the shots, run the day and stay out of the edit for weeks.",
    excerpt: "Twelve reels, one location, one tired owner. A shoot plan you can copy, with the hour-by-hour timetable.",
    category: "Media",
    tags: ["Reels", "Video", "Social media"],
    date: "2026-12-28T11:00:00+05:30",
    scene: "projector",
    ground: "magenta",
    keyword: "film a month of reels in one day",
    tldr: "Plan twelve reels around four simple formats, group the shots by place and not by reel, and film everything in one day. Write the first line of each reel before the shoot. Three reels a week then lasts you four weeks.",
    html: `
<p>Many businesses stop posting reels after a few weeks. The ideas usually haven't run out. Setting up a phone, a light and a nervous owner takes an hour every time, and there's a shop to run.</p>
<p>The fix is to set up once. Three reels a week for four weeks is twelve reels, and you can film twelve in a day if the planning is done before anyone picks up a camera.</p>

<h2>Pick four formats, not twelve ideas</h2>
<p>Twelve new ideas is hard. Four formats with three reels each is easy. These work for almost any local business:</p>
<table>
<thead><tr><th>Format</th><th>What happens</th><th>Example for a bakery</th></tr></thead>
<tbody>
<tr><td>One question</td><td>You answer something customers ask</td><td>"Can I order an eggless cake for today?"</td></tr>
<tr><td>Watch it made</td><td>Hands at work, hardly any talking</td><td>Icing a three-layer cake</td></tr>
<tr><td>Don't do this</td><td>A common mistake and how to avoid it</td><td>How people ruin a cake on the way home</td></tr>
<tr><td>Meet someone</td><td>One person, one small story</td><td>The baker who starts at 4 am</td></tr>
</tbody>
</table>

<h2>Write the first line before the shoot</h2>
<p>People decide whether to keep watching almost at once, so the first line has to earn the second one. Write all twelve first lines the day before. A good one names a person or a problem.</p>
<ul>
<li>Weak: "Hi friends, welcome to our page."</li>
<li>Better: "Your cake is melting in the car. Here's why."</li>
</ul>
<p>You don't need a full script. A first line, three points and a last line fit on one card for each reel, and they leave the person room to sound like themselves.</p>

<h2>Group shots by place</h2>
<p>This is where the time is saved. Don't finish reel one and move on to reel two. List every shot you need, then sort the list by where the camera stands. All the counter shots happen together, then all the kitchen shots, then all the talking.</p>
<p>Bring three or four different shirts for anyone who speaks. Otherwise the whole month looks like one Tuesday, which it was.</p>

<h2>The timetable</h2>
<table>
<thead><tr><th>Time</th><th>What you film</th></tr></thead>
<tbody>
<tr><td>8:00</td><td>Set up near a window. Clear the background. Test the sound.</td></tr>
<tr><td>8:30</td><td>Hands at work, while the place is quiet</td></tr>
<tr><td>10:30</td><td>Close-ups of the product and the details</td></tr>
<tr><td>11:30</td><td>The three question reels, spoken to camera</td></tr>
<tr><td>13:00</td><td>Lunch. Copy the files to a second place.</td></tr>
<tr><td>14:00</td><td>The three "don't do this" reels</td></tr>
<tr><td>15:30</td><td>The three people, one at a time, in a quiet corner</td></tr>
<tr><td>17:00</td><td>The street, the signboard, customers who have agreed to be filmed</td></tr>
<tr><td>18:00</td><td>Anything you missed</td></tr>
</tbody>
</table>
<p>Do the hardest talking before lunch. Energy drops in the afternoon, and it shows.</p>

<h2>Five things that ruin the footage</h2>
<ol>
<li><strong>Bad sound.</strong> A small clip-on microphone matters more than a better camera. Switch off the fan.</li>
<li><strong>Filming sideways.</strong> Hold the phone upright. Reels fill a tall 9:16 screen.</li>
<li><strong>Important things at the edges.</strong> Buttons and captions cover the bottom and sides, so keep faces and text near the middle.</li>
<li><strong>No permission.</strong> Ask before you film customers, and ask a parent before you film a child.</li>
<li><strong>Songs you can't use.</strong> Business accounts don't get every song that personal accounts do. Choose from the music the app offers your account.</li>
</ol>

<h2>After the shoot</h2>
<p>Edit in batches as well. Cut all twelve, then add captions to all twelve, because many people watch with the sound off. Schedule them for the month, and keep one slot free each week for something that has just happened.</p>
<p>At the end of the month, look at which format people watched to the end or sent to a friend. Film five of those next time and drop the weakest one.</p>
<p>You can do all of this with a phone. If you'd like a crew, a script and an editor for the day, that is what our <a href="/video-production-company-in-nagpur">video team</a> does, and our <a href="/social-media-marketing-company-in-nagpur">social media team</a> can run the month that follows.</p>
`,
    faq: [
      { q: "Is a phone good enough for business reels?", a: "Yes, for most of them. A recent phone, window light and a clip-on microphone are enough. Hire a crew for an ad, a launch or anything that will be used for a year." },
      { q: "How many reels should a small business post in a week?", a: "Choose a number you can keep up for three months. Three a week is a good place to start, and two good ones are better than five rushed ones." },
      { q: "What if the owner doesn't want to be on camera?", a: "Film the work. Hands, products and the place itself can carry half the month, with a voice recorded afterwards." },
      { q: "How long should a reel be?", a: "As long as the idea needs. One question with one answer usually fits in 20 to 40 seconds. If you can cut a sentence without losing anything, cut it." },
    ],
  },
];
