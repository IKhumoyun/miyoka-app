// The demo notch: its settings, its icon row, its size. Pages register themselves with D.page().
{
const $ = (s, root = document) => root.querySelector(s), notch = $("#notch"), page = $("#page");
D.$ = $; D.esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
D.clamp = (v, a, b) => Math.min(b, Math.max(a, v)); D.pick = list => list[Math.floor(Math.random() * list.length)];
D.on = (root, sel, fn, type = "click") => root.querySelectorAll(sel).forEach(el => el.addEventListener(type, e => fn(el, e)));
D.clock = s => { s = Math.max(0, Math.ceil(s)); const h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60; return (h ? h + ":" + String(m).padStart(2, "0") : m) + ":" + String(s % 60).padStart(2, "0"); };
D.time = (d, zone) => d.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: zone });

/* Every tab: its name, as in TabInfo.swift. */
D.TABS = { dashboard: "Dashboard", shelf: "Shelf", media: "Media", clipboard: "Clipboard", timer: "Timer", tools: "Tools", world: "World", currency: "Currency", color: "Color", calculator: "Calculator", countdown: "Countdown", teleprompter: "Teleprompter", zen: "Zen", darts: "Darts", actions: "Quick Actions", todo: "To-do", notes: "Notes", mirror: "Mirror", stats: "Stats", devices: "Devices", sound: "Sound", screen: "Screen Time", claude: "Claude", pet: "Pet", typing: "Typing" };
const all = Object.keys(D.TABS), aside = ["pet", "typing"];
D.S = {
  show: Object.fromEntries(all.map(t => [t, true])), order: all.filter(t => !aside.includes(t)),
  tools: ["timer", "world", "currency", "color", "calculator", "countdown", "teleprompter", "zen", "darts", "mirror", "devices", "sound", "screen"], layout: "tabs", place: "top",
  hover: true, delay: .12, edge: true, drags: true, glass: false, clear: .5, pinned: false, dark: false,
  name: "Alex", greet: true, quote: true, weather: true, city: "London", dayStart: "09:00", dayEnd: "18:00", apps: ["Safari", "Mail", "Calendar", "Notes", "Messages", "Photos", "Music", "Settings"],
  whenPaused: true, focus: 25, rest: 5, long: 15, bell: true, sun: true, minutes: 1, pet: "cat", petName: "Miyoka", petAt: "everywhere", beside: true, wears: "", season: true, format: "HEX", copies: true, record: true,
  figures: { cpu: true, gpu: true, memory: true, swap: true, disk: true, network: true, battery: true, devices: true }, every: 2, disconnected: true, claude: true, misc: {},
};
const S = D.S, pages = D.pages = {};
D.page = (key, def) => { pages[key] = def; };
D.tools = () => S.show.tools ? S.order.filter(t => t !== "tools" && S.show[t] && S.tools.includes(t)) : [];
D.row = () => S.order.filter(t => S.show[t] && !(S.show.tools && t !== "tools" && S.tools.includes(t)));
const inTools = t => D.tools().includes(t);
let current = "dashboard", lastTool = "", began = performance.now(), last = began;
Object.defineProperty(D, "current", { get: () => current });

/* The app's sizes in points: 676 wide, or what the icons need at 30 each beside the camera; the page's own height, 34 more with the row of tools. */
D.STANDARD = 210; D.TALL = 314;
function size() {
  const def = pages[current], own = typeof def.h === "function" ? def.h() : def.h || D.STANDARD, small = innerWidth < 720;
  const wide = Math.max(676, S.place === "top" && !def.bare ? 2 * (24 + 30 * D.row().length) + 180 : 0);
  return [Math.min(wide, innerWidth - 32), own + (inTools(current) && !def.bare ? 34 : 0) + (small ? def.phone ?? 60 : 0)];
}
D.fit = () => {
  const [w, h] = size(), open = notch.classList.contains("open");
  notch.style.setProperty("--w", w + "px"); notch.style.setProperty("--h", h + "px");
  if (open) document.documentElement.style.setProperty("--nh", h + (S.place === "bottom" && !pages[current].bare ? 48 : 0) + "px");
  notch.dataset.place = pages[current].bare ? "top" : S.place;
  notch.classList.toggle("glass", S.glass); notch.style.setProperty("--alpha", .9 - S.clear * .7);
  document.body.classList.toggle("night", S.dark);
  D.place?.();
};
const tip = (t, i) => `<em>${D.TABS[t]}${i < 9 ? ` <small>⌘${i + 1}</small>` : ""}</em>`;
D.header = () => {
  const row = D.row(), on = inTools(current) ? "tools" : current;
  $("#tabs").innerHTML = row.map((t, i) => `<button role="tab" data-tab="${t}" aria-label="${D.TABS[t]}" aria-selected="${t === on}">${D.icon(t === "shelf" && on === t ? "shelfFill" : t, S.place === "bottom" ? 19 : 18)}${t === "shelf" && D.st.shelf.length && t !== on ? '<b class="dot"></b>' : ""}${tip(t, i)}</button>`).join("");
  $("#title").textContent = S.place === "top" ? "" : D.TABS[on];
  const side = (key, icon, label, sel) => `<button data-side="${key}" aria-label="${label}" aria-pressed="${!!sel}">${D.icon(icon, 17)}<em>${label}</em></button>`;
  $("#side").innerHTML = side("lock", "lock", "Lock the keyboard to clean it") + (S.show.typing ? side("typing", "typing", "Typing", current === "typing") : "") + (S.show.pet ? side("pet", current === "pet" ? "paw" : "pet", S.petName || "Pet", current === "pet") : "") + side("pin", S.pinned ? "pinFill" : "pin", S.pinned ? "Unpin" : "Keep open", S.pinned) + side("gear", "gear", "Settings", D.settingsOpen);
  D.on($("#tabs"), "button", b => visit(b.dataset.tab));
  D.on($("#side"), "button", b => {
    const k = b.dataset.side;
    if (k === "pin") { S.pinned = !S.pinned; D.header(); }
    else if (k === "gear") D.settings();
    else visit(k === current ? "dashboard" : k);
  });
  // The row of tools, for a page that is one.
  const tools = D.tools(), bar = $("#bar"); bar.hidden = !inTools(current);
  if (!bar.hidden) {
    bar.innerHTML = (S.layout === "tabs" ? `<div class="tl">${tools.map(t => `<button data-tab="${t}" aria-label="${D.TABS[t]}" aria-selected="${t === current}">${D.icon(t, 16)}${t === current ? `<span>${D.TABS[t]}</span>` : `<em>${D.TABS[t]}</em>`}</button>`).join("")}</div>` : `<div class="tl"><button data-tab="tools" class="bk">${D.icon("left", 12)}<span>Tools</span></button><strong>${D.TABS[current]}</strong></div>`) + (S.layout === "tabs" ? `<button class="add" aria-label="Choose tools">${D.icon("plus", 13)}</button>` : "") + D.seg("layout", [["tabs", D.icon("window", 13), "Tabs"], ["tiles", D.icon("dashboard", 12), "Tiles"]], S.layout);
    D.on(bar, "[data-tab]", b => visit(b.dataset.tab)); D.on(bar, ".add", () => D.settings("tabs"));
    D.on(bar, "[data-seg]", b => { S.layout = b.dataset.v; visit(S.layout === "tiles" ? "tools" : current); });
  }
  D.fit();
};
D.seg = (name, options, chosen) => `<div class="seg" role="group">${options.map(([v, label, title]) => `<button data-seg="${name}" data-v="${v}" aria-pressed="${String(v) === String(chosen)}" ${title ? `aria-label="${title}"` : ""}>${label}</button>`).join("")}</div>`;
D.btn = (id, label, icon, kind = "") => `<button class="b ${kind}" data-b="${id}">${icon ? D.icon(icon, 12) : ""}${label}</button>`;
D.foot = (left, right = "") => `<div class="foot"><span class="cap">${left}</span><div class="r">${right}</div></div>`;
D.level = (v, c = "") => `<i class="lv"><b style="width:${v}%;${c ? `background:${c}` : ""}"></b></i>`;
D.slide = (id, v, label, min = 0, max = 100, step = 1) => `<input class="sl" type="range" data-r="${id}" min="${min}" max="${max}" step="${step}" value="${v}" aria-label="${label}" style="--v:${(v - min) / (max - min) * 100}%">`;
document.addEventListener("input", e => { if (e.target.matches?.(".sl")) { const t = e.target; t.style.setProperty("--v", (t.value - t.min) / (t.max - t.min) * 100 + "%"); } });

D.draw = () => {
  const def = pages[current]; page.className = "p-" + current; notch.classList.toggle("bare", !!def.bare);
  def.draw(page); if (notch.classList.contains("open")) def.tick?.(0, 0); D.paintCats();
};
D.show = key => {
  if (key === "tools" && S.layout === "tabs" && D.tools().length) key = D.tools().includes(lastTool) ? lastTool : D.tools()[0];
  if (!pages[key]) return;
  if (key !== current) pages[current]?.leave?.();
  current = key; if (inTools(key)) lastTool = key;
  began = last = performance.now(); pages[key].enter?.();
  D.header(); D.draw();
};
// The visitor went there, not the guide: she follows (guide.js).
const visit = D.visit = key => { D.show(key); document.dispatchEvent(new CustomEvent("notch-page", { detail: current })); };
D.refresh = () => { D.header(); D.draw(); };
/* After a change in Settings. */
D.change = () => { if (current !== "lock" && current !== "tools" && !S.show[current]) D.show(D.row()[0] || "pet"); else D.refresh(); };

D.isOpen = () => notch.classList.contains("open");
const atTop = () => scrollY < innerHeight * .35;
D.open = on => { if (on === D.isOpen()) return; if (!on && (S.pinned || pages[current].holds?.())) return; notch.classList.toggle("open", on); if (on) { last = performance.now(); D.fit(); D.draw(); } D.ears(); };
D.ears = () => {
  const { timer, watch, music } = D.st, t = timer.on ? D.clock(timer.left) : watch.on ? D.clock(Math.floor(D.elapsed())) : "";
  $("#ears").innerHTML = `<span class="lf">${music.on || S.whenPaused ? '<span class="art"></span>' : ""}${S.beside && !t ? D.friend("stand", 1.4, "data-still") : ""}</span><span>${t ? `<b>${t}</b>` : music.on ? '<span class="bars"><i></i><i></i><i></i><i></i></span>' : ""}</span>`;
};
// Beside the camera the pet moves for a moment, then stands still.
D.stir = (pose, seconds = 2.5) => { clearTimeout(D.resting); const pet = () => $("#ears .cat"); if (pet()) { delete pet().dataset.still; pet().dataset.pose = pose; } D.resting = setTimeout(() => { if (pet()) { pet().dataset.still = ""; pet().dataset.pose = "stand"; } }, seconds * 1000); };
let timer; const mouse = matchMedia("(hover:hover)").matches;
if (mouse) {
  notch.onpointerenter = () => { clearTimeout(timer); if (S.hover) timer = setTimeout(() => D.open(true), S.delay * 1000); };
  notch.onpointerleave = () => { clearTimeout(timer); timer = setTimeout(() => { if (!atTop()) D.open(false); }, 350); };
}
$("#ears").onclick = () => D.open(true);
let hot = false;
document.addEventListener("pointerdown", e => { hot = notch.contains(e.target); if (!hot && !atTop()) D.open(false); }, true);
D.wake = () => { hot = true; };
document.addEventListener("keydown", e => {
  if (e.target.closest?.("dialog,#settings") || !D.isOpen()) return;
  if (current === "lock" && hot) { e.preventDefault(); return; }
  if (hot && !e.target.matches("input,textarea,select") && !e.metaKey && !e.ctrlKey && pages[current].key?.(e)) { e.preventDefault(); return; }
  if (e.key === "Escape" && !e.target.matches("input,textarea")) D.open(false);
});
let was = true;
addEventListener("scroll", () => { const top = atTop(); if (top !== was) { was = top; D.open(top); } }, { passive: true });
let width = innerWidth; addEventListener("resize", () => { if (innerWidth !== width) { width = innerWidth; D.refresh(); } });

/* Two fingers across the notch go to the next page, as on the trackpad. */
let swiped = 0, sum = 0;
notch.addEventListener("wheel", e => {
  if (Math.abs(e.deltaX) < Math.abs(e.deltaY) * 1.5 || e.target.closest(".hs")) return;
  e.preventDefault(); const now = performance.now(); if (now - swiped < 500) return;
  sum = now - (D.lastWheel || 0) > 200 ? e.deltaX : sum + e.deltaX; D.lastWheel = now;
  if (Math.abs(sum) < 60) return;
  const row = D.row(), i = row.indexOf(inTools(current) ? "tools" : current); swiped = now; const to = row[i + Math.sign(sum)]; sum = 0; if (to) visit(to);
}, { passive: false });

D.toast = text => { const el = $("#toast"); el.textContent = text; el.classList.add("on"); clearTimeout(D.toasting); D.toasting = setTimeout(() => el.classList.remove("on"), 2600); };
D.frame = time => {
  const passed = Math.min(.1, (time - last) / 1000); last = time;
  if (D.isOpen()) pages[current].tick?.(Math.max(0, time - began) / 1000, passed);
  D.paintCats(); requestAnimationFrame(D.frame);
};
}
