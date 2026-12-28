// Draws the picture people see when a page is shared on WhatsApp, LinkedIn or X.
// Each card is built from the page itself: its headline, its colour and its drawing or
// screenshot. Run it after changing a headline or a top picture:
//   npm run build && npm start -- -p 4317
//   npm i --no-save playwright-core && node scripts/og-cards.mjs http://localhost:4317
// Add paths at the end to redo only those pages.
import fs from "node:fs";
import { chromium } from "playwright-core";

const [base = "http://localhost:4317", ...only] = process.argv.slice(2);
const DIR = "public/og/cards";
const LIST = "lib/og-cards.json";
fs.mkdirSync(DIR, { recursive: true });

const xml = await (await fetch(`${base}/sitemap.xml`)).text();
const paths = only.length ? only : [...new Set([...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname))].filter((p) => !p.startsWith("/blog/tag/"));
const cards = only.length ? JSON.parse(fs.readFileSync(LIST, "utf8")) : {};
const browser = await chromium.launch({ channel: "msedge" });

/** Runs in the page: swaps it for the card and returns the headline. */
function draw(spare) {
  const h1 = document.querySelector("main h1, h1");
  const title = h1.innerText.replace(/\s+/g, " ").trim();
  const top = h1.closest("section, header") ?? h1.parentElement;
  const css = getComputedStyle(top);
  const shots = [...top.querySelectorAll("img")].map((i) => i.currentSrc || i.src);
  const art = [...top.querySelectorAll('svg[viewBox="0 0 360 270"]')].map((s) => s.innerHTML);
  const plain = !shots.length && !art.length;
  const bg = plain ? "#bfe0dc" : css.backgroundColor;
  const fg = plain ? "#0f1111" : css.color;
  const svg = (inner, style) => `<svg viewBox="0 0 360 270" style="display:block;${style}">${inner}</svg>`;
  const reel = art.length > 2;
  const holes = `<div style="display:flex;justify-content:space-between;padding:7px 8px">${"<i style='width:18px;height:11px;border-radius:3px;background:#fbf4e6'></i>".repeat(6)}</div>`;
  const grounds = reel ? [...top.querySelectorAll('svg[viewBox="0 0 360 270"]')].map((s) => getComputedStyle(s.parentElement).backgroundColor) : [];
  const picture = reel
    ? `<div style="position:absolute;left:0;right:0;bottom:0;display:flex;gap:4px;background:#0f1111">${art.slice(0, 5).map((a, i) => `<div style="flex:1;background:#0f1111">${holes}<div style="margin:0 4px;padding:12px 14px 0;background:${grounds[i]}">${svg(a, "width:100%")}</div>${holes}</div>`).join("")}</div>`
    : shots.length
      ? `<div style="position:absolute;left:560px;top:96px;width:760px;height:520px;overflow:hidden;border:5px solid #0f1111;border-radius:16px 0 0 0;background:#0f1111"><div style="display:flex;gap:9px;padding:13px 16px">${["#fe5100", "#ffb703", "#0e9384"].map((c) => `<i style="width:14px;height:14px;border-radius:9px;background:${c}"></i>`).join("")}</div><img src="${shots[0]}" style="width:760px;max-width:none;display:block"></div>
         ${shots[1] ? `<div style="position:absolute;left:905px;bottom:0;width:206px;height:320px;overflow:hidden;border:5px solid #0f1111;border-bottom:0;border-radius:26px 26px 0 0;background:#0f1111;outline:3px solid #fffdf7;padding:7px 7px 0"><img src="${shots[1]}" style="width:100%;display:block;border-radius:15px 15px 0 0"></div>` : ""}`
      : svg(plain ? spare : art[0], "position:absolute;right:26px;bottom:0;width:540px");
  const box = reel ? "width:1000px;height:200px" : shots.length ? "width:460px;height:330px" : "width:530px;height:350px";
  document.documentElement.style.overflow = "hidden";
  document.body.innerHTML = `<div id="card" style="position:fixed;inset:0;z-index:99999;width:1200px;height:630px;padding:16px;background:#fffdf7">
    <div style="position:relative;width:100%;height:100%;overflow:hidden;border:6px solid #0f1111;border-radius:16px;background:${bg};color:${fg}">
      <div style="position:absolute;left:48px;top:${reel ? 34 : 44}px;font:800 34px/1 var(--font-display);letter-spacing:-.02em">Rajmudra</div>
      ${reel ? "" : `<div style="position:absolute;left:48px;bottom:42px;font:600 23px/1 Poppins,sans-serif">rajmudramedia.com</div>`}
      ${picture}
      <div style="position:absolute;left:48px;top:${reel ? 88 : 112}px;${box};display:flex;align-items:center"><p id="t" style="margin:0;font-family:var(--font-display);font-weight:800;font-stretch:86%;letter-spacing:-.035em;line-height:1;text-wrap:balance"></p></div>
    </div></div>`;
  const t = document.getElementById("t");
  t.textContent = title;
  const room = t.parentElement;
  for (let s = 84; s > 34; s -= 2) {
    t.style.fontSize = `${s}px`;
    if (t.offsetHeight <= room.clientHeight && t.scrollWidth <= room.clientWidth) break;
  }
  return { title, photo: shots.length > 0 };
}

let spare = "";
{
  const p = await browser.newPage();
  await p.goto(`${base}/pricing`);
  spare = await p.locator('main svg[viewBox="0 0 360 270"]').first().innerHTML();
  await p.close();
}

const queue = [...paths];
async function worker() {
  const ctx = await browser.newContext({ viewport: { width: 1200, height: 630 }, reducedMotion: "reduce" });
  const page = await ctx.newPage();
  for (let path; (path = queue.shift()); ) {
    await page.goto(base + path, { waitUntil: "load" });
    await page.evaluate(() => document.fonts.ready);
    const name = path === "/" ? "home" : path.slice(1).replaceAll("/", "-");
    let title, photo;
    if (path === "/") {
      // The home page's own top, fort and sun as they are. Only the menu and the cookie bar are left out.
      title = "Rajmudra: we build the digital infrastructure your business runs on";
      await page.addStyleTag({ content: "header,[role=dialog],[aria-label*=ookie]{display:none!important}" });
      await page.evaluate(() => document.body.insertAdjacentHTML("beforeend", '<img src="/brand/rajmudra/horizontal-full-color.svg" style="position:fixed;left:40px;top:32px;height:44px;z-index:99999">'));
      await page.waitForTimeout(1500);
    } else {
      ({ title, photo } = await page.evaluate(draw, spare));
      await page.waitForFunction(() => [...document.images].every((i) => i.complete && i.naturalWidth));
    }
    const file = `${name}.${photo ? "jpg" : "png"}`;
    await page.screenshot({ path: `${DIR}/${file}`, ...(photo ? { type: "jpeg", quality: 86 } : {}) });
    cards[path] = { file: `cards/${file}`, alt: title };
  }
  await ctx.close();
}
await Promise.all([worker(), worker(), worker()]);
await browser.close();
fs.writeFileSync(LIST, `${JSON.stringify(Object.fromEntries(Object.entries(cards).sort()), null, 2)}\n`);
const big = fs.readdirSync(DIR).filter((f) => fs.statSync(`${DIR}/${f}`).size > 300_000);
console.log(`${paths.length} cards.`, big.length ? `Over 300 KB: ${big.join(", ")}` : "All under 300 KB.");
