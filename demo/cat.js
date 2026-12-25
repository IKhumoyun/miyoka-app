// The pets, pixel for pixel as in the app (Pet.swift). Any <canvas class="cat" data-pose="stand"> moves by itself.
{
const UPPER = {
  cat: ["..........B...B.", "..........BB.BB.", "B.........BBBBB.", "BB........BEBEB.", ".B........BLPLB.", ".B........LLLLL.", ".BBBBBBBBBBBBB..", ".BBSBBSBBSBBB...", "..BSBBSBBSBBB...", "..BBBBBBBBBBB...", "..BBLLLLLLBBB..."],
  dog: [".........BBBBB..", "........SBBBBB..", "B.......SSBEBBB.", "BB......SSBBBBBP", ".B......SSLLLLL.", ".B.......RRRR...", ".BBBBBBBBBBBB...", "..BBSSSBBBBBB...", "..BSSSSBBBBBB...", "..BBSSBBBBBBB...", "..BBLLLLLLBBB..."],
  dino: ["........BBBBBBB.", ".......SBEBBBBBB", "........BBBBBBBB", ".......SBBBB....", "B.......BBBBBB..", "B.....SBBBB.....", "BB..SBBBBBBB....", "BBBBBBBBLL.B....", ".BBBBBBBLL......", "..BBBBBBLL......", "...BBBBBL......."],
};
const FOUR = { together: ["..BB.BB..BB.BB..", "..BB.BB..BB.BB.."], apart: ["..BB.BB..BB.BB..", ".BB...B..B...BB."], gathered: ["...BBB....BBB...", "....BB.....BB..."] };
const TWO = { together: ["....BB.BB.......", "....BBB.BBB....."], apart: ["....BB..BB......", "....BBB........."], gathered: ["....BB..B.......", "........BBB....."] };
const COAT = { cat: { B: "#f2a154", S: "#c8743a" }, dog: { B: "#c98b5a", S: "#8a5636", P: "#5b4036" }, dino: { B: "#6cc24a", S: "#3f8f33", L: "#d6efa0" } };
const ALL = { L: "#fff1dc", E: "#1b1b1b", P: "#f07c8c", R: "#e5484d" }, PACE = { run: 160, alert: 280, stand: 600, sleep: 1000 };
const still = matchMedia("(prefers-reduced-motion:reduce)");
D.grid = (pet, pose, second) => {
  const legs = pet === "dino" ? TWO : FOUR;
  let body = UPPER[pet], lift = 0;
  if (pose === "run") { body = [...body, ...legs[second ? "gathered" : "apart"]]; lift = second ? 1 : 0; }
  if (pose === "stand") body = [...body.map((row, y) => second && y >= 2 && y <= 4 ? ".." + row.slice(2) : row), ...legs.together];
  if (pose === "sleep") body = body.map(row => row.replaceAll("E", "S"));
  if (pose === "alert") { body = [...body, ...legs[second ? "gathered" : "together"]]; lift = second ? 2 : 0; }
  const dots = [];
  body.forEach((row, y) => [...row].forEach((c, x) => { if (c !== ".") dots.push([x, 15 - lift - body.length + y, COAT[pet][c] || ALL[c]]); }));
  if (pose === "sleep") { const y = second ? 2 : 4; for (let x = 3; x <= 6; x++) dots.push([x, y, "Z"], [x, y + 3, "Z"]); dots.push([5, y + 1, "Z"], [4, y + 2, "Z"]); }
  if (pose === "alert") for (const y of [0, 1, 2, 4]) dots.push([4, y, "!"]);
  return dots;
};
D.beat = pose => !still.matches && Math.floor(performance.now() / PACE[pose]) % 2 === 1;
D.paintCats = () => document.querySelectorAll("canvas.cat").forEach(canvas => {
  const { pose = "stand", pet = D.S?.pet || "cat", ink = "#f2f2f0" } = canvas.dataset, second = D.beat(pose), key = pet + pose + second;
  if (canvas.dataset.key === key) return;
  canvas.dataset.key = key; canvas.width = 16; canvas.height = 15;
  const c = canvas.getContext("2d");
  for (const [x, y, colour] of D.grid(pet, pose, second)) { c.fillStyle = colour.length === 1 ? ink : colour; c.fillRect(x, y, 1, 1); }
});
}
