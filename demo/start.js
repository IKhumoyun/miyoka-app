// The files on the desktop, the clocks that run whatever page is open, and the first page.
{
const { $, S, st, on, clamp } = D, notch = $("#notch");
D.desk = () => {
  const el = $("#desk"), show = [...st.files, ...(st.hiddenShown ? [{ n: ".hidden", c: "#8a8a8e", k: "···", off: 1 }] : [])];
  el.innerHTML = st.deskHidden ? "" : show.filter(f => !st.shelf.includes(f)).map(f => `<button class="file" data-f="${st.files.indexOf(f)}" style="${f.off ? "opacity:.5" : ""}" aria-label="Put on the shelf: ${f.n}">${D.fileIcon(f)}${f.n}</button>`).join("");
  on(el, ".file", () => {}, "click");
  el.querySelectorAll(".file").forEach(b => {
    const f = st.files[b.dataset.f]; if (!f) return; let ghost, start;
    const keep = () => { if (!S.show.shelf) return D.toast("The Shelf is hidden in Settings"); D.keep(f); D.open(true); D.visit("shelf"); D.desk(); };
    const over = e => { const r = notch.getBoundingClientRect(); return e.clientX > r.left && e.clientX < r.right && e.clientY < r.bottom; };
    b.onpointerdown = e => { if (!e.button) { start = e; b.setPointerCapture(e.pointerId); } };
    b.onpointermove = e => { if (!start) return; if (!ghost && Math.hypot(e.clientX - start.clientX, e.clientY - start.clientY) > 5) { ghost = b.cloneNode(true); ghost.classList.add("drag"); document.body.append(ghost); b.style.opacity = .3; if (S.show.shelf) { D.open(true); if (D.current !== "shelf") D.visit("shelf"); } } if (ghost) { ghost.style.left = e.clientX - 48 + "px"; ghost.style.top = e.clientY - 40 + "px"; notch.classList.toggle("over", over(e)); } };
    const end = e => { const up = e.type === "pointerup", drop = up && start && (!ghost || over(e)); ghost?.remove(); ghost = start = null; b.style.opacity = ""; notch.classList.remove("over"); if (drop) keep(); };
    b.onpointerup = end; b.onpointercancel = end; b.onkeydown = e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); keep(); } };
  });
};
// Real files from the visitor's own desktop too: only their names are read, nothing is sent anywhere.
document.addEventListener("dragover", e => { if (e.dataTransfer?.types.includes("Files")) { e.preventDefault(); D.open(true); if (D.current !== "shelf" && S.show.shelf) D.visit("shelf"); notch.classList.add("over"); } });
document.addEventListener("drop", e => { if (!e.dataTransfer?.files.length) return; e.preventDefault(); notch.classList.remove("over"); if (!S.show.shelf) return; [...e.dataTransfer.files].slice(0, 12).forEach(f => D.keep({ n: f.name, c: "#5c9eff", k: (f.name.split(".").pop() || "").slice(0, 4).toUpperCase() })); D.refresh(); });

let second = Date.now(), shown = "", heard = "";
setInterval(() => {
  const now = Date.now(), dt = (now - second) / 1000, t = st.timer, m = st.music; second = now;
  if (t.on) { t.left = Math.max(0, t.left - dt); if (!t.left) D.timerEnds(); }
  if (m.on) { m.at += dt; if (m.at >= D.song()[3]) { D.skip(1); if (D.current === "media" || D.current === "dashboard") D.draw(); } }
  notch.classList.toggle("playing", m.on);
  const song = m.on ? "song " + m.i : ""; if (song !== heard) { heard = song; D.ears(); if (song) D.stir("nod", 5); }
  const ear = t.on ? D.clock(t.left) : st.watch.on ? D.clock(Math.floor(D.elapsed())) : ""; if (ear !== shown) { shown = ear; D.ears(); }
}, 200);
const tell = () => { $("#clock").textContent = new Date().toLocaleString("en-GB", { weekday: "short", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }); };
tell(); setInterval(tell, 10000);
// The look of the page is the Mac's light or dark mode too, and the marks beside a cat need its ink.
const look = () => { S.dark = MODE.now === "dark"; document.querySelectorAll("canvas[data-pet]").forEach(c => { c.dataset.ink = { light: "#0f3f3c", dark: "#eafaf6", snow: "#17425f" }[MODE.now]; delete c.dataset.key; }); };
document.addEventListener("look", () => { look(); D.refresh(); }); look();
D.accent(); D.desk(); D.show("dashboard"); D.ears(); requestAnimationFrame(D.frame);
}
