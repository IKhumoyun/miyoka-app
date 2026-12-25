// The pet in the closed notch: it walks up and down beside the camera and finds something to do. When the pointer comes, it hides.
{
const { $, S, st } = D, WIDE = 22.4, still = matchMedia("(prefers-reduced-motion:reduce)");
const box = document.createElement("div"); box.id = "walk"; box.setAttribute("aria-hidden", "true");
box.innerHTML = '<canvas class="cat" data-pose="stand"></canvas><i class="ball" hidden></i><i class="fly" hidden></i><b hidden>♥</b><s></s>'; $("#notch").prepend(box);
const cat = box.children[0], ball = box.children[1], fly = box.children[2], heart = box.children[3];
let x = 20, face = 1, y = 0, act = null, script = [], loved = 0, before = "";

const between = (a, b) => a + Math.random() * (b - a);
// The camera takes the middle: the pet walks behind it, unseen, and never stops there.
const CAMERA = 140, width = 270, INNER = [width / 2 - CAMERA / 2 - WIDE - 2, width / 2 + CAMERA / 2 + 2]; // where the two sides end at the camera
// From the left edge, or what lies there, to the clock or the bars on the right.
const room = () => { const right = width - WIDE - 6 - (st.timer.on || st.watch.on ? 50 : st.music.on ? 22 : 0); return [S.whenPaused ? 34 : 6, right < INNER[1] ? INNER[0] : right]; }; // beside a clock the right side has no room
const go = (to, speed = 28) => ({ k: "go", to, speed }), be = (pose, time, more) => ({ k: "be", pose, time, ...more });
const side = right => { const [a, b] = room(); return right && b >= INNER[1] ? [INNER[1], b] : [a, INNER[0]]; };
const isRight = () => x + WIDE / 2 > width / 2;
const spot = (right = Math.random() < .5) => between(...side(right)), far = () => spot(!isRight());

/* What it may be up to. Each is a few steps, played one after the other. */
const IDEAS = {
  stroll: () => [go(far()), be("stand", between(.8, 2)), go(far()), be("stand", 1)],
  look: () => [go(spot()), be("stand", 1.1), be("stand", 1.1, { turn: 1 }), be("stand", .9, { turn: 1 })],
  nap: () => [go(spot(isRight()), 18), be("stand", .8), be("sleep", between(4, 6)), be("alert", .6), be("stand", .6)],
  dash: () => { const [a, b] = room(); return [be("duck", .5), go(b, 120), go(a, 120), go(spot(true), 110), be("pant", 2.2)]; },
  // Out on one side, in again on the other.
  round: () => { const right = face > 0; return [go(right ? width + 12 : -34, 40), be("stand", .9, { jump: right ? -34 : width + 12 }), go(spot(!right), 40), be("alert", .7)]; },
  ball: () => { const [a, b] = room(), from = x < (a + b) / 2 ? a : b, to = from === a ? b : a; return [go(from), be("duck", .6, { turnTo: to, ball: to }), { k: "chase" }, be("alert", .8, { love: 1 }), be("stand", 1)]; },
  hunt: () => [be("stand", .4), { k: "hunt", time: between(3.5, 5) }, be("alert", .8, { love: 1 }), be("stand", 1.2)],
};
let bag = [];
const next = () => {
  if (st.timer.on || st.watch.on) return [go(far(), 58)]; // while you focus, it runs along
  if (st.music.on && Math.random() < .5) return [go(spot(isRight())), be("nod", between(3, 5))];
  // Every idea once before one comes again.
  if (!bag.length) bag = Object.keys(IDEAS).sort(() => Math.random() - .5);
  return IDEAS[bag.pop()]();
};
let rolling = null, insect = null;
const FLIES = { light: "#ffb02e", dark: "#d8ff6a", snow: "#ffffff" }; // a butterfly, a firefly, a snowflake
const begin = a => {
  a.left = a.time;
  if (a.turn) face = -face; if (a.turnTo !== undefined) face = Math.sign(a.turnTo - x) || 1; if (a.jump !== undefined) x = a.jump;
  if (a.ball !== undefined) rolling = { x: x + WIDE / 2, to: a.ball + WIDE / 2, v: 0 };
  if (a.love) loved = 1;
  if (a.k === "hunt") { const [l, r] = side(isRight()); insect = { l: l + 4, r: r + 18, t: between(0, 9), x: (l + r) / 2, y: 6 }; }
};
D.stir = (pose, seconds = 2.5) => { rolling = insect = null; script = []; act = be(pose, seconds); begin(act); };
D.play = idea => { rolling = insect = null; act = null; script = IDEAS[idea](); };

D.walk = dt => {
  box.hidden = !S.beside || !D.company() || D.isOpen(); if (box.hidden) return;
  let pose = "stand", up = 0;
  if (still.matches) x = side(false)[1];
  else {
    if (!act) { if (!script.length) script = next(); act = script.shift(); begin(act); }
    const to = (goal, speed) => { const d = goal - x, hidden = Math.abs(x + WIDE / 2 - width / 2) < (CAMERA - WIDE) / 2, step = speed * dt * (hidden ? 2 : 1); // it hurries where nobody sees it
      if (Math.abs(d) > .5) face = Math.sign(d); x += Math.sign(d) * Math.min(Math.abs(d), step); return Math.abs(goal - x) < .5; };
    if (act.k === "go") { pose = "run"; if (to(act.to, act.speed)) act = null; }
    else if (act.k === "be") { pose = act.pose; if (pose === "alert") up = Math.abs(Math.sin((act.time - act.left) * 9)) * 3; if ((act.left -= dt) <= 0) act = null; }
    else if (act.k === "chase") { pose = "run"; const goal = rolling.x - WIDE / 2; to(goal, 74); if (Math.abs(rolling.to - rolling.x) < 1 && Math.abs(goal - x) < 9) { rolling = null; act = null; } }
    else if (act.k === "hunt") { act.left -= dt; const goal = insect.x - WIDE / 2; pose = Math.abs(goal - x) > 3 ? "run" : "stand"; to(goal, 46); if (act.left < .35) { pose = "alert"; up = Math.sin(Math.max(0, .35 - act.left) / .35 * 3.14) * 8; } if (act.left <= 0) { insect = null; act = null; } }
  }
  y += (up - y) * Math.min(1, dt * 22);
  cat.dataset.pose = pose; cat.style.transform = `translate(${x.toFixed(1)}px,${(-y).toFixed(1)}px) scaleX(${face})`;
  if (rolling) { const d = rolling.to - rolling.x; rolling.x += Math.sign(d) * Math.min(Math.abs(d), dt * (30 + Math.abs(d) * .9)); ball.style.transform = `translateX(${rolling.x}px) rotate(${rolling.x * 14}deg)`; }
  ball.hidden = !rolling;
  if (insect) { insect.t += dt; const mid = (insect.l + insect.r) / 2, half = (insect.r - insect.l) / 2; insect.x = mid + Math.sin(insect.t * .8) * half * .8; insect.y = 6 + Math.sin(insect.t * 5) * 3; fly.style.transform = `translate(${insect.x}px,${insect.y}px)`; fly.style.background = FLIES[window.MODE?.now] || FLIES.light; }
  fly.hidden = !insect;
  if (loved > 0) { loved -= dt; heart.style.transform = `translate(${x + (face > 0 ? -4 : WIDE - 3)}px,${loved * 9}px)`; heart.style.opacity = Math.min(1, loved * 2); }
  heart.hidden = loved <= 0;
};
}
