import { readFileSync, writeFileSync } from "node:fs";

const src = (name) => readFileSync(`src/${name}`, "utf8").replaceAll("\r\n", "\n");
const js = src("ui.js.txt");
if (/<\/script/i.test(js)) throw new Error("ui.js.txt must not contain a closing script tag");

const base = src("base.css.txt");
const about = "A CRM for small businesses: deals, notes, files and follow-ups on one board.";

const page = (title, css, body) =>
  '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' +
  `<title>${title}</title><meta name="description" content="${about}"><meta property="og:title" content="${title}">` +
  `<meta property="og:description" content="${about}"><meta property="og:image" content="%ORIGIN%/pipeline.jpg">` +
  `<link rel="icon" href="/icon.svg"><style>${base}${css}</style></head><body>${body}</body></html>`;

const app = src("page.css.txt");
const pages = {
  APP: page(
    "Hearth",
    app,
    '<div id="app"><main class="narrow"><p class="state" role="status">Loading…</p></main></div>' +
      '<script src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit" async defer></script>' +
      `<script>${js}</script>`,
  ),
  LANDING: page("Hearth: a CRM for small businesses", src("landing.css.txt"), src("landing.html.txt")),
  NOT_FOUND: page(
    "Page not found · Hearth",
    app,
    '<main class="narrow"><a class="brand" href="/"><img src="/icon.svg" alt="">Hearth</a><h1>There is no page here</h1>' +
      '<p class="lede">The address may be mistyped, or the page has moved.</p><p><a href="/">Go to the home page</a></p></main>',
  ),
};

const esc = (s) => s.replace(/\\/g, "\\\\").replace(/`/g, "\\`").replace(/\$\{/g, "\\${");
writeFileSync(
  "src/page.ts",
  "// Generated from the .txt sources by `npm run build:page`; do not edit.\n" +
    Object.entries(pages)
      .map(([name, html]) => `export const ${name} = \`${esc(html)}\`;\n`)
      .join(""),
);
