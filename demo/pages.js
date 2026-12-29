// The pages with a place of their own in the icon row. Everything shown here is made up.
{
const { $, S, esc, on, icon, btn, foot, seg, level, slide, clamp } = D;
const at = (days, h = 0, m = 0) => { const d = new Date(); d.setDate(d.getDate() + days); d.setHours(h, m, 0, 0); return d; };
const st = D.st = {
  music: { on: false, i: 0, at: 65, vol: 44, star: false, shuffle: false, repeat: false },
  songs: [["Morning Light", "The Early Birds", "Sunrise", 242, "#d434d8,#ff3b62 55%,#ff9838"], ["Paper Boats", "Low Tide", "Harbour", 187, "#1f8fe0,#35c3c9 55%,#a8e6b0"], ["Last Train Home", "Night Desk", "Platforms", 214, "#4b2ea8,#a13ad0 55%,#ff8a5c"]],
  files: [{ n: "Contract.pdf", c: "#ff5f3d", k: "PDF" }, { n: "Beach.jpg", c: "#3aa7cf", k: "JPG" }, { n: "Budget.xlsx", c: "#2f8f4b", k: "XLS" }], shelf: [], picked: new Set(), ice: true,
  clips: [{ t: "221B Baker Street, London", s: "Notes", i: "lines", pin: true }, { t: "https://open-meteo.com/en/docs", s: "Safari", i: "link" }, { t: "Thanks for the quick reply! Let’s meet on Friday at three and go through the plan together.", s: "Mail", i: "lines" }],
  timer: { mode: "timer", total: 300, left: 300, on: false, phase: 0, recent: [12, 45, 90] }, watch: { on: false, base: 0, from: 0, laps: [] },
  todos: [{ t: "Buy milk" }, { t: "Call the bank", d: "Tomorrow" }, { t: "Send the quarterly report" }, { t: "Book the dentist", done: true }, { t: "Water the plants", done: true }],
  notes: ["Ideas for the talk\n– start with the demo\n– one slide on privacy\n– leave ten minutes for questions", "Books to read this winter\nstart with the short ones", "Groceries\nmilk, bread, coffee, apples"], note: 0,
  profile: 0, profiles: [{ n: "Personal", w: ["today", "weather", "media", "todo"] }, { n: "Work", w: ["calendar", "todo", "weather", "day", "launcher", "toggles", "timer", "stats"] }, { n: "Focus", w: ["timer", "day", "note", "media"] }], editing: false,
  load: { cpu: 23, gpu: 41, memory: 9.7, swap: .6, down: 12.4, up: 310 }, trail: Array.from({ length: 60 }, (_, i) => .5 + .06 * Math.sin(i / 1.4) + (i > 40 && i < 46 ? .12 : 0)), stat: "",
  actions: [["mode"], ["light", "keyboard", "Keyboard light"], ["mic"], ["trash", "trash", "Empty the Trash"], ["eject", "eject", "Eject all disks", "Backup, SD Card"], ["hidden"], ["desk"], ["lock", "padlock", "Lock the screen"], ["off", "display", "Turn off the display"], ["saver", "saver", "Start the screen saver"]].map(a => ({ id: a[0], icon: a[1], title: a[2], sub: a[3], shown: true })), light: true, micOff: false, hiddenShown: false, coffee: false, deskHidden: false,
  asked: false, sessions: [["docs", "Stopped: Rate limit reached", "1 min", "#ff453a"], ["Miyoka", "Using Bash", "now", "#f2f2f0"], ["website", "Done", "3 min", "#5c5c5b"], ["api-server", "Using Edit", "now", "#f2f2f0"]],
};
D.song = () => st.songs[st.music.i]; D.at = at;
const cover = (px, r = 10) => `<span class="cover" style="width:${px}px;height:${px}px;border-radius:${r}px;background:linear-gradient(135deg,${D.song()[4]})"></span>`;
D.skip = by => { const m = st.music; m.i = (m.i + by + st.songs.length) % st.songs.length; m.at = 0; D.accent(); };
D.accent = () => { const c = D.song()[4].split(","); document.documentElement.style.setProperty("--song", `linear-gradient(135deg,${D.song()[4]})`); document.documentElement.style.setProperty("--tint", c[1].split(" ")[0]); };
D.copy = (text, from = "Miyoka") => { navigator.clipboard?.writeText(text).catch(() => {}); if (S.record) { st.clips = st.clips.filter(c => c.t !== text); st.clips.splice(st.clips.filter(c => c.pin).length, 0, { t: text, s: from, i: /^https?:/.test(text) ? "link" : "lines" }); } D.toast("Copied"); };

/* Dashboard */
const QUOTES = [["Lost time is never found again.", "Benjamin Franklin"], ["Well done is better than well said.", "Benjamin Franklin"], ["Fall seven times, stand up eight.", "Japanese proverb"], ["Little strokes fell great oaks.", "Benjamin Franklin"], ["He who has begun has half done.", "Horace"], ["I dwell in Possibility.", "Emily Dickinson"], ["Slow and steady wins the race.", "Aesop"]];
D.greeting = () => { const h = new Date().getHours(), part = h >= 5 && h < 12 ? "Good morning" : h >= 12 && h < 18 ? "Good afternoon" : "Good evening"; return S.name.trim() ? `${part}, ${S.name.trim()}` : part; };
const day = () => { const now = new Date(), m = s => { const [h, n] = s.split(":"); return h * 60 + +n; }, a = m(S.dayStart), b = m(S.dayEnd), t = now.getHours() * 60 + now.getMinutes(); return t < a ? ["Soon", 0, `Starts in ${dur(a - t)}`] : t >= b || b <= a ? ["Done", 100, "That was the working day"] : [`${Math.round((t - a) / (b - a) * 100)}%`, (t - a) / (b - a) * 100, `${dur(b - t)} left`]; };
const dur = m => m >= 60 ? `${Math.floor(m / 60)}h ${m % 60}m` : `${m}m`; D.dur = dur;
const week = d => { const x = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate())); x.setUTCDate(x.getUTCDate() + 4 - (x.getUTCDay() || 7)); return Math.ceil(((x - Date.UTC(x.getUTCFullYear(), 0, 1)) / 864e5 + 1) / 7); };
const head = (i, t, r = "") => `<h5>${icon(i, 12)}<span>${t}</span><s>${r}</s></h5>`;
const todoLines = n => st.todos.filter(t => !t.done).slice(0, n).map(t => `<button class="td" data-todo="${st.todos.indexOf(t)}"><i></i><span>${esc(t.t)}</span></button>`).join("") || '<p class="dim">All done</p>';
const W = {
  today: ["Today", "swap", () => { const d = new Date(); return `<h5 class="or">${d.toLocaleDateString("en", { weekday: "long" })}</h5><div class="n1">${D.time(d)}</div><b>${d.toLocaleDateString("en-GB", { day: "numeric", month: "long" })}</b><p class="dim">Week ${week(d)}</p>`; }],
  weather: ["Weather", "wind", () => S.weather ? head("here", esc(S.city)) + `<div class="wx"><svg viewBox="0 0 48 34" width="42" height="30" aria-hidden="true"><g stroke="#ffc400" stroke-width="2.500" stroke-linecap="round"><path d="M30 1v3M41 6l-2 2M46 16h-3M20 5l2 2"/></g><circle cx="31" cy="15" r="7.500" fill="#ffc400"/><path d="M10 33a8.500 8.500 0 0 1 0-17 11 11 0 0 1 21 1 8 8 0 0 1 0 16z" fill="#fff"/></svg><span class="n1">5°</span><small>${icon("up", 9)}8°<br>${icon("down", 9)}−1°</small></div><b>Partly cloudy</b><p class="dim">${icon("drop", 9)}20% &nbsp;${icon("wind", 11)}7 km/h</p><p class="dim s">Open-Meteo.com</p>` : head("here", "Weather") + '<p class="dim">Off. Turn it on in Settings.</p>' + btn("wx", "Turn On")],
  media: ["Now Playing", "media", () => head("media", "Now Playing") + `<div class="np">${cover(38, 6)}<div><b>${D.song()[0]}</b><p class="dim">${D.song()[1]}</p></div></div><div class="ctl"><button data-m="-1" aria-label="Previous">${icon("back", 17)}</button><button data-m="0" aria-label="Play or pause">${icon(st.music.on ? "pause" : "play", 15)}</button><button data-m="1" aria-label="Next">${icon("fwd", 17)}</button></div>`],
  todo: ["To-do", "todo", () => head("todo", "To-do", st.todos.filter(t => !t.done).length) + todoLines(3)],
  calendar: ["Calendar", "countdown", () => { const a = new Date(Date.now() + 15e5), b = new Date(Date.now() + 72e5), e = (d, m) => `${D.time(d)} – ${D.time(new Date(+d + m * 6e4))}`; return head("countdown", "Next Up") + `<div class="ev" style="--c:#ff9f2e"><b>Team standup</b><p class="dim">${e(a, 30)}</p>${icon("video", 12)}</div><div class="ev" style="--c:#0a84ff"><b>Product review</b><p class="dim">${e(b, 60)}</p></div>`; }],
  day: ["Day Progress", "sunrise", () => { const [a, v, t] = day(); return head("sunrise", "Day", `${S.dayStart} – ${S.dayEnd}`) + `<div class="n2">${a}</div>${level(v, "#ff9f2e")}<p class="dim">${t}</p>`; }],
  timer: ["Timer", "timer", () => head("timer", "Timer") + `<div class="n2" data-live="timer">${D.clock(st.timer.left)}</div>${level(100 - st.timer.left / st.timer.total * 100, "#ff9f2e")}${btn("timer", st.timer.on ? "Pause" : "Start", st.timer.on ? "pause" : "play", st.timer.on ? "" : "p")}`],
  note: ["Latest Note", "notes", () => head("notes", "Note") + (st.notes.length ? `<button class="nt" data-go="notes"><b>${esc(st.notes[0].split("\n")[0] || "New note")}</b><p class="dim">${esc(st.notes[0].split("\n").slice(1).join(" "))}</p></button>` : '<p class="dim">Nothing written yet</p>' + btn("note", "Write a Note"))],
  launcher: ["Launcher", "dashboard", () => head("dashboard", "Launcher") + `<div class="la">${S.apps.slice(0, 8).map(a => `<button data-app="${a}" aria-label="Open ${a}">${D.app(a, 23)}</button>`).join("")}</div>`],
  toggles: ["Toggles", "actions", () => head("actions", "Toggles") + `<div class="tg">${[["mode", "mode", S.dark, "Dark mode"], ["coffee", "cup", st.coffee, "Keep awake"], ["desk", "display", st.deskHidden, "Hide desktop icons"], ["lock", "padlock", false, "Lock the screen"]].map(([id, i, v, l]) => `<button data-act="${id}" aria-pressed="${v}" aria-label="${l}">${icon(i, 13)}</button>`).join("")}</div>`],
  stats: ["Stats", "stats", () => head("stats", "Stats") + [["CPU", st.load.cpu, "#f2f2f0"], ["Memory", Math.round(st.load.memory / 24 * 100), "#f2f2f0"], ["Battery", 64, "#30d158"]].map(([n, v, c]) => `<div class="ms"><span>${n}</span><b>${Math.round(v)}%</b>${level(v, c)}</div>`).join("")],
  devices: ["Devices", "devices", () => head("devices", "Devices") + [["AirPods", 100], ["MX Master 3S", 95], ["Keychron K1", 14]].map(([n, v]) => `<div class="ms"><span>${n}</span><b>${v}%</b>${level(v, v < 20 ? "#ff453a" : "#30d158")}</div>`).join("")],
  screen: ["Screen Time", "screen", () => head("screen", "Screen Time") + '<div class="n2">3h 36m</div><p class="dim">Usually 4h 17m a day</p>'],
  world: ["World Clock", "world", () => head("world", "World Clock") + D.cities.slice(0, 4).map(c => `<div class="ms"><span>${c.n}</span><b>${D.time(new Date(), c.z)}</b></div>`).join("")],
  pet: ["Pet", "pet", () => { const c = st.care; return head("pet", esc(S.petName || D.PETS[S.pet]), "Day 1") + `<div class="petw">${D.friend(c.energy < 25 ? "sleep" : c.food < 25 ? "alert" : "stand", 2)}<p class="dim">${c.food < 25 ? "I’m hungry" : c.energy < 25 ? "I’m tired" : "I’m happy"}</p></div>` + btn("feed", "Feed", "fork"); }],
  currency: ["Currency", "currency", () => head("currency", "Currency") + D.rates().slice(0, 4).map(([c, v]) => `<div class="ms"><span>${c}</span><b>${v}</b></div>`).join("")],
};
D.W = W;
// The pet's widget leaves with the pet.
const widgets = () => st.profiles[st.profile].w.filter(w => w !== "pet" || D.company()), rows = () => widgets().length > 4;
D.page("dashboard", { h: () => st.editing ? 314 : (rows() ? 314 : 210) + (S.greet ? 30 : 0), phone: 210,
  draw(p) {
    if (st.editing) return edit(p);
    p.innerHTML = (S.greet ? `<h4 class="hi">${esc(D.greeting())}</h4>` : "") + `<div class="wg sc">${widgets().map(w => `<section>${W[w][2]()}</section>`).join("")}</div>` +
      `<div class="foot"><div class="tl2">${st.profiles.map((f, i) => `<button data-p="${i}" aria-pressed="${i === st.profile}">${esc(f.n)}</button>`).join("")}</div><div class="r">${S.quote ? (([q, a]) => `<span class="cap qu">“${q}” ${a}</span>`)(QUOTES[Math.floor(Date.now() / 864e5) % QUOTES.length]) : ""}<button class="i" data-b="edit" aria-label="Arrange widgets">${icon("sliders", 13)}</button></div></div>`;
    on(p, "[data-p]", b => { st.profile = +b.dataset.p; D.refresh(); });
    on(p, "[data-todo]", b => { const t = st.todos[b.dataset.todo]; t.done = true; D.earn(t, 3); D.refresh(); });
    on(p, "[data-m]", b => { +b.dataset.m ? D.skip(+b.dataset.m) : st.music.on = !st.music.on; D.ears(); D.draw(); });
    on(p, "[data-act]", b => { D.act(b.dataset.act); }); on(p, "[data-app]", b => D.toast(`Opens ${b.dataset.app} on your Mac`)); on(p, "[data-go]", b => D.visit(b.dataset.go));
    on(p, "[data-b]", b => ({ edit: () => { st.editing = true; D.refresh(); }, timer: () => { D.toggleTimer(); D.draw(); }, note: () => { st.notes = [""]; D.visit("notes"); }, feed: () => { const c = st.care; if (c.treats && c.food < 95) { c.treats--; c.food = Math.min(100, c.food + 25); } D.draw(); }, wx: () => { S.weather = true; D.draw(); } })[b.dataset.b]());
  },
  tick() { const el = $("[data-live=timer]"); if (el && st.timer.on) { el.textContent = D.clock(st.timer.left); el.nextElementSibling.firstChild.style.width = 100 - st.timer.left / st.timer.total * 100 + "%"; } },
});
function edit(p) {
  const f = st.profiles[st.profile];
  p.innerHTML = `<div class="ed sc"><div class="g4">${f.w.map((w, i) => `<div class="wd" draggable="true" data-i="${i}">${icon(W[w][1], 13)}<b>${W[w][0]}</b><button data-x="${i}" aria-label="Remove ${W[w][0]}">${icon("x", 11)}</button></div>`).join("")}</div><p class="cap">Drag to arrange. Click one below to add it.</p><div class="g4">${Object.keys(W).filter(w => !f.w.includes(w) && (w !== "pet" || D.company())).map(w => `<button class="wo" data-add="${w}">${icon(W[w][1], 13)}<b>${W[w][0]}</b>${icon("plus", 11)}</button>`).join("")}</div></div>` +
    `<div class="foot"><div class="r"><input class="f" maxlength="14" value="${esc(f.n)}" aria-label="Profile name"><span class="cap">${f.w.length} of 8 widgets</span></div><div class="r"><button class="i" data-b="del" aria-label="Delete this profile" ${st.profiles.length < 2 ? "disabled" : ""}>${icon("trash", 14)}</button>${btn("new", "New Profile", "plus")}${btn("done", "Done", "", "p")}</div></div>`;
  let from;
  on(p, ".wd", el => { from = +el.dataset.i; }, "dragstart"); on(p, ".wd", (el, e) => e.preventDefault(), "dragover");
  on(p, ".wd", (el, e) => { e.preventDefault(); f.w.splice(+el.dataset.i, 0, ...f.w.splice(from, 1)); D.draw(); }, "drop");
  on(p, "[data-x]", b => { f.w.splice(b.dataset.x, 1); D.draw(); }); on(p, "[data-add]", b => { if (f.w.length < 8) f.w.push(b.dataset.add); D.draw(); });
  p.querySelector("input").oninput = e => { f.n = e.target.value || "Profile"; };
  on(p, "[data-b]", b => { const k = b.dataset.b; if (k === "done") st.editing = false; if (k === "new" && st.profiles.length < 5) { st.profiles.push({ n: "New", w: ["today"] }); st.profile = st.profiles.length - 1; } if (k === "del") { st.profiles.splice(st.profile, 1); st.profile = 0; } D.refresh(); });
}

/* Shelf */
D.fileIcon = f => `<svg viewBox="0 0 52 62" aria-hidden="true"><path d="M4 2h30l14 14v44H4Z" fill="#fff"/><path d="M34 2v14h14Z" fill="#d5dfe0"/><rect x="0" y="32" width="38" height="17" rx="4" fill="${f.c}"/><text x="19" y="45" font-size="11.500" font-weight="700" fill="#fff" text-anchor="middle" font-family="sans-serif">${esc(f.k)}</text></svg>`;
D.keep = f => { if (!st.shelf.includes(f)) st.shelf.push(f); D.stir("alert"); };
D.page("shelf", { phone: 40, draw(p) {
  const n = st.picked.size, some = st.shelf.length;
  p.innerHTML = !some ? `<div class="well"><span>${D.friend("stand", 2) || icon("tray", 26)}<b>Drop files to keep them here</b></span></div>` :
    `<div class="fs hs">${st.shelf.map((f, i) => `<button class="fi" data-f="${i}" aria-pressed="${st.picked.has(f)}"><span>${D.fileIcon(f)}</span><b>${esc(f.n)}</b></button>`).join("")}</div>` +
    foot(n ? `${n} selected` : `${some} ${some === 1 ? "item" : "items"}`, (n > 1 ? `<button class="t" data-b="zip">Compress</button>` : "") + `<button class="i bl" data-b="air" aria-label="AirDrop">${icon("airdrop", 15)}</button><button class="i" data-b="share" aria-label="Share">${icon("share", 14)}</button><button class="i" data-b="rm" aria-label="Remove">${icon("xcircle", 14)}</button>` + btn("drag", `Drag ${n || "All"}`, "layers", "p"));
  on(p, "[data-f]", b => { const f = st.shelf[b.dataset.f]; st.picked.has(f) ? st.picked.delete(f) : st.picked.add(f); D.draw(); });
  on(p, "[data-b]", b => { const k = b.dataset.b, chosen = n ? [...st.picked] : [...st.shelf];
    if (k === "rm" || k === "drag") { st.shelf = st.shelf.filter(f => !chosen.includes(f)); st.picked.clear(); if (k === "drag") D.toast("In the app you drag them into any window"); D.desk(); D.refresh(); }
    else if (k === "zip") { st.shelf = st.shelf.filter(f => !chosen.includes(f)); st.shelf.push({ n: "Archive.zip", c: "#8a8a8e", k: "ZIP" }); st.picked.clear(); D.desk(); D.refresh(); }
    else D.toast(k === "air" ? "Opens AirDrop on your Mac" : "Opens the Share menu on your Mac"); });
} });

/* Media. The songs are made up, and so are their words: one line every six seconds. */
const WORDS = [
  ["Morning light on the kitchen floor", "Somebody hums by the open door", "Coffee is warm and the street is slow", "Nowhere to be and nowhere to go", "", "Hold on, hold on, the day is new", "I saved the sunny side for you"],
  ["We folded the news into paper boats", "Set them down where the harbour floats", "Every wish has a tiny sail", "Every wind has a tale to tell", "", "Drift away, drift away", "Come back to me another day"],
  ["Platform four and the lights are low", "One more song and it’s time to go", "City sleeps with its windows on", "Half the night is already gone", "", "Last train home, last train home", "Humming a tune so I’m not alone"],
];
D.WORDS = WORDS;
const wordAt = () => Math.floor(st.music.at / 6);
const lyrics = () => !S.lyrics ? `<div class="ly lq"><p>Get lyrics from LRCLIB.net? It receives the title, artist and length of a song while its lyrics are open.</p>${btn("lyrics", "Turn On")}</div>` :
  `<div class="ly"><div>${Array.from({ length: Math.ceil(D.song()[3] / 6) }, (_, i) => `<button data-l="${i}">${WORDS[st.music.i][i % 7] || "♪"}</button>`).join("")}</div></div>`;
D.page("media", { phone: 40, h: () => S.lyricsOpen ? D.TALL : D.STANDARD, draw(p) {
  const m = st.music, [t, a, al, len] = D.song();
  p.innerHTML = `<div class="wash"></div><div class="pl"><div class="top">${cover(72)}<div class="who"><h4>${t}</h4><p><b>${a}</b> <span>${al}</span></p></div><div class="src"><span class="bars"><i></i><i></i><i></i><i></i></span><small>Music</small></div></div>
    <div class="seek"><span id="now"></span>${slide("seek", m.at, "Position", 0, len)}<span id="rest"></span></div>${S.lyricsOpen ? lyrics() : ""}
    <div class="ks"><span class="lb"><button class="i" data-t="words" aria-pressed="${S.lyricsOpen}" aria-label="Lyrics">${icon("speech", 14)}</button></span><div><button class="i" data-t="star" aria-label="Favorite">${icon(m.star ? "starFill" : "star", 14)}</button><button class="i" data-t="shuffle" aria-pressed="${m.shuffle}" aria-label="Shuffle">${icon("shuffle", 14)}</button><button data-m="-1" aria-label="Previous">${icon("back", 21)}</button><button data-m="0" id="pp" aria-label="Play or pause">${icon(m.on ? "pause" : "play", 20)}</button><button data-m="1" aria-label="Next">${icon("fwd", 21)}</button><button class="i" data-t="repeat" aria-pressed="${m.repeat}" aria-label="Repeat">${icon("repeat", 14)}</button></div><div class="vo"><button class="i" data-t="out" aria-label="Choose the speakers">${icon("hifi", 13)}</button>${icon("sound", 14)}${slide("vol", m.vol, "Volume")}</div></div></div>`;
  on(p, "[data-m]", b => { +b.dataset.m ? D.skip(+b.dataset.m) : m.on = !m.on; D.ears(); D.draw(); });
  on(p, "[data-t]", b => { const k = b.dataset.t; if (k === "out") D.visit("sound"); else if (k === "words") { S.lyricsOpen = !S.lyricsOpen; D.fit(); D.draw(); } else { m[k] = !m[k]; D.draw(); } });
  on(p, "[data-b=lyrics]", () => { S.lyrics = true; D.draw(); }); on(p, "[data-l]", b => { m.at = +b.dataset.l * 6; });
  on(p, "[data-r]", r => { if (r.dataset.r === "seek") m.at = +r.value; else m.vol = +r.value; }, "input");
}, tick() { const len = D.song()[3], r = $("[data-r=seek]"), now = wordAt(), ly = $(".ly>div"); if (ly && ly.dataset.now !== String(now)) { ly.dataset.now = now; ly.style.transform = `translateY(${32.5 - now * 27}px)`; [...ly.children].forEach((b, i) => b.classList.toggle("on", i === now)); } r.value = st.music.at; r.style.setProperty("--v", st.music.at / len * 100 + "%"); $("#now").textContent = D.clock(Math.floor(st.music.at)); $("#rest").textContent = "−" + D.clock(len - Math.floor(st.music.at)); },
key(e) { if (e.key === " ") { $("#pp").click(); return true; } } });

/* Clipboard */
let find = "";
const clips = box => {
  const list = st.clips.filter(c => c.t.toLowerCase().includes(find.toLowerCase()));
  box.innerHTML = list.map(c => `<div class="ln" data-c="${st.clips.indexOf(c)}"><button class="go">${icon(c.i, 13)}<b>${esc(c.t)}</b></button><span class="cap">${c.s}</span><button class="i ${c.pin ? "on" : "hv"}" data-pin aria-label="Pin">${icon(c.pin ? "pinFill" : "pin", 12)}</button></div>`).join("") || `<p class="mt">${find || !S.record ? "" : D.friend("stand", 2) + "<br>"}${find ? "No matches" : S.record ? "Copy something" : "The history is off"}</p>`;
  on(box, ".go", b => D.copy(st.clips[b.parentNode.dataset.c].t, st.clips[b.parentNode.dataset.c].s));
  on(box, "[data-pin]", b => { const c = st.clips[b.parentNode.dataset.c]; c.pin = !c.pin; st.clips.sort((a, z) => !!z.pin - !!a.pin); clips(box); });
};
D.page("clipboard", { h: 314, draw(p) {
  p.innerHTML = `<label class="fd">${icon("search", 13)}<input placeholder="Search" aria-label="Search the clipboard history" value="${esc(find)}"></label><div class="li sc"></div>` + foot(`${st.clips.length} items`, '<button class="t" data-b="clear">Clear</button>');
  clips(p.querySelector(".li")); p.querySelector("input").oninput = e => { find = e.target.value; clips(p.querySelector(".li")); };
  on(p, "[data-b]", () => { st.clips = st.clips.filter(c => c.pin); D.draw(); });
} });

/* Quick actions */
const DESC = { mode: () => [S.dark ? "sun" : "moon", `Switch to ${S.dark ? "light" : "dark"} mode`], mic: () => ["mic", st.micOff ? "Unmute microphone" : "Mute microphone"], hidden: () => ["eye", st.hiddenShown ? "Hide hidden files" : "Show hidden files", "The Finder restarts to apply it"], desk: () => ["dock", st.deskHidden ? "Show desktop icons" : "Hide desktop icons", "The Finder restarts to apply it"] };
const cover2 = (kind, text) => { const el = $("#cover"); el.className = kind; el.innerHTML = text; el.hidden = false; const back = () => { el.hidden = true; el.innerHTML = ""; removeEventListener("keydown", back, true); }; el.onclick = back; setTimeout(() => addEventListener("keydown", back, true), 50); };
D.act = id => {
  if (id === "mode") MODE.set(S.dark ? "light" : "dark"); if (id === "light") st.light = !st.light; if (id === "mic") { st.micOff = !st.micOff; D.toast(st.micOff ? "Microphone muted" : "Microphone on"); }
  if (id === "coffee") st.coffee = !st.coffee; if (id === "hidden") { st.hiddenShown = !st.hiddenShown; D.desk(); } if (id === "desk") { st.deskHidden = !st.deskHidden; D.desk(); }
  if (id === "trash") D.toast("The Trash is empty"); if (id === "eject") D.toast("Backup and SD Card ejected");
  if (id === "lock") cover2("lk", `<div class="n1">${D.time(new Date())}</div><p>Click to unlock</p>`); if (id === "off") cover2("bk", "<p>Click to wake</p>"); if (id === "saver") cover2("sv", '<canvas class="cat" data-pose="run"></canvas>');
  D.refresh();
};
D.page("actions", { h: 314, draw(p) {
  p.innerHTML = `<div class="g2 sc">${st.actions.filter(a => a.shown).map(a => { const [i, t, s] = DESC[a.id]?.() || [a.icon, a.title, a.sub]; return `<button class="ac" data-act="${a.id}">${icon(i, 17)}<span><b>${t}</b>${s ? `<small>${s}</small>` : ""}</span>${a.id === "light" ? `<i class="sw ${st.light ? "on" : ""}"></i>` : icon("right", 12)}</button>`; }).join("")}</div>` + foot("", btn("cust", "Customize", "sliders"));
  on(p, "[data-act]", b => D.act(b.dataset.act)); on(p, "[data-b]", () => D.settings("actions"));
} });

/* To-do */
D.page("todo", { phone: 80, draw(p) {
  const open = st.todos.filter(t => !t.done), done = st.todos.filter(t => t.done);
  p.innerHTML = `<label class="fd">${icon("plus", 13)}<input placeholder="Add a to-do" aria-label="Add a to-do">${icon("countdown", 13)}</label><div class="li sc">${[...open, ...done].map(t => `<div class="ln to ${t.done ? "dn" : ""}"><button class="go" data-t="${st.todos.indexOf(t)}"><i class="ck">${t.done ? icon("check", 9) : ""}</i><b>${esc(t.t)}</b></button><span class="cap">${t.d || ""}</span></div>`).join("") || `<p class="mt">${D.friend("sleep", 2)}<br>Nothing to do</p>`}</div>` + foot(`${open.length} open${done.length ? `&nbsp; ${done.length} done below` : ""}`, done.length ? '<button class="t" data-b="c">Clear Done</button>' : "");
  const input = p.querySelector("input"); input.onkeydown = e => { if (e.key === "Enter" && input.value.trim()) { st.todos.unshift({ t: input.value.trim() }); D.draw(); $("#page input").focus(); } };
  on(p, "[data-t]", b => { const t = st.todos[b.dataset.t]; t.done = !t.done; if (t.done) D.earn(t, 3); D.draw(); }); on(p, "[data-b]", () => { st.todos = open; D.draw(); });
} });

/* Notes */
D.page("notes", { h: 314, phone: 60, draw(p) {
  const now = D.time(new Date());
  p.innerHTML = `<div class="no"><div class="nl sc">${st.notes.map((n, i) => { const [a, ...b] = n.split("\n"); return `<button data-n="${i}" aria-pressed="${i === st.note}"><b>${esc(a || "New note")}</b><small>${now}&nbsp; ${esc(b.join(" "))}</small></button>`; }).join("")}</div><textarea aria-label="Note" placeholder="Write something">${esc(st.notes[st.note] ?? "")}</textarea></div>` + foot(`${st.notes.length} notes`, `<button class="i" data-b="copy" aria-label="Copy">${icon("copy", 14)}</button><button class="i" data-b="del" aria-label="Delete">${icon("trash", 14)}</button>` + btn("new", "New Note", "plus", "p"));
  p.querySelector("textarea").oninput = e => { st.notes[st.note] = e.target.value; const [a, ...b] = e.target.value.split("\n"), el = p.querySelector("[aria-pressed=true]"); if (el) { el.firstChild.textContent = a || "New note"; el.lastChild.textContent = `${now}  ${b.join(" ")}`; } };
  on(p, "[data-n]", b => { st.note = +b.dataset.n; D.draw(); });
  on(p, "[data-b]", b => { const k = b.dataset.b; if (k === "copy") return D.copy(st.notes[st.note] || "", "Notes"); if (k === "del") { st.notes.splice(st.note, 1); st.note = 0; if (!st.notes.length) st.notes = [""]; } if (k === "new") { st.notes.unshift(""); st.note = 0; } D.draw(); if (k === "new") $("#page textarea").focus({ preventScroll: true }); });
} });

/* Stats */
const FIG = { cpu: ["CPU", "cpu"], gpu: ["GPU", "gpu"], memory: ["Memory", "memory"], swap: ["Swap", "swap"], disk: ["Disk", "disk"], network: ["Network", "world"], battery: ["Battery", "battery"], devices: ["Devices", "antenna"] };
D.FIG = FIG;
const ring = (v, i, c) => `<div class="rg"><svg viewBox="0 0 36 36"><circle cx="18" cy="18" r="15.500" pathLength="100"/><circle cx="18" cy="18" r="15.500" pathLength="100" stroke-dasharray="${v} 100" style="stroke:${c}"/></svg>${icon(i, 14)}<b>${v}%</b></div>`;
const big = (v, u) => `<div class="fg">${v}<small>${u}</small></div>`;
const tile = { cpu: l => big(Math.round(l.cpu), "%") + level(l.cpu) + "<p>12 cores</p>", gpu: l => big(Math.round(l.gpu), "%") + level(l.gpu) + "<p>Graphics</p>", memory: l => big(l.memory.toFixed(1), "GB") + level(l.memory / 24 * 100) + "<p>of 24 GB</p>", swap: () => big("0.6", "GB") + level(30) + "<p>of 2 GB on disk</p>", disk: () => big(123, "GB free") + level(75) + "<p>of 494 GB</p>", battery: () => big(64, "%") + level(64) + "<p>3 h 10 min left</p>",
  network: l => `<div class="nw">${icon("down", 11)}${l.down.toFixed(1)} MB/s</div><div class="nw">${icon("up", 11)}${Math.round(l.up)} KB/s</div>`, devices: () => `<div class="rs">${ring(100, "buds", "#30d158")}${ring(83, "budcase", "#30d158")}${ring(14, "mouse", "#ff453a")}</div>` };
const chart = (c, data, h = 116) => { const y = v => (h - 6 - clamp(v, 0, 1) * (h - 14)).toFixed(1), pts = data.map((v, i) => `${(i / (data.length - 1) * 280).toFixed(1)},${y(v)}`); return `<svg class="ch" viewBox="0 0 280 ${h}" preserveAspectRatio="none" height="${h}"><path d="M0 4H280" stroke="#4a4a49" stroke-dasharray="4 3"/><path d="M0,${h} L${pts.join(" L")} L280,${h}Z" fill="${c}" opacity=".18"/><path d="M${pts.join(" L")}" fill="none" stroke="${c}" stroke-width="1.500"/><path d="M0 ${h - .5}H280" stroke="#4a4a49"/></svg>`; };
D.chart = chart;
const PC = window.OS?.windows;
if (PC) tile.devices = () => `<div class="rs">${ring(100, "devices", "#30d158")}${ring(95, "mouse", "#30d158")}${ring(14, "keyboard", "#ff453a")}</div>`;
const APPS = ["Safari", "WindowServer", "Music", "Telegram"];
const INFO = {
  cpu: ["#0a84ff", l => [Math.round(l.cpu), "%", "52°C"], [["Chip", "Apple M4 Pro"], ["Cores", "8 performance, 4 efficiency"], ["Temperature", "52°C"], ["Up for", "3 d"]], ["12.2%", "6.1%", "4.1%", "3.1%"], .24], gpu: ["#bf5af2", l => [Math.round(l.gpu), "%", "Graphics"], [["Graphics", "Apple M4 Pro"], ["Cores", "16"], ["Memory in use", "1.8 GB"]], 0, .41],
  memory: ["#30d158", l => [l.memory.toFixed(1), "GB", "of 24 GB"], [["Pressure", "Normal"], ["Apps", "6.1 GB"], ["System (wired)", "2.2 GB"], ["Compressed", "1.4 GB"], ["Cached files", "5.8 GB"]], ["5.0 GB", "2.5 GB", "1.7 GB"], .4], swap: ["#ff9f2e", () => ["0.6", "GB", "of 2 GB on disk"], [["Used", "0.6 GB"], ["Reserved on disk", "2 GB"]], 0, .3],
  disk: ["#ffd60a", () => [123, "GB free", "of 494 GB"], [["Used", "371 GB"], ["Can be freed", "18 GB"], ["Format", "APFS"]], 0, .75], network: ["#30d158", l => [l.down.toFixed(1), "MB/s", `Upload ${Math.round(l.up)} KB/s`], [["Download", "12.4 MB/s"], ["Upload", "310 KB/s"], ["Since startup", "↓1.2 GB ↑240 MB"]], ["↓2.2M ↑240K", "↓1.1M ↑120K", "↓720K ↑80K", "↓540K ↑60K"], .45],
};
// What the Windows app tells: no temperatures, and the battery like any other figure.
if (PC) { INFO.cpu[1] = l => [Math.round(l.cpu), "%", ""]; INFO.cpu[2] = [["Chip", "Example processor"], ["Threads", "16"], ["On for", "3 d"]]; INFO.gpu[1] = l => [Math.round(l.gpu), "%", ""]; INFO.gpu[2] = [["Graphics", "Example graphics card"], ["Memory in use", "1.8 GB"]]; INFO.memory[2] = [["Free", "14.3 GB"], ["Cached files", "5.8 GB"], ["Windows itself", "1.4 GB"], ["Promised to apps", "13 GB of 28 GB"]]; INFO.disk[2] = [["Used", "371 GB"], ["Reading", "2.1 MB/s"], ["Writing", "640 KB/s"]]; INFO.network[3] = 0; INFO.battery = ["#30d158", () => [64, "%", "3 h 10 min left"], [["Power", "From the battery"], ["Charging", "No"], ["Time left", "3 h 10 min"]], 0, .64]; }
function detail(p, k) {
  const back = btn("back", "All Stats", "left");
  if (k === "battery" && !PC) p.innerHTML = `<div class="dt sc"><div><div class="cd"><div class="bt"><b>Battery</b>${level(64, "#30d158")}<b>64%</b></div>${chart("#30d158", [.4, .38, .7, .98, 1, .99, .97, .97, .96, .9, .82, .74, .62, .5, .78, 1, .94, .86, .64], 58)}<div class="ax"><span>6 h ago</span><b>3 h 10 min left</b><span>Now</span></div></div><div class="cd"><p class="cap">Apps using the most energy</p>${[["Safari", "1.4 W"], ["Telegram", "0.3 W"], ["Xcode", "0.1 W"]].map(([a, b]) => `<div class="kv">${icon("gear", 12)}<b>${a}</b><span>${b}</span></div>`).join("")}</div></div><div class="cd lines"><div class="kv">${icon("thermo", 14)}<b>Temperature</b><strong>30°C</strong></div><div class="kv">${icon("bolt", 14, "color:#ff9f2e")}<b>System</b><strong>6.8 W</strong></div>${chart("#ff9f2e", st.trail.map(v => v + .1), 48)}<div class="kv">${icon("plug", 14, "color:#0a84ff")}<b>Adapter</b><small>Not connected</small><strong>–</strong></div><div class="kv">${icon("battery", 15, "color:#30d158")}<b>Battery</b><small>In use</small><strong>4.4 W</strong></div><div class="kv">${icon("heart", 13, "color:#ff453a")}<b>Health</b><small>88 cycles</small><strong>100%</strong></div></div></div>` + foot(back, btn("app", "Battery Settings", "out"));
  else { const [c, v, kv, apps, lift] = INFO[k], [a, u, s] = v(st.load); p.innerHTML = `<div class="dt sc"><div class="cd"><div class="dh">${icon(FIG[k][1], 17, `color:${c}`)}<div>${big(a, u)}<small>${s}</small></div><span>${FIG[k][0]}</span></div>${chart(c, st.trail.map(x => x - .5 + lift))}<div class="ax"><span>2 min ago</span><span>Now</span></div></div><div><div class="cd">${kv.map(([x, y]) => `<div class="kv"><span>${x}</span><b class="e">${y}</b></div>`).join("")}</div>${apps ? `<div class="cd"><p class="cap">Using the most</p>${apps.map((y, i) => `<div class="kv">${icon("gear", 12)}<b>${APPS[i]}</b><span>${y}</span></div>`).join("")}</div>` : ""}</div></div>` + foot(back, btn("app", { network: "Network Settings", ...(PC && { battery: "Battery Settings", disk: "Storage Settings" }) }[k] || "Activity Monitor", "out")); }
}
let lastStat = 0;
D.page("stats", { h: () => st.stat || Object.values(S.figures).filter(Boolean).length > 4 ? 314 : 210, phone: 150, enter() { st.stat = ""; }, draw(p) {
  if (st.stat) detail(p, st.stat);
  else p.innerHTML = `<div class="g4 fig sc">${Object.keys(FIG).filter(k => S.figures[k]).map(k => `<button class="cd" data-k="${k}"><h6>${icon(FIG[k][1], 12)}${FIG[k][0]}<i>${icon("right", 9)}</i></h6><div data-v="${k}">${tile[k](st.load)}</div></button>`).join("") || '<p class="mt">Every figure is hidden</p>'}</div>` + foot(D.friend(st.load.cpu >= 70 ? "pant" : st.load.cpu >= 35 ? "run" : "stand", 1.5) + (S.every === 1 ? "Every second, only while this tab is open" : `Every ${S.every} seconds, only while this tab is open`), btn("app", "Activity Monitor", "out"));
  on(p, "[data-k]", b => { if (b.dataset.k === "devices") return D.visit("devices"); st.stat = b.dataset.k; D.refresh(); });
  on(p, "[data-b]", b => { if (b.dataset.b === "back") { st.stat = ""; D.refresh(); } else D.toast(`Opens ${b.textContent} on your Mac`); });
}, tick() {
  if (performance.now() - lastStat < S.every * 1000) return; lastStat = performance.now();
  const l = st.load, r = (v, d, a, b) => clamp(v + (Math.random() - .5) * d, a, b);
  l.cpu = r(l.cpu, 14, 8, 62); l.gpu = r(l.gpu, 12, 15, 70); l.memory = r(l.memory, .3, 8.8, 11); l.down = r(l.down, 5, .4, 22); l.up = r(l.up, 90, 40, 700);
  st.trail.push(clamp(st.trail.at(-1) + (Math.random() - .5) * .1, .38, .66)); st.trail.shift();
  if (st.stat) { const box = $("#page .sc"), y = box.scrollTop; D.draw(); $("#page .sc").scrollTop = y; } else for (const k of ["cpu", "gpu", "memory", "network"]) { const el = $(`#page [data-v=${k}]`); if (el) el.innerHTML = tile[k](l); } const pet = $("#page .foot .cat"); if (pet) pet.dataset.pose = l.cpu >= 70 ? "pant" : l.cpu >= 35 ? "run" : "stand";
} });

/* Claude */
D.page("claude", { phone: 40, enter() { if (!st.asked) st.askUntil = performance.now() + 25000; }, draw(p) {
  if (!st.asked) {
    p.innerHTML = `<div class="pm"><h4>${icon("claude", 16, "color:#ff9f2e")}Claude wants to use Bash<span>Miyoka</span></h4><code>swift test --package-path Packages/MiyokaKit</code><p class="cap">Always Allow: allow this in this project</p></div>` + foot('Terminal asks in <span id="hand">25</span> s', '<button class="t" data-b="always">Always Allow</button><button class="t" data-b="deny">Deny</button>' + btn("allow", "Allow", "check", "p"));
    on(p, "[data-b]", b => { st.asked = true; st.sessions[1][1] = b.dataset.b === "deny" ? "Denied: waiting for you" : "Using Bash"; D.draw(); });
  } else {
    p.innerHTML = `<div class="li sc">${st.sessions.map(([n, s, t, c]) => `<button class="ln ss"><i style="background:${c}"></i><b>${n}</b><span class="cap">${s}</span><span class="cap w" ${c === "#ff453a" ? 'style="color:#ff453a"' : ""}>${t}</span></button>`).join("")}</div>` + foot("4 sessions&nbsp; 1 stopped", '<button class="t" data-b="again">Ask Again</button>');
    on(p, ".ss", () => D.toast("Brings its terminal to the front")); on(p, "[data-b]", () => { st.asked = false; st.askUntil = performance.now() + 25000; D.draw(); });
  }
}, tick() { const el = $("#hand"); if (!el) return; const left = Math.ceil((st.askUntil - performance.now()) / 1000); el.textContent = Math.max(0, left); if (left <= 0) { st.asked = true; D.draw(); } } });

/* The lock for cleaning the keyboard */
D.page("lock", { bare: true, h: 240, phone: 0, enter() { st.lockUntil = performance.now() + 120000; D.wake(); }, holds: () => true, draw(p) { p.innerHTML = `<div class="kl"><span>${icon("lock", 26)}</span><div><h4>Keyboard locked</h4><p class="cap">Wipe it clean: keys do nothing until you unlock it.</p></div></div>` + foot('Unlocks by itself in <span id="unl"></span>', btn("u", "Unlock", "unlock", "p")); on(p, "[data-b]", () => D.show("dashboard")); }, tick() { const left = (st.lockUntil - performance.now()) / 1000; $("#unl").textContent = D.clock(left); if (left <= 0) D.show("dashboard"); } });

/* The tiles behind the Tools icon */
D.page("tools", { h: () => D.tools().length > 4 ? 314 : 210, phone: 120, draw(p) {
  p.innerHTML = `<div class="g5 sc">${D.tools().map(t => `<button class="cd" data-t="${t}">${icon(t, 21)}<b>${D.TABS[t]}</b></button>`).join("")}</div><div class="foot">${btn("add", "Add Tool", "plus")}<div class="r">${seg("layout", [["tabs", icon("window", 13), "Tabs"], ["tiles", icon("dashboard", 12), "Tiles"]], S.layout)}</div></div>`;
  on(p, "[data-t]", b => D.visit(b.dataset.t)); on(p, "[data-b]", () => D.settings("tabs")); on(p, "[data-seg]", b => { S.layout = b.dataset.v; D.show("tools"); });
} });
}
