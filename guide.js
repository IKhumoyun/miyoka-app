// Miyoka, the cat who lives in the notch and shows visitors around. Her words are all in STEPS and PLACES.
{
const $ = selector => document.querySelector(selector), { st, S } = D, or = OS.say;
const count = window.FEATURES.reduce((sum, group) => sum + group.items.length, 0);

/* `tab` is the page she opens, `done` says when the visitor has tried it. */
const STEPS = [
  { say: or("Hey, I’m Miyoka! I live inside your notch, and my home can help you get more done. Want to look around?", "Hey, I’m Miyoka! No notch on your PC? I bring my own, and it can help you get more done. Want to look around?"), next: "Show me around" },
  { tab: "shelf", name: "the shelf", say: "This is my shelf. Drag a file from the desktop up into the notch, or just click one.", done: () => st.shelf.length, yay: `Caught it! I’ll keep it safe while you find where it belongs. Then drag it out, zip it or ${or("AirDrop", "share")} it.` },
  { tab: "media", name: "music", say: "I love a good tune. Press play! It’s silent here, but I’ll dance anyway.", done: () => st.music.on, yay: `Look at me go! In the app this is your own ${or("Spotify, Apple Music or YouTube", "Spotify, YouTube or another player")}.` },
  { tab: "timer", name: "the timer", say: "Time to focus? Press Start and I’ll run along with you.", done: () => st.timer.on || st.watch.on, yay: "Off we go! When the time is up, I jump up and tell you to take a break." },
  { tab: "world", name: "the world clock", say: "Friends far away? Drag the ruler to see when it’s a good hour to call them.", done: () => D.world.shift, yay: "See? Every city moves together. No more waking people up at 4 in the morning." },
  { tab: "teleprompter", name: "the teleprompter", say: `Giving a talk? Press Start and your words roll by ${or("right under the camera", "at the top of the screen, near your webcam")}.`, done: () => st.prompter.on, yay: "Just right. Your eyes stay on your audience, and your secret is safe with me." },
  { tab: "typing", name: "typing", say: "Paws on the keyboard! Click the words and type the first few.", done: () => st.typing.typed.length >= 6 || st.typing.result, yay: "Fast fingers! The app remembers your best score. I only have paws, so no contest." },
  { tab: "zen", name: "a breath", say: "Now rest a little. Press Begin and breathe with the circle. I’ll nap beside you.", done: () => st.zen.from && performance.now() - st.zen.from > 9000, yay: "Mmm. One slow breath and the day already feels softer." },
  { tab: "darts", name: "darts", say: "Bad day? Press Play, then click three times: across, down, power.", done: () => st.darts.left < 5, yay: "Ha! Feel better? You choose the name on the tag." },
  { tab: "pet", name: "my room", say: "And this is my room! Throw me the yarn, or pick a game to play with me.", done: () => st.care.yarn !== null || st.care.mood !== 64, yay: "Again! Again! Winning games earns me treats, you know." },
  { tab: "settings", name: "settings", say: or("Not to your taste? Click the gear, up in the right corner, and change anything you like.", "Not to your taste? Click the gear, up in the right corner. Under Shape I turn into a floating island!"), done: () => D.settingsOpen },
  { say: `That was only a taste: every icon up there works, and there are ${count} things to do in here. Take me home with the orange button. I don’t eat much!`, next: "See all " + count, end: true },
];
const LAST = STEPS.length - 1;

/* What she says beside the rest of the page. */
const PLACES = [
  ["#look", "I’m in a film! And below are real pictures of my home."],
  ["#features", `All ${count} things, counted by paw. Search for the one you need.`],
  ["#privacy", `I keep secrets. Your files and notes never leave your ${or("Mac", "PC")}.`],
  ["#questions", or("macOS is shy with strangers. One click on Open Anyway and I’m in.", "Windows is shy with strangers. More info, then Run anyway, and I’m in.")],
];

let step = 0, praised = false, happyUntil = 0;
const say = $("#say-miyoka"), next = $("#next"), skip = $("#skip"), me = $("#miyoka canvas"), small = $("#buddy canvas");
const happy = (ms = 1700) => { happyUntil = performance.now() + ms; };

function go(to, openPage = true) {
  step = to; praised = false; happyUntil = 0;
  const now = STEPS[step], after = STEPS[step + 1];
  document.body.dataset.guide = now.tab || (now.end ? "end" : "hello"); document.body.classList.toggle("touring", step > 0);
  say.textContent = now.say;
  next.textContent = now.next || (after.tab ? `Next: ${after.name}` : "Finish");
  next.classList.toggle("ready", !now.tab);
  skip.textContent = now.end ? "Start again" : "Stop tour"; skip.hidden = !step;
  $("#steps").innerHTML = now.tab ? STEPS.slice(1, LAST).map((_, i) => `<i class="${i + 1 < step ? "past" : i + 1 === step ? "now" : ""}"></i>`).join("") + `<span>${step} of ${LAST - 1}</span>` : "";
  if (now.tab) { D.open(true); if (openPage) { if (now.tab === "settings") D.show("dashboard"); else { S.show[now.tab] = true; D.show(now.tab); } } }
  if (now.end) happy();
}
next.onclick = () => {
  if (STEPS[step].end) { $("#features").scrollIntoView(); return; }
  go(step + 1);
  if (scrollY > 40) scrollTo({ top: 0 });
};
skip.onclick = () => { go(0); D.show("dashboard"); };
// Someone who walks around alone still gets her company.
document.addEventListener("notch-page", event => { const to = STEPS.findIndex(s => s.tab === event.detail); if (to > 0 && to !== step) go(to, false); });

function pose() {
  if (performance.now() < happyUntil) return "alert";
  const { tab } = STEPS[step];
  if ((tab === "media" && st.music.on) || (tab === "timer" && st.timer.on)) return "run";
  return tab === "zen" ? "sleep" : "stand";
}
setInterval(() => {
  const now = STEPS[step];
  if (now.tab && !praised && now.done()) {
    // Settings covers her: she says goodbye when the window closes.
    if (now.tab === "settings") praised = true;
    else { praised = true; say.textContent = now.yay; next.classList.add("ready"); if (now.tab !== "zen") happy(); }
  }
  if (now.tab === "settings" && praised && !D.settingsOpen) go(LAST);
  me.dataset.pose = pose(); small.dataset.pose = performance.now() < happyUntil ? "alert" : "stand";
}, 80);
$("#miyoka").onclick = () => { happy(1100); };

/* Further down she sits in the corner. Her words fade by themselves; a click brings them back. */
const buddy = $("#buddy"), words = $("#buddy p");
let quiet;
function talk() { words.classList.add("on"); clearTimeout(quiet); quiet = setTimeout(() => words.classList.remove("on"), 7000); }
buddy.querySelector("button").onclick = () => { if (words.classList.contains("on")) words.classList.remove("on"); else { talk(); happy(1100); } };
let place;
function where() {
  const middle = innerHeight * .6, here = PLACES.find(([id]) => { const r = $(id).getBoundingClientRect(); return r.top < middle && r.bottom > middle; });
  buddy.classList.toggle("on", $(".hero").getBoundingClientRect().bottom < innerHeight * .45);
  if (here && here !== place) { place = here; words.textContent = here[1]; if (innerWidth > 820) talk(); else words.classList.remove("on"); }
}
addEventListener("scroll", where, { passive: true }); addEventListener("resize", where);
go(0); where();
window.guide = { go, get step() { return step; }, get praised() { return praised; } };
}
