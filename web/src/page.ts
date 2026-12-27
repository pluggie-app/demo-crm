// Generated from the .txt sources by `npm run build:page`; do not edit.
export const APP = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Hearth</title><meta name="description" content="A CRM for small businesses: deals, notes, files and follow-ups on one board."><meta property="og:title" content="Hearth"><meta property="og:description" content="A CRM for small businesses: deals, notes, files and follow-ups on one board."><meta property="og:image" content="%ORIGIN%/pipeline.jpg"><link rel="icon" href="/icon.svg"><style>@font-face{font-family:"Young Serif";src:url(/fonts/young-serif.woff2) format("woff2");font-display:swap}
@font-face{font-family:"Instrument Sans";src:url(/fonts/instrument-sans.woff2) format("woff2");font-weight:400 700;font-display:swap}
:root{--ink:#2b2420;--muted:#6f625a;--bg:#faf6f1;--card:#fff;--line:#e0d4c5;--ember:#c4491c;--ember-d:#9c3714;--display:"Young Serif",Georgia,serif}
*{box-sizing:border-box}body{margin:0;font:16px/1.5 "Instrument Sans",system-ui,sans-serif;color:var(--ink);background:var(--bg)}
h1,h2{font-family:var(--display);font-weight:400;line-height:1.15;text-wrap:balance}
.brand{display:inline-flex;gap:.5rem;align-items:center;font:400 1.2rem var(--display);color:inherit;text-decoration:none;margin:0}.brand img{width:1.6rem;height:1.6rem}
:focus-visible{outline:2px solid var(--ember);outline-offset:2px}
a{color:var(--ember-d)}h3{font-size:.95rem;margin:1.5rem 0 .4rem}
header{display:flex;gap:.5rem 1.5rem;align-items:center;padding:.7rem 1.25rem;background:var(--card);border-bottom:1px solid var(--line)}
nav{display:flex;gap:.25rem;flex:1}nav a{padding:.45rem .75rem;border-radius:6px;color:var(--ink);text-decoration:none}nav a:hover{background:#f1e9df}nav a[aria-current]{background:var(--ink);color:#fff}
.who{display:flex;gap:.6rem;align-items:center;white-space:nowrap}#view{padding:1.25rem;max-width:90rem;margin:0 auto}#view>h1{font-size:1.7rem;margin:.25rem 0 1rem}#view>h2{font-size:1.2rem;margin:2rem 0 .75rem}
button,input,select,textarea{font:inherit;color:inherit;border:1px solid #cdbfae;border-radius:6px;padding:.45rem .7rem;background:#fff;min-width:0}
button{cursor:pointer}button:hover{border-color:var(--ember)}
button.primary{background:var(--ember);color:#fff;border-color:var(--ember)}button.primary:hover{background:var(--ember-d)}
button.danger{color:#a00;border-color:#e0b4b4}button.danger.sure{background:#a00;color:#fff}button.link{border:0;background:none;padding:0;color:var(--ember-d);text-align:left;font-weight:600}button.link:hover{text-decoration:underline}
button:disabled{opacity:.5;cursor:not-allowed}
.board{display:grid;grid-template-columns:repeat(5,minmax(200px,1fr));gap:.75rem;overflow-x:auto;margin-top:1rem;padding-bottom:.5rem}
.col{background:#f1e9df;border-radius:8px;padding:.6rem;min-height:12rem}.col h2{font:600 .95rem "Instrument Sans",sans-serif;display:flex;justify-content:space-between;gap:.4rem;margin:.1rem 0 .6rem}.cap{text-transform:capitalize}
.card{background:var(--card);border:1px solid var(--line);border-radius:8px;padding:.7rem;margin-bottom:.5rem;display:grid;gap:.35rem}.card select{width:100%;text-transform:capitalize}.card .link{overflow-wrap:anywhere}
.meta{color:var(--muted);font-size:.9rem;margin:0}.chip{display:inline-block;padding:0 .55rem;border-radius:999px;background:#efe3d6;font-size:.82rem;font-weight:400;white-space:nowrap}.chip.late{background:#f7d5cc;color:#8a1f06}
.row{display:flex;gap:.5rem;flex-wrap:wrap;margin:.5rem 0}.row input{flex:1 1 8rem}.end{justify-content:space-between;margin-top:1.5rem;padding-top:1rem;border-top:1px solid var(--line)}
table{border-collapse:collapse;width:100%;background:var(--card);border:1px solid var(--line)}th,td{text-align:left;padding:.6rem .8rem;border-bottom:1px solid var(--line);overflow-wrap:anywhere}th{font-size:.85rem;color:var(--muted);font-weight:500}
.narrow{max-width:30rem;margin:2.5rem auto;padding:0 1.25rem}.narrow h1{font-size:2.1rem;margin:2rem 0 .5rem}.narrow label{display:grid;gap:.25rem;margin:.9rem 0;font-weight:500}.narrow textarea{width:100%}.narrow .primary{padding:.65rem 1.2rem;margin-top:.75rem}
.lede{color:var(--muted);margin:0 0 1.25rem}.ok{padding:1rem;background:#e8f3e6;border-radius:8px}.foot{margin-top:2.5rem;color:var(--muted)}
.people{list-style:none;padding:0;display:grid;gap:.5rem}.people button{width:100%;text-align:left;padding:.75rem .9rem;display:grid;grid-template-columns:1fr auto;gap:0 .75rem}.people .meta{grid-column:1/-1}
.slots{display:grid;grid-template-columns:repeat(auto-fill,minmax(4.75rem,1fr));gap:.4rem;margin:.75rem 0}.slots p{grid-column:1/-1;margin:0}.slot{padding:.55rem .3rem}.slot[aria-pressed=true]{background:var(--ember);color:#fff;border-color:var(--ember)}
.drawer{color:inherit;border:0;max-width:34rem;width:100%;height:100dvh;max-height:none;margin:0 0 0 auto;padding:1.5rem;background:var(--bg)}.drawer::backdrop{background:#2b242080}.drawer h2{margin:0 0 .3rem;font-size:1.5rem}
.list{list-style:none;padding:0;margin:0}.list li{display:flex;gap:.6rem;align-items:baseline;padding:.6rem 0;border-bottom:1px solid var(--line)}.list .grow{flex:1;min-width:0;overflow-wrap:anywhere}.list p{margin:0}
.bars{display:grid;gap:.9rem;max-width:44rem}.bar{display:grid;grid-template-columns:7rem 1fr 10rem;gap:.6rem;align-items:center}.fill{height:1.1rem;background:var(--ember);border-radius:3px;min-width:2px}
.state{padding:2rem 0;color:var(--muted)}
.toast{position:fixed;bottom:1rem;left:50%;transform:translateX(-50%);background:var(--ink);color:#fff;padding:.7rem 1.1rem;border-radius:8px;width:max-content;max-width:calc(100vw - 2rem);z-index:9}.toast.bad{background:#a00}
@media(max-width:700px){header{flex-wrap:wrap;padding:.7rem 1rem 0}.who{margin-left:auto}.who .name{display:none}nav{order:3;flex:1 0 100%;margin:0 -1rem;padding:0 .6rem .5rem;overflow-x:auto;scrollbar-width:none}nav a{padding:.5rem .4rem;font-size:.93rem}
#view{padding:1rem}input,select,textarea{font-size:16px}button,select,input{min-height:2.75rem}button.link{min-height:2rem}.row>*{flex:1 1 100%}.row.end>*,.row>button{flex:1 1 auto}
.board{grid-template-columns:repeat(5,78vw);scroll-snap-type:x mandatory;margin:1rem -1rem 0;padding:0 1rem .5rem;scroll-padding:1rem}.col{scroll-snap-align:start}
.bar{grid-template-columns:1fr auto;gap:.2rem .6rem}.bar .track{grid-row:2;grid-column:1/-1}
table,tbody,tr,td{display:block}thead{display:none}table{border:0;background:none}tr{background:var(--card);border:1px solid var(--line);border-radius:8px;padding:.6rem .8rem;margin-bottom:.5rem}td{border:0;padding:.1rem 0}td:first-child{font-weight:600}td:empty{display:none}}
</style></head><body><div id="app"><main class="narrow"><p class="state" role="status">Loading…</p></main></div><script src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit" async defer></script><script>const $ = (s, r = document) => r.querySelector(s);
const h = (tag, props, ...kids) => {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(props || {})) {
    if (k.startsWith("on")) el.addEventListener(k.slice(2), v);
    else if (k === "class") el.className = v;
    else if (v !== false && v != null) el.setAttribute(k, v === true ? "" : v);
  }
  return add(el, kids);
};
const add = (el, kids) => { for (const kid of kids.flat()) if (kid != null && kid !== false) el.append(kid.nodeType ? kid : String(kid)); return el; };
const fill = (el, ...kids) => { el.replaceChildren(); return add(el, kids); };

const api = async (method, path, body) => {
  let res;
  try {
    res = await fetch("/api" + path, { method, headers: body ? { "content-type": "application/json" } : {}, body: body ? JSON.stringify(body) : undefined });
  } catch { throw new Error("You seem to be offline. Check your connection and try again."); }
  const out = await res.json().catch(() => null);
  if (!res.ok || !out) throw Object.assign(new Error((out && out.error) || "Something went wrong. Please try again."), { status: res.status });
  return out;
};
const money = (n) => "$" + Number(n).toLocaleString("en-US");
const london = (iso, options) => new Date(iso).toLocaleString("en-GB", { timeZone: "Europe/London", ...options });
const clock = (iso) => london(iso, { hour: "2-digit", minute: "2-digit" });
const dayName = (iso) => london(iso, { weekday: "short", day: "numeric", month: "short" });
const today = () => new Date().toLocaleDateString("en-CA", { timeZone: "Europe/London" });
const worth = (n) => (n ? money(n) : "No value yet");
/** Notes written by the booking hook hold UTC timestamps. */
const readable = (text) => text.replace(/\\d{4}-\\d\\d-\\d\\dT[\\d:.]+Z/g, (iso) => dayName(iso) + ", " + clock(iso) + " London time");
const root = $("#app");
const toast = (msg, bad) => {
  document.querySelectorAll(".toast").forEach((t) => t.remove());
  const t = h("div", { class: "toast" + (bad ? " bad" : ""), role: bad ? "alert" : "status" }, msg);
  (document.querySelector("dialog[open]") || document.body).append(t);
  setTimeout(() => t.remove(), 5000);
};
const failed = (e) => {
  if (e.status === 401 && me) { me = null; document.querySelectorAll("dialog").forEach((d) => d.close()); login(); toast("Your session ended. Please sign in again.", true); }
  else toast(e.message, true);
};
/** Runs an action once at a time: its button is off until the answer is in. */
const act = (fn) => async (e) => {
  e.preventDefault();
  const el = e.currentTarget, button = el.tagName === "FORM" ? $("button:not([type=button])", el) : el;
  if (button.disabled) return;
  button.disabled = true;
  try { await fn(el, el.tagName === "FORM" ? Object.fromEntries(new FormData(el)) : null); } catch (err) { failed(err); } finally { button.disabled = false; }
};
/** Shows "Loading…", then the view, or what went wrong with a way to try again. */
const load = async (box, render) => {
  fill(box, h("p", { class: "state", role: "status" }, "Loading…"));
  try { await render(); } catch (e) {
    if (e.status === 401 && me) return failed(e);
    fill(box, h("div", { class: "state", role: "alert" }, h("p", null, e.message), h("button", { onclick: () => load(box, render) }, "Try again")));
  }
};
const CAN = { viewer: [], rep: ["write", "move"], manager: ["write", "move", "delete"], admin: ["write", "move", "delete", "team"] };
const ROLE = { admin: "Does everything, and sets roles", manager: "Also deletes deals", rep: "Adds and moves deals", viewer: "Reads only" };
const can = (a) => CAN[me.role].includes(a);
let me = null;

const brand = () => h("a", { class: "brand", href: "/" }, h("img", { src: "/icon.svg", alt: "" }), "Hearth");
const page = (title, lede, ...body) => fill(root, h("main", { class: "narrow" }, brand(), h("h1", null, title), h("p", { class: "lede" }, lede), body));

function captcha(box) {
  let id = null;
  const timer = setInterval(async () => {
    if (!window.turnstile) return;
    clearInterval(timer);
    try { const { turnstileSiteKey } = await api("GET", "/config"); id = window.turnstile.render(box, { sitekey: turnstileSiteKey, theme: "light" }); } catch (e) { fill(box, h("p", { role: "alert" }, "The human check did not load. Please reload the page.")); }
  }, 100);
  return {
    token() { const t = id && window.turnstile.getResponse(id); if (!t) throw new Error("Please wait for the human check to finish, then try again."); return t; },
    reset() { if (id) window.turnstile.reset(id); },
  };
}

const field = (label, name, type, required) => h("label", null, label + (required ? "" : " (optional)"), h("input", { name, type, required: !!required, autocomplete: { company: "organization", phone: "tel" }[name] || name }));

function leadView() {
  const box = h("div"), check = captcha(box);
  page("Talk to us", "Tell us a little about your team and what you need.", h("form", { onsubmit: act(async (f, v) => {
    const answers = Object.fromEntries(Object.entries(v).filter(([k, x]) => x !== "" && !k.startsWith("cf-")));
    try { await api("POST", "/leads", { answers, captchaToken: check.token() }); } catch (e) { check.reset(); throw e; }
    f.replaceWith(h("div", { class: "ok", role: "status" }, "Thanks, we have your message. ", h("a", { href: "/book" }, "Book a call"), " if you would rather talk."));
  }) }, field("Name", "name", "text", true), field("Email", "email", "email", true), field("Phone", "phone", "tel"), field("Company", "company", "text"),
    h("label", null, "How can we help? (optional)", h("textarea", { name: "message", rows: "4" })), box, h("button", { class: "primary" }, "Send message")),
  h("p", { class: "foot" }, "This is a demo: your message shows up in its ", h("a", { href: "/app" }, "pipeline"), "."));
}

function nextWeekday() {
  const d = new Date(today() + "T12:00:00Z");
  do d.setUTCDate(d.getUTCDate() + 1); while (d.getUTCDay() % 6 === 0);
  return d.toISOString().slice(0, 10);
}

function bookView() {
  const day = h("input", { type: "date", required: true, min: today(), value: nextWeekday() });
  const slots = h("div", { class: "slots", role: "group", "aria-label": "Times" });
  const box = h("div"), check = captcha(box);
  const send = h("button", { class: "primary" }, "Book this call");
  let chosen = null;
  const pick = () => load(slots, async () => {
    chosen = null;
    const asked = day.value;
    if (!asked) return fill(slots, h("p", { class: "meta" }, "Pick a day to see its free times."));
    const { slots: list } = await api("GET", "/slots?date=" + asked);
    if (asked !== day.value) return;
    fill(slots, list.length ? list.map((s) => h("button", { type: "button", class: "slot", "aria-pressed": "false", onclick: (ev) => {
      chosen = s;
      slots.querySelectorAll(".slot").forEach((b) => b.setAttribute("aria-pressed", String(b === ev.currentTarget)));
    } }, clock(s.start))) : h("p", null, "Nothing is free that day. We take calls on weekdays, 09:00 to 17:00."));
  });
  day.addEventListener("change", pick);
  page("Book a 30\\u2011minute call", "Pick a day and a time. All times are London time.", h("form", { onsubmit: act(async (f, v) => {
    if (!chosen) throw new Error("Pick a time first.");
    const s = chosen;
    try { await api("POST", "/book", { name: v.name, email: v.email, start: s.start, end: s.end, captchaToken: check.token() }); } catch (e) { check.reset(); if (e.status === 409) pick(); throw e; }
    f.replaceWith(h("p", { class: "ok", role: "status" }, "You are booked for " + dayName(s.start) + " at " + clock(s.start) + ", London time."));
  }) }, h("label", null, "Day", day), slots, field("Name", "name", "text", true), field("Email", "email", "email", true), box, send),
  h("p", { class: "foot" }, "This is a demo: nobody will call, and no email is sent."));
  pick();
}

function login() {
  const list = h("div");
  page("Who are you today?", "This demo has no passwords. Pick a teammate and see Hearth as they do.", list);
  load(list, async () => {
    const { members } = await api("GET", "/team/login");
    fill(list, h("ul", { class: "people" }, members.map((m) => h("li", null, h("button", { onclick: act(async () => { me = (await api("POST", "/session", { email: m.email })).member; shell(); }) },
      h("strong", null, m.name), h("span", { class: "chip cap" }, m.role), h("span", { class: "meta" }, ROLE[m.role]))))));
  });
}

const VIEWS = { pipeline, contacts, reports, inbox, team };
const LABEL = { pipeline: "Pipeline", contacts: "Contacts", reports: "Reports", inbox: "Inbox", team: "Team" };
function shell() {
  const tabs = Object.keys(VIEWS).filter((t) => t !== "team" || can("team"));
  const tab = tabs.find((t) => "#" + t === location.hash) || "pipeline";
  const body = h("main", { id: "view" });
  document.title = LABEL[tab] + " · Hearth";
  fill(root, h("header", null, brand(), h("nav", { "aria-label": "Main" }, tabs.map((t) => h("a", { href: "#" + t, "aria-current": t === tab ? "page" : null }, LABEL[t]))),
    h("span", { class: "who" }, h("span", { class: "name" }, me.name), h("span", { class: "chip cap" }, me.role), h("button", { onclick: act(async () => { await api("DELETE", "/session"); me = null; login(); }) }, "Sign out"))), body);
  load(body, () => VIEWS[tab](body));
}
addEventListener("hashchange", () => { if (me) shell(); });

async function pipeline(body) {
  const [{ stages, deals }, { contacts: people }] = await Promise.all([api("GET", "/pipeline"), api("GET", "/contacts")]);
  const who = new Map(people.map((c) => [c.id, c.name]));
  const board = h("div", { class: "board", tabindex: "0", role: "region", "aria-label": "Deals by stage" });
  const move = async (d, stage) => {
    const before = d.stage;
    d.stage = stage; draw();
    try { await api("POST", "/deals/" + d.id + "/stage", { stage }); toast(d.title + " moved to " + stage); } catch (e) { d.stage = before; draw(); failed(e); }
  };
  const draw = () => fill(board, stages.map((s) => {
    const col = deals.filter((d) => d.stage === s);
    return h("section", { class: "col" }, h("h2", null, h("span", { class: "cap" }, s), h("span", { class: "chip" }, col.length + " · " + money(col.reduce((a, d) => a + d.value, 0)))),
      col.map((d) => h("article", { class: "card" }, h("button", { class: "link", onclick: act(() => detail(d)) }, d.title), h("p", { class: "meta" }, worth(d.value) + (who.has(d.contactId) ? " · " + who.get(d.contactId) : "")),
        can("move") && h("select", { "aria-label": "Stage of " + d.title, onchange: (e) => move(d, e.target.value) }, stages.map((x) => h("option", { value: x, selected: x === d.stage }, x))))));
  }));
  draw();
  fill(body, h("h1", null, "Pipeline"), can("write") && h("form", { class: "row", onsubmit: act(async (f, v) => { await api("POST", "/deals", { title: v.title, value: Number(v.value || 0), contactId: v.contactId || undefined }); toast("Deal added"); shell(); }) },
    h("input", { name: "title", placeholder: "New deal", "aria-label": "Deal title", required: true }), h("input", { name: "value", type: "number", min: "0", placeholder: "Value in $", "aria-label": "Value in dollars" }),
    h("select", { name: "contactId", "aria-label": "Contact" }, h("option", { value: "" }, "No contact"), people.map((c) => h("option", { value: c.id }, c.name))), h("button", { class: "primary" }, "Add deal")), board);
}

async function detail(deal) {
  const dlg = h("dialog", { class: "drawer", "aria-label": deal.title });
  const path = "/deals/" + deal.id;
  const draw = async () => {
    const { activity, followups, attachments } = await api("GET", path);
    const none = (text) => h("p", { class: "meta" }, text);
    const saved = async (text) => { await draw(); toast(text); };
    fill(dlg, h("h2", null, deal.title), h("p", { class: "meta" }, h("span", { class: "cap" }, deal.stage), " · " + worth(deal.value)),
      h("h3", null, "Follow-ups"), followups.length ? h("ul", { class: "list" }, followups.map((f) => h("li", null,
        h("span", { class: "chip" + (f.status === "open" && f.dueAt < today() ? " late" : "") }, dayName(f.dueAt)), h("span", { class: "grow" }, f.title, h("p", { class: "meta" }, f.owner)),
        f.status === "open" && can("write") ? h("button", { onclick: act(async () => { await api("POST", "/followups/" + f.id + "/done"); await saved("Follow-up done"); }) }, "Done") : h("span", { class: "chip cap" }, f.status)))) : none("No follow-ups yet."),
      can("write") && h("form", { class: "row", onsubmit: act(async (f, v) => { await api("POST", path + "/followups", v); await saved("Follow-up added"); }) }, h("input", { name: "title", placeholder: "Follow up on…", "aria-label": "Follow-up", required: true }), h("input", { name: "dueAt", type: "date", "aria-label": "Due date", required: true }), h("button", null, "Add")),
      h("h3", null, "Activity"), activity.length ? h("ul", { class: "list" }, activity.map((a) => h("li", null, h("span", { class: "chip cap" }, a.kind), h("span", { class: "grow" }, readable(a.text))))) : none("Nothing has happened yet."),
      can("write") && h("form", { class: "row", onsubmit: act(async (f, v) => { await api("POST", path + "/notes", v); await saved("Note saved"); }) }, h("input", { name: "text", placeholder: "Add a note", "aria-label": "Note", required: true }), h("button", null, "Save")),
      h("h3", null, "Files"), attachments.length ? h("ul", { class: "list" }, attachments.map((a) => h("li", null, h("button", { class: "link", onclick: act(() => openFile(a.mediaId)) }, a.name)))) : none("No files yet."),
      can("write") && h("label", { class: "row meta" }, "Attach a file, up to 2 MB", h("input", { type: "file", onchange: (e) => attach(e.target, path, saved) })),
      h("div", { class: "row end" }, h("button", { onclick: () => dlg.close() }, "Close"), can("delete") && remove()));
  };
  const remove = () => h("button", { class: "danger", onclick: (e) => {
    const b = e.currentTarget;
    if (!b.classList.contains("sure")) { b.classList.add("sure"); b.textContent = "Delete for good?"; return; }
    act(async () => { await api("DELETE", path); dlg.close(); toast("Deal deleted"); shell(); })(e);
  } }, "Delete deal");
  await draw();
  dlg.addEventListener("close", () => dlg.remove());
  dlg.addEventListener("click", (e) => { if (e.target === dlg && e.offsetX < 0) dlg.close(); });
  document.body.append(dlg);
  dlg.showModal();
}

async function openFile(id) {
  // The tab opens on the click itself; browsers block one opened after a wait.
  const tab = window.open("", "_blank");
  try { const { url } = await api("GET", "/files/" + id); if (tab) { tab.opener = null; tab.location = url; } else location.assign(url); } catch (e) { if (tab) tab.close(); throw e; }
}

async function attach(input, path, saved) {
  const file = input.files[0];
  if (!file) return;
  input.disabled = true;
  try {
    if (file.size > 2000000) throw new Error("That file is over 2 MB. Please pick a smaller one.");
    const bytes = new Uint8Array(await file.arrayBuffer());
    let bin = "";
    bytes.forEach((b) => { bin += String.fromCharCode(b); });
    await api("POST", path + "/attachments", { filename: file.name, contentType: file.type || "application/octet-stream", dataBase64: btoa(bin) });
    await saved("File attached");
  } catch (e) { input.value = ""; failed(e); } finally { input.disabled = false; }
}

const table = (head, rows) => h("table", null, h("thead", null, h("tr", null, head.map((t) => h("th", { scope: "col" }, t)))), h("tbody", null, rows.map((r) => h("tr", null, r.map((c) => h("td", null, c))))));

async function contacts(body) {
  const [{ contacts: cs }, { companies }] = await Promise.all([api("GET", "/contacts"), api("GET", "/companies")]);
  const co = new Map(companies.map((c) => [c.id, c.name]));
  fill(body, h("h1", null, "Contacts"),
    can("write") && h("form", { class: "row", onsubmit: act(async (f, v) => { await api("POST", "/contacts", { name: v.name, email: v.email, companyId: v.companyId || undefined }); toast("Contact added"); shell(); }) },
      h("input", { name: "name", placeholder: "Name", "aria-label": "Name", required: true }), h("input", { name: "email", type: "email", placeholder: "Email", "aria-label": "Email", required: true }),
      h("select", { name: "companyId", "aria-label": "Company" }, h("option", { value: "" }, "No company"), companies.map((c) => h("option", { value: c.id }, c.name))), h("button", { class: "primary" }, "Add contact")),
    cs.length ? table(["Name", "Email", "Company", "Status"], cs.map((c) => [c.name, c.email, co.get(c.companyId), h("span", { class: "chip cap" }, c.lifecycle)])) : h("p", { class: "state" }, "No contacts yet."));
}

async function reports(body) {
  const [{ pipeline: p, followups }, { members }] = await Promise.all([api("GET", "/reports"), api("GET", "/team/login")]);
  const name = new Map(members.map((m) => [m.email, m.name]));
  const max = Math.max(1, ...p.map((r) => r.value));
  fill(body, h("h1", null, "Reports"), h("h2", null, "Value by stage"), h("div", { class: "bars" }, p.map((r) => h("div", { class: "bar" }, h("span", { class: "cap" }, r.stage), h("div", { class: "track" }, h("div", { class: "fill", style: "width:" + Math.round((r.value / max) * 100) + "%" })), h("span", null, money(r.value) + " · " + r.deals + (r.deals === 1 ? " deal" : " deals"))))),
    h("h2", null, "Open follow-ups"), followups.length ? table(["Owner", "Open"], followups.map((f) => [name.get(f.owner) || f.owner, f.open + " open"])) : h("p", null, "Everyone is up to date."));
}

async function inbox(body) {
  const { items, unread } = await api("GET", "/inbox");
  fill(body, h("h1", null, "Inbox"), items.length ? [h("p", { class: "meta" }, unread + " unread"), h("ul", { class: "list" }, items.map((i) => h("li", null, h("span", { class: "grow" }, h("strong", null, i.title), h("p", null, i.body)), h("span", { class: "meta" }, i.createdAt ? dayName(i.createdAt) : ""))))] : h("p", { class: "state" }, "Nothing yet. Follow-ups land here on the day they are due."));
}

async function team(body) {
  const { team: t } = await api("GET", "/team");
  fill(body, h("h1", null, "Team"), table(["Name", "Email", "Role"], t.map((r) => [r.member.name, r.member.email, h("select", { class: "cap", "aria-label": "Role of " + r.member.name, onchange: async (e) => {
    const select = e.target, before = r.member.role;
    try { await api("PUT", "/team/" + r.id, { role: select.value }); r.member.role = select.value; toast(r.member.name + " is now " + select.value); if (r.member.email === me.email) { me.role = select.value; shell(); } } catch (err) { select.value = before; failed(err); }
  } }, Object.keys(ROLE).map((x) => h("option", { value: x, selected: x === r.member.role }, x)))])));
}

function start() {
  if (location.pathname === "/lead") { document.title = "Talk to us · Hearth"; return leadView(); }
  if (location.pathname === "/book") { document.title = "Book a call · Hearth"; return bookView(); }
  const box = h("main", { class: "narrow" });
  fill(root, box);
  load(box, async () => {
    try { me = (await api("GET", "/me")).member; } catch (e) { if (e.status !== 401) throw e; return login(); }
    shell();
  });
}
start();
</script></body></html>`;
export const LANDING = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Hearth: a CRM for small businesses</title><meta name="description" content="A CRM for small businesses: deals, notes, files and follow-ups on one board."><meta property="og:title" content="Hearth: a CRM for small businesses"><meta property="og:description" content="A CRM for small businesses: deals, notes, files and follow-ups on one board."><meta property="og:image" content="%ORIGIN%/pipeline.jpg"><link rel="icon" href="/icon.svg"><style>@font-face{font-family:"Young Serif";src:url(/fonts/young-serif.woff2) format("woff2");font-display:swap}
@font-face{font-family:"Instrument Sans";src:url(/fonts/instrument-sans.woff2) format("woff2");font-weight:400 700;font-display:swap}
:root{--ink:#2b2420;--muted:#6f625a;--bg:#faf6f1;--card:#fff;--line:#e0d4c5;--ember:#c4491c;--ember-d:#9c3714;--display:"Young Serif",Georgia,serif}
*{box-sizing:border-box}body{margin:0;font:16px/1.5 "Instrument Sans",system-ui,sans-serif;color:var(--ink);background:var(--bg)}
h1,h2{font-family:var(--display);font-weight:400;line-height:1.15;text-wrap:balance}
.brand{display:inline-flex;gap:.5rem;align-items:center;font:400 1.2rem var(--display);color:inherit;text-decoration:none;margin:0}.brand img{width:1.6rem;height:1.6rem}
:focus-visible{outline:2px solid var(--ember);outline-offset:2px}
a{color:inherit}.top{background:radial-gradient(60rem 34rem at 72% 88%,#a8431a 0,#5c2814 38%,transparent 72%),#211916;color:#fbf1e6;overflow:hidden}
header,.hero,.shot,.story,.team,footer{max-width:76rem;margin-inline:auto;padding-inline:clamp(1.25rem,4vw,3rem)}
header{display:flex;justify-content:space-between;align-items:center;gap:1rem;padding-block:1.1rem}nav{display:flex;gap:1.5rem;align-items:center}nav a{text-decoration:none;white-space:nowrap}nav a:hover{text-decoration:underline}
.btn{display:inline-block;background:#f08a4b;color:#211916;font-weight:600;text-decoration:none;padding:.8rem 1.4rem;border-radius:8px}.btn:hover{background:#ffa66b;text-decoration:none}.btn.small{padding:.5rem .9rem}.top :focus-visible{outline-color:#ffd08a}
.hero{padding-block:clamp(2.5rem,5vw,4rem) clamp(2rem,4vw,3rem)}.hero h1{font-size:clamp(2.7rem,8vw,6rem);line-height:1;margin:0 0 1.5rem;max-width:14ch}.hero p{font-size:1.2rem;max-width:36rem;margin:0 0 1.75rem;color:#ecd9c6}.hero .acts{display:flex;gap:1rem 1.25rem;align-items:center;flex-wrap:wrap;margin:0;font-size:1rem;max-width:none}
.shot{display:block}.shot img{display:block;width:100%;height:auto;border-radius:12px 12px 0 0;box-shadow:0 -1rem 5rem #f08a4b40}
.story,.team{padding-block:clamp(3rem,8vw,6rem)}.story h2,.team h2{font-size:clamp(1.8rem,4vw,2.8rem);margin:0 0 2.5rem;max-width:18ch}
ol{list-style:none;padding:0;margin:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(14rem,1fr));gap:2rem}li{border-top:3px solid var(--ember);padding-top:1rem}h3{margin:0 0 .4rem;font-size:1.1rem}li p{margin:0;color:var(--muted)}li a{color:var(--ember-d)}
.team{border-top:1px solid var(--line);display:grid;grid-template-columns:1fr 1fr;gap:1rem 4rem}.team p{margin:0 0 1.5rem;font-size:1.1rem}dl{margin:0;display:grid;grid-template-columns:auto 1fr}dt,dd{margin:0;padding:.65rem 0;border-top:1px solid var(--line)}dt{font-weight:600;padding-right:1.5rem}
footer{display:flex;flex-wrap:wrap;justify-content:space-between;gap:.5rem 2rem;padding-block:1.5rem 2.5rem;border-top:1px solid var(--line);color:var(--muted);font-size:.95rem}
@media(max-width:700px){nav{gap:1rem}nav .small{display:none}.team{grid-template-columns:1fr}.shot{padding-right:0}.shot img{width:46rem;max-width:none;border-radius:12px 0 0}.team h2,.story h2{margin-bottom:1.5rem}}
</style></head><body><main>
<div class="top">
<header><a class="brand" href="/"><img src="/icon.svg" alt="">Hearth</a><nav><a href="/lead">Contact</a><a href="/book">Book a call</a><a class="btn small" href="/app">Try the demo</a></nav></header>
<section class="hero"><h1>Keep every customer warm.</h1>
<p>Hearth is a CRM for small businesses. Your deals sit on one board, with the notes, files and follow-ups behind each one.</p>
<p class="acts"><a class="btn" href="/app">Try the demo</a><span>No sign-up. Pick a teammate and look around.</span></p></section>
<a class="shot" href="/app"><img src="/pipeline.jpg" width="1280" height="800" alt="The Hearth pipeline: five columns of deals, from new to lost, with the value of each stage."></a>
</div>
<section class="story"><h2>From first hello to signed deal</h2>
<ol>
<li><h3>Someone writes to you</h3><p>Your <a href="/lead">contact form</a> adds the person, their company and a new deal. Nobody retypes anything.</p></li>
<li><h3>They pick a time</h3><p>The <a href="/book">booking page</a> shows only free half hours, and puts the call on their deal.</p></li>
<li><h3>You keep your word</h3><p>Give a follow-up a date and an owner. It lands in that person's inbox when it is due.</p></li>
<li><h3>You see what it is worth</h3><p>Reports add up each stage and show who still owes a customer a reply.</p></li>
</ol></section>
<section class="team"><h2>Made for a team that shares its customers</h2><div>
<p>Hearth suits a shop, studio or small sales team that has outgrown a spreadsheet and does not want a system that needs its own manager.</p>
<dl><dt>Viewer</dt><dd>Reads everything, changes nothing.</dd><dt>Rep</dt><dd>Adds contacts and deals, and moves them along.</dd><dt>Manager</dt><dd>Can also delete deals.</dd><dt>Admin</dt><dd>Also decides who has which role.</dd></dl></div></section>
<footer><span>Hearth is a demo with sample data, so please do not enter real customers.</span><span>Built on <a href="https://pluggie.app">Pluggie</a> · <a href="https://github.com/pluggie-app/demo-crm">Source code</a></span></footer>
</main>
</body></html>`;
export const NOT_FOUND = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Page not found · Hearth</title><meta name="description" content="A CRM for small businesses: deals, notes, files and follow-ups on one board."><meta property="og:title" content="Page not found · Hearth"><meta property="og:description" content="A CRM for small businesses: deals, notes, files and follow-ups on one board."><meta property="og:image" content="%ORIGIN%/pipeline.jpg"><link rel="icon" href="/icon.svg"><style>@font-face{font-family:"Young Serif";src:url(/fonts/young-serif.woff2) format("woff2");font-display:swap}
@font-face{font-family:"Instrument Sans";src:url(/fonts/instrument-sans.woff2) format("woff2");font-weight:400 700;font-display:swap}
:root{--ink:#2b2420;--muted:#6f625a;--bg:#faf6f1;--card:#fff;--line:#e0d4c5;--ember:#c4491c;--ember-d:#9c3714;--display:"Young Serif",Georgia,serif}
*{box-sizing:border-box}body{margin:0;font:16px/1.5 "Instrument Sans",system-ui,sans-serif;color:var(--ink);background:var(--bg)}
h1,h2{font-family:var(--display);font-weight:400;line-height:1.15;text-wrap:balance}
.brand{display:inline-flex;gap:.5rem;align-items:center;font:400 1.2rem var(--display);color:inherit;text-decoration:none;margin:0}.brand img{width:1.6rem;height:1.6rem}
:focus-visible{outline:2px solid var(--ember);outline-offset:2px}
a{color:var(--ember-d)}h3{font-size:.95rem;margin:1.5rem 0 .4rem}
header{display:flex;gap:.5rem 1.5rem;align-items:center;padding:.7rem 1.25rem;background:var(--card);border-bottom:1px solid var(--line)}
nav{display:flex;gap:.25rem;flex:1}nav a{padding:.45rem .75rem;border-radius:6px;color:var(--ink);text-decoration:none}nav a:hover{background:#f1e9df}nav a[aria-current]{background:var(--ink);color:#fff}
.who{display:flex;gap:.6rem;align-items:center;white-space:nowrap}#view{padding:1.25rem;max-width:90rem;margin:0 auto}#view>h1{font-size:1.7rem;margin:.25rem 0 1rem}#view>h2{font-size:1.2rem;margin:2rem 0 .75rem}
button,input,select,textarea{font:inherit;color:inherit;border:1px solid #cdbfae;border-radius:6px;padding:.45rem .7rem;background:#fff;min-width:0}
button{cursor:pointer}button:hover{border-color:var(--ember)}
button.primary{background:var(--ember);color:#fff;border-color:var(--ember)}button.primary:hover{background:var(--ember-d)}
button.danger{color:#a00;border-color:#e0b4b4}button.danger.sure{background:#a00;color:#fff}button.link{border:0;background:none;padding:0;color:var(--ember-d);text-align:left;font-weight:600}button.link:hover{text-decoration:underline}
button:disabled{opacity:.5;cursor:not-allowed}
.board{display:grid;grid-template-columns:repeat(5,minmax(200px,1fr));gap:.75rem;overflow-x:auto;margin-top:1rem;padding-bottom:.5rem}
.col{background:#f1e9df;border-radius:8px;padding:.6rem;min-height:12rem}.col h2{font:600 .95rem "Instrument Sans",sans-serif;display:flex;justify-content:space-between;gap:.4rem;margin:.1rem 0 .6rem}.cap{text-transform:capitalize}
.card{background:var(--card);border:1px solid var(--line);border-radius:8px;padding:.7rem;margin-bottom:.5rem;display:grid;gap:.35rem}.card select{width:100%;text-transform:capitalize}.card .link{overflow-wrap:anywhere}
.meta{color:var(--muted);font-size:.9rem;margin:0}.chip{display:inline-block;padding:0 .55rem;border-radius:999px;background:#efe3d6;font-size:.82rem;font-weight:400;white-space:nowrap}.chip.late{background:#f7d5cc;color:#8a1f06}
.row{display:flex;gap:.5rem;flex-wrap:wrap;margin:.5rem 0}.row input{flex:1 1 8rem}.end{justify-content:space-between;margin-top:1.5rem;padding-top:1rem;border-top:1px solid var(--line)}
table{border-collapse:collapse;width:100%;background:var(--card);border:1px solid var(--line)}th,td{text-align:left;padding:.6rem .8rem;border-bottom:1px solid var(--line);overflow-wrap:anywhere}th{font-size:.85rem;color:var(--muted);font-weight:500}
.narrow{max-width:30rem;margin:2.5rem auto;padding:0 1.25rem}.narrow h1{font-size:2.1rem;margin:2rem 0 .5rem}.narrow label{display:grid;gap:.25rem;margin:.9rem 0;font-weight:500}.narrow textarea{width:100%}.narrow .primary{padding:.65rem 1.2rem;margin-top:.75rem}
.lede{color:var(--muted);margin:0 0 1.25rem}.ok{padding:1rem;background:#e8f3e6;border-radius:8px}.foot{margin-top:2.5rem;color:var(--muted)}
.people{list-style:none;padding:0;display:grid;gap:.5rem}.people button{width:100%;text-align:left;padding:.75rem .9rem;display:grid;grid-template-columns:1fr auto;gap:0 .75rem}.people .meta{grid-column:1/-1}
.slots{display:grid;grid-template-columns:repeat(auto-fill,minmax(4.75rem,1fr));gap:.4rem;margin:.75rem 0}.slots p{grid-column:1/-1;margin:0}.slot{padding:.55rem .3rem}.slot[aria-pressed=true]{background:var(--ember);color:#fff;border-color:var(--ember)}
.drawer{color:inherit;border:0;max-width:34rem;width:100%;height:100dvh;max-height:none;margin:0 0 0 auto;padding:1.5rem;background:var(--bg)}.drawer::backdrop{background:#2b242080}.drawer h2{margin:0 0 .3rem;font-size:1.5rem}
.list{list-style:none;padding:0;margin:0}.list li{display:flex;gap:.6rem;align-items:baseline;padding:.6rem 0;border-bottom:1px solid var(--line)}.list .grow{flex:1;min-width:0;overflow-wrap:anywhere}.list p{margin:0}
.bars{display:grid;gap:.9rem;max-width:44rem}.bar{display:grid;grid-template-columns:7rem 1fr 10rem;gap:.6rem;align-items:center}.fill{height:1.1rem;background:var(--ember);border-radius:3px;min-width:2px}
.state{padding:2rem 0;color:var(--muted)}
.toast{position:fixed;bottom:1rem;left:50%;transform:translateX(-50%);background:var(--ink);color:#fff;padding:.7rem 1.1rem;border-radius:8px;width:max-content;max-width:calc(100vw - 2rem);z-index:9}.toast.bad{background:#a00}
@media(max-width:700px){header{flex-wrap:wrap;padding:.7rem 1rem 0}.who{margin-left:auto}.who .name{display:none}nav{order:3;flex:1 0 100%;margin:0 -1rem;padding:0 .6rem .5rem;overflow-x:auto;scrollbar-width:none}nav a{padding:.5rem .4rem;font-size:.93rem}
#view{padding:1rem}input,select,textarea{font-size:16px}button,select,input{min-height:2.75rem}button.link{min-height:2rem}.row>*{flex:1 1 100%}.row.end>*,.row>button{flex:1 1 auto}
.board{grid-template-columns:repeat(5,78vw);scroll-snap-type:x mandatory;margin:1rem -1rem 0;padding:0 1rem .5rem;scroll-padding:1rem}.col{scroll-snap-align:start}
.bar{grid-template-columns:1fr auto;gap:.2rem .6rem}.bar .track{grid-row:2;grid-column:1/-1}
table,tbody,tr,td{display:block}thead{display:none}table{border:0;background:none}tr{background:var(--card);border:1px solid var(--line);border-radius:8px;padding:.6rem .8rem;margin-bottom:.5rem}td{border:0;padding:.1rem 0}td:first-child{font-weight:600}td:empty{display:none}}
</style></head><body><main class="narrow"><a class="brand" href="/"><img src="/icon.svg" alt="">Hearth</a><h1>There is no page here</h1><p class="lede">The address may be mistyped, or the page has moved.</p><p><a href="/">Go to the home page</a></p></main></body></html>`;
