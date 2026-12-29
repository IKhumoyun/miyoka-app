{
const $ = (selector, root = document) => root.querySelector(selector), all = selector => [...document.querySelectorAll(selector)];
const F = window.FEATURES;

/* Numbers and the list: always what features.js says. */
const total = F.reduce((sum, group) => sum + group.items.length, 0), pages = F.filter(group => group.page && group.page !== "tools").length;
all("[data-count]").forEach(el => el.textContent = el.dataset.count === "pages" ? pages : total);
function list(query = "") {
  const q = query.trim().toLowerCase(), box = $("#list");
  box.textContent = "";
  let found = 0;
  for (const group of F) {
    const whole = q && group.name.toLowerCase().includes(q), items = group.items.filter(item => !q || whole || item.toLowerCase().includes(q));
    if (!items.length) continue;
    found += items.length;
    const section = document.createElement("section"), title = document.createElement("h3"), number = document.createElement("span"), about = document.createElement("p"), ul = document.createElement("ul");
    title.textContent = group.name; number.textContent = items.length; title.append(number); about.textContent = group.about;
    for (const item of items) {
      const li = document.createElement("li"), at = q ? item.toLowerCase().indexOf(q) : -1;
      if (at < 0) li.textContent = item;
      else { const mark = document.createElement("mark"); mark.textContent = item.slice(at, at + q.length); li.append(item.slice(0, at), mark, item.slice(at + q.length)); }
      ul.append(li);
    }
    section.append(title, about, ul); box.append(section);
  }
  $("#found").textContent = q ? (found ? `${found} of ${total}` : "Nothing by that name yet.") : "";
}
list(); $("#find").addEventListener("input", event => list(event.target.value));

/* Download: a coffee first, then the link. */
const release = window.RELEASE || {}, forPC = window.RELEASE_WINDOWS, coffee = (window.CONFIG || {}).coffee, dialog = $("#coffee");
$("#version").textContent = (OS.windows && window.RELEASE_WINDOWS || release).version ? `version ${(OS.windows && window.RELEASE_WINDOWS || release).version}` : "";
// The page's own system first (mode.js); the other one is a click away.
let pc = !!forPC && OS.windows;
const offer = () => {
  const r = pc ? forPC : release, name = pc ? "Windows" : "Mac";
  $("#file").href = r.file || "Miyoka.dmg"; $("#file").textContent = `Download for ${name}${r.size ? ` (${r.size})` : ""}`; $("#download span").textContent = `Download for ${name}`;
  $("#for-mac").hidden = pc; $("#for-windows").hidden = !pc; $("#other").hidden = !forPC; $("#other").textContent = pc ? "Not on Windows? Get it for Mac" : "Not on a Mac? Get it for Windows";
};
offer(); $("#other").onclick = () => { pc = !pc; offer(); };
const step = link => { $("#ask-step").hidden = link; $("#link-step").hidden = !link; };
if (coffee) { $("#buy").href = coffee; all("[data-coffee]").forEach(a => a.href = coffee); }
// Once more, gently, when the download starts; not to those who just went to buy one.
let bought = false;
$("#file").addEventListener("click", () => { $("#thanks").textContent = "Miyoka is on her way"; $("#remind").hidden = bought || !coffee; });
$("#download").onclick = () => { $("#remind").hidden = true; $("#thanks").textContent = "Here is your download"; step(!coffee); dialog.showModal(); };
$("#buy").onclick = () => { bought = true; $("#thanks").textContent = "Thank you! Here is your download"; step(true); };
$("#later").onclick = () => { $("#thanks").textContent = "Here is your download"; step(true); };
dialog.onclick = event => { if (event.target === dialog) dialog.close(); };

/* The film: one big button first, the browser's own controls once it plays. Nothing loads before the click. */
const film = $("#film"), play = $("#play");
if (OS.windows) { film.src = "miyoka-windows.mp4"; film.poster = "img/film-windows.webp"; }
film.controls = false; play.hidden = false;
play.onclick = () => { play.hidden = true; film.controls = true; film.focus({ preventScroll: true }); film.scrollIntoView({ block: "center" }); film.play().catch(() => {}); };
// Nothing floats over the picture while it plays.
for (const [event, on] of [["play", true], ["pause", false], ["ended", false]]) film.addEventListener(event, () => document.body.classList.toggle("watching", on));
film.onended = () => { film.controls = false; play.hidden = false; film.load(); };

/* On a phone the download button would lie on Miyoka's words; it waits until they are out of sight. */
new IntersectionObserver(([bubble]) => document.body.classList.toggle("greeting", bubble.isIntersecting)).observe($(".bubble"));
}
