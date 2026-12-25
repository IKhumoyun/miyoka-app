// The charger: plug it in and lightning strikes the pet, pull it out and a bulb glitches and goes dark. The scenes are the app's (PetScene.swift).
{
const { $, S } = D, notch = $("#notch"), still = matchMedia("(prefers-reduced-motion:reduce)");
const SKY = 9, ROWS = 24, LENGTH = 3.4, STRIKES = .75, STRUCK = 1.35, RECOVERS = 2.45, OUT = 2.05, COLUMNS = { zap: 18, bulb: 29 }, PACE = { run: .16, alert: .28, stand: .6 };
const light = t => ([[.9, 1], [1.02, .15], [1.2, .85], [1.34, .2], [1.56, 1], [1.7, .3], [1.84, .7], [1.96, 0], [OUT, .45]].find(([end]) => t < end) || [0, 0])[1];
const BOLTS = [[10, 9, 8, 7, 6, 7, 8, 9, 8, 7, 6, 5, 6, 7, 7, 7, 7], [5, 6, 7, 8, 9, 8, 7, 6, 7, 8, 9, 10, 9, 8, 7, 7, 7]];
const GLASS = ["..LLL..", ".LLWLL.", "LLWLWLL", "LLWLWLL", "LLLLLLL", ".LLLLL.", "..LLL.."];

function paint(canvas, scene, t) {
  const c = canvas.getContext("2d"), wide = COLUMNS[scene]; canvas.width = wide; canvas.height = ROWS;
  const add = (x, y, colour, opacity = 1) => { c.globalAlpha = opacity; c.fillStyle = colour; c.fillRect(x, y, 1, 1); };
  const arriving = t < .5, away = arriving ? Math.ceil((1 - t / .5) * 23) : 0, jump = scene === "zap" ? [RECOVERS, 3] : [OUT, 2.65];
  const pose = arriving ? "run" : t >= jump[0] && t < jump[1] ? "alert" : "stand", second = Math.floor(t / PACE[pose]) % 2 === 1;
  const dots = D.grid(S.pet, pose, second), body = new Map(dots.filter(d => d[2].length > 1).map(d => [d[0] + "," + d[1], d[2]])), at = (x, y) => body.has(x + "," + y);
  const struck = scene === "zap" && t >= STRIKES && t < STRUCK, singed = scene === "zap" && t >= STRUCK && t < RECOVERS, xray = struck && Math.floor((t - STRIKES) / .15) % 2 === 1;
  const SOOT = { "#1b1b1b": "#fff", "#f07c8c": "#8a5a5a", "#fff1dc": "#8c7b72", "#c8743a": "#3a2e2b", "#8a5636": "#3a2e2b", "#3f8f33": "#3a2e2b" };
  for (let y = 0; y < 15; y++) for (let x = 0; x < 16; x++) {
    const colour = body.get(x + "," + y), eye = colour === "#1b1b1b";
    if (!colour) { if ((struck || singed) && (x + y) % 2 === 0 && (at(x, y + 1) || at(x + 1, y) || at(x - 1, y))) add(x, y + SKY, xray ? "#7fb4ff" : singed ? "#4a3b36" : "#ffe27a"); }
    else if (xray) add(x, y + SKY, !eye && at(x - 1, y) && at(x + 1, y) && at(x, y - 1) && at(x, y + 1) && (y < 8 || y === 9 || x % 2 === 0) ? "#fff" : "#1f3a7a");
    else if (struck) add(x, y + SKY, eye ? "#1b1b1b" : "#fff3b0");
    else if (singed) add(x, y + SKY, SOOT[colour] || "#5e4c45");
    else add(x - away, y + SKY, colour);
  }
  if (!struck && !singed) { for (const [x, y, colour] of D.dress(S.pet, pose, second, D.outfit())) add(x - away, y + SKY, colour); for (const [x, y, mark] of dots) if (mark === "!") add(x, y + SKY, "#f2f2f0"); }
  if (struck) {
    const other = Math.floor((t - STRIKES) / .1) % 2;
    BOLTS[other].forEach((x, y) => { add(x - 1, y, "#ffc83d"); add(x, y, "#fff"); add(x + 1, y, "#ffe27a"); });
    for (const [x, y] of other ? [[1, 12], [15, 10], [0, 19]] : [[2, 10], [13, 7], [17, 18]]) add(x, y, "#ffe27a");
  } else if (singed) for (const [x, delay] of [[5, 0], [8, .3], [3, .5]]) { const since = t - STRUCK - delay, up = Math.floor(since * 11); if (since > 0) add(x + Math.floor(up / 2) % 2, SKY + 7 - up, "#9a9a98", Math.max(0, 1 - up / 12)); }
  else if (scene === "zap" && t >= RECOVERS && t < LENGTH - .1) for (const [x, y] of Math.floor(t / .2) % 2 ? [[0, 13], [15, 9], [8, 12]] : [[2, 11], [17, 13], [6, 10]]) add(x, y, "#30d158");
  if (scene === "bulb") {
    const glow = light(t), torn = t >= .9 && t < OUT, left = 19, top = 5;
    for (let y = 0; y < 3; y++) add(left + 3, y, "#565655");
    for (let y = 3; y < 5; y++) for (let x = 2; x < 5; x++) add(left + x, y, y === 3 ? "#9a9a98" : "#6e6e6c");
    if (glow > .25) for (let y = -3; y <= 10; y++) for (let x = -3; x <= 9; x++) { const far = Math.hypot(x - 3, y - 3); if (far > 3.3 && far < 6.3) add(left + x, top + y, "#ffc83d", glow * (6.3 - far) / 10); }
    GLASS.forEach((row, y) => {
      const slip = torn ? [0, 1, 0, -1, 0, 1, -1, 0][(y + Math.floor(t / .09)) % 8] : 0, cells = [...row].flatMap((k, x) => k === "." ? [] : [[k, x]]);
      if (slip) for (const [, x] of cells) add(left + x - slip, top + y, slip > 0 ? "#35d0e8" : "#f0457a", .7);
      for (const [k, x] of cells) { add(left + x + slip, top + y, "#3a3a3c"); if (glow) add(left + x + slip, top + y, k === "W" ? "#fff" : "#ffd54f", glow); else if (k === "W") add(left + x + slip, top + y, "#6e6e6c"); }
    });
    if (t >= OUT) { const up = Math.floor((t - OUT) * 7); add(left + 3 + up % 2, top + 7 - up, "#9a9a98", Math.max(0, .9 - up / 8)); }
  }
}

const BOLT = '<svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true"><path d="M13.6 1.8 4.6 13.4h6L9.4 22.2l10-12.4h-6.500z"/></svg>';
const CELL = '<svg viewBox="0 0 26 14" width="23" height="13" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><rect x="1" y="1" width="21" height="12" rx="3.500"/><rect x="3.200" y="3.200" width="12" height="7.600" rx="1.600" fill="currentColor" stroke="none"/><path d="M24.500 5v4" stroke-linecap="round"/></svg>';
const banner = Object.assign(document.createElement("div"), { id: "power" }); banner.setAttribute("role", "status"); notch.append(banner);
let plugged = false, run = 0, reopen = false;
const end = () => { cancelAnimationFrame(run); run = 0; notch.classList.remove("power"); };
D.charger = (on, at) => {
  const wasOpen = D.isOpen(), scene = on ? "zap" : "bulb"; if (!run) reopen = false; reopen ||= wasOpen;
  end(); if (wasOpen) D.open(false); if (D.isOpen()) return D.toast(on ? "Charging, 64 percent" : "On battery, 64 percent"); // pinned open: the banner has to wait
  banner.className = on ? "on" : "";
  banner.innerHTML = `<header>${on ? BOLT : CELL}<b>64<small>%</small></b></header><div>${D.company() ? `<canvas style="width:${COLUMNS[scene] * 2}px;height:${ROWS * 2}px" aria-hidden="true"></canvas>` : ""}<p><b>${on ? "Charging" : "On battery"}</b> ${on ? "Full in 1 h 20 min" : "3 h 10 min left"}</p></div>`;
  notch.classList.add("power");
  const canvas = $("canvas", banner), began = performance.now();
  const step = now => {
    const t = Math.max(0, now - began) / 1000; if (D.isOpen()) return end();
    if (canvas) paint(canvas, scene, at ?? (still.matches ? (on ? .95 : 3.3) : Math.min(t, LENGTH)));
    if (t < 4.2 || at !== undefined) run = requestAnimationFrame(step);
    else { end(); if (reopen && scrollY < innerHeight * .35) D.open(true); }
  };
  run = requestAnimationFrame(step);
};
D.hasBanner = () => !!run;

// A plug beside the looks of the page.
addEventListener("DOMContentLoaded", () => {
  const button = document.createElement("button"); button.id = "plug";
  const tell = () => { button.title = plugged ? "Unplug the charger" : "Plug in the charger"; button.setAttribute("aria-label", button.title); button.classList.toggle("on", plugged); };
  button.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 3v5M15 3v5M6.500 8h11v3.500a5.500 5.500 0 0 1-11 0zM12 17v4"/></svg>';
  button.onclick = e => { e.stopPropagation(); plugged = !plugged; tell(); D.charger(plugged); }; tell();
  $("#looks").append(button);
});
}
