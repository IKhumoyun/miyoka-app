// Mac or Windows: the page has both words, and shows one. The visitor's own system decides, until they switch;
// index.html?windows and ?mac choose too, for links. style.css hides what is for the other one (classes m and w).
{
const asked = location.search.match(/[?&](mac|windows)\b/)?.[1] || (location.hash === "#windows" ? "windows" : ""); let kept = null;
try { if (asked) localStorage.setItem("system", asked); kept = localStorage.getItem("system"); } catch {}
const windows = asked || kept ? (asked || kept) === "windows" : /Windows/.test(navigator.userAgent);
window.OS = { windows, name: windows ? "Windows" : "Mac", say: (mac, win) => windows ? win : mac }; document.documentElement.dataset.os = windows ? "windows" : "mac";
document.addEventListener("DOMContentLoaded", () => { const title = document.querySelector("title[data-windows]"); const own = title?.dataset[windows ? "windows" : "mac"]; if (own) document.title = own; });
}
// Light, dark or snow. Loaded in the head, so the page is painted in the right look from the start.
// The choice stays in this browser; without one, the page follows the computer's own light or dark.
{
const root = document.documentElement, still = matchMedia("(prefers-reduced-motion:reduce)"), night = matchMedia("(prefers-color-scheme:dark)");
const LOOKS = {
  light: ["Light", '<circle cx="12" cy="12" r="4.2"/><path d="M12 2.8v2.4M12 18.8v2.4M2.8 12h2.4M18.8 12h2.4M5.5 5.5l1.7 1.7M16.8 16.8l1.7 1.7M18.5 5.5l-1.7 1.7M7.2 16.8l-1.7 1.7"/>'],
  dark: ["Dark", '<path d="M20 14.3A8.3 8.3 0 0 1 9.7 4a8.3 8.3 0 1 0 10.3 10.3Z"/>'],
  snow: ["Snow", '<path d="M12 2.5v19M3.8 7.2l16.4 9.6M20.2 7.2 3.8 16.8M9.5 4.3 12 6.7l2.5-2.4M9.5 19.7l2.5-2.4 2.5 2.4M4 10.7l3.3-.9-.9-3.3M20 13.3l-3.3.9.9 3.3M4 13.3l3.3.9-.9 3.3M20 10.7l-3.3-.9.9-3.3"/>'],
};
let kept = null; try { kept = localStorage.getItem("look"); } catch {}
const MODE = window.MODE = { now: LOOKS[kept] ? kept : night.matches ? "dark" : "light" };
root.dataset.mode = MODE.now;
MODE.set = (look, keep = true) => {
  if (!LOOKS[look] || look === MODE.now) return;
  if (keep) { kept = look; try { localStorage.setItem("look", look); } catch {} }
  const change = () => { MODE.now = root.dataset.mode = look; show(); document.dispatchEvent(new CustomEvent("look", { detail: look })); };
  if (document.startViewTransition && !still.matches) document.startViewTransition(change); else change();
};
night.addEventListener("change", () => { if (!kept) MODE.set(night.matches ? "dark" : "light", false); });

let sky = null;
function show() {
  document.querySelectorAll("#looks [data-look]").forEach(b => b.setAttribute("aria-pressed", b.dataset.look === MODE.now));
  if (MODE.now === "snow" && !still.matches) sky ||= snow(); else { sky?.stop(); sky = null; }
}
document.addEventListener("DOMContentLoaded", () => {
  const box = Object.assign(document.createElement("div"), { id: "looks" }), narrow = matchMedia("(max-width:560px)"), desk = document.querySelector("#desk");
  // In a corner of the window; on a phone, where the download button needs the room, under Miyoka's words.
  const place = () => narrow.matches && desk ? desk.before(box) : document.body.append(box); place(); narrow.addEventListener("change", place);
  box.setAttribute("role", "group"); box.setAttribute("aria-label", "Look of this page");
  box.innerHTML = Object.entries(LOOKS).map(([key, [name, icon]]) => `<button data-look="${key}" title="${name}" aria-label="${name}"><svg viewBox="0 0 24 24" aria-hidden="true">${icon}</svg></button>`).join("");
  box.onclick = e => { const b = e.target.closest("[data-look]"); if (b) MODE.set(b.dataset.look); };
  show();
});

/* Snow over the whole page, under the notch and the buttons. The pointer blows it aside. */
function snow() {
  const canvas = document.createElement("canvas"), c = canvas.getContext("2d"); canvas.id = "snow"; canvas.setAttribute("aria-hidden", "true"); document.body.append(canvas);
  let w, h, flakes = [], last = 0, frame = 0, wind = 0, x = -999, y = -999;
  const flake = top => { const near = Math.random(); return { x: Math.random() * w, y: top ? -8 : Math.random() * h, r: 1 + near * 2.6, v: 22 + near * 48, sway: Math.random() * 6.3, push: 0 }; };
  const size = () => { const k = Math.min(2, devicePixelRatio || 1); w = innerWidth; h = innerHeight; canvas.width = w * k; canvas.height = h * k; c.setTransform(k, 0, 0, k, 0, 0); const n = Math.round(Math.min(150, w * h / 9500)); flakes = Array.from({ length: n }, (_, i) => flakes[i] || flake(false)); };
  const move = e => { if (e.pointerType === "mouse") { wind = Math.max(-60, Math.min(60, wind + (e.clientX - x) * (x < 0 ? 0 : .25))); x = e.clientX; y = e.clientY; } };
  const draw = now => {
    const dt = Math.min(.05, (now - last) / 1000); last = now; wind *= 1 - dt; c.clearRect(0, 0, w, h);
    for (const f of flakes) {
      const dx = f.x - x, dy = f.y - y, far = Math.hypot(dx, dy); if (far < 80) f.push += Math.sign(dx || 1) * (80 - far) * dt * 6;
      f.push *= 1 - 2 * dt; f.sway += dt; f.y += f.v * dt; f.x += (Math.sin(f.sway) * 12 + wind * f.r / 3 + f.push) * dt;
      if (f.y > h + 6) Object.assign(f, flake(true)); if (f.x < -8) f.x = w + 6; else if (f.x > w + 8) f.x = -6;
      c.beginPath(); c.arc(f.x, f.y, f.r, 0, 7); c.fillStyle = "#fff"; c.fill(); c.lineWidth = .6; c.strokeStyle = "#7fb0d055"; c.stroke();
    }
    frame = requestAnimationFrame(draw);
  };
  size(); addEventListener("resize", size); addEventListener("pointermove", move, { passive: true }); frame = requestAnimationFrame(t => { last = t; draw(t); });
  return { stop() { cancelAnimationFrame(frame); removeEventListener("resize", size); removeEventListener("pointermove", move); canvas.remove(); } };
}
}
