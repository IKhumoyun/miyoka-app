// The charger: plug it in and lightning strikes the pet, pull it out and a bulb glitches and goes dark. The scenes are the app's (PetScene.swift).
{
const { $, S } = D, notch = $("#notch"), still = matchMedia("(prefers-reduced-motion:reduce)");
const { paint, COLUMNS, ROWS, LENGTH } = D.scene;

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
