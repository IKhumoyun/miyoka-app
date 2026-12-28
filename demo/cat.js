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
const ALL = { L: "#fff1dc", E: "#1b1b1b", P: "#f07c8c", R: "#e5484d" }, PACE = { run: 160, alert: 280, stand: 600, sleep: 1000, nod: 400, pant: 280 };
const WEAR = { cap: [".CCC.", "CCCCCC"], crown: ["G.G.G", "GGGGG"], santa: [".RRR.", "WRRRR", "WWWWW"] }, CLOTH = { C: "#3e7be0", G: "#ffc83d", R: "#e5484d", W: "#f4f7ff", K: "#4c8df6", k: "#f4f7ff" };
const HEAD = { cat: [6, 10, 1, 10], dog: [5, 8, 0, 9], dino: [5, 7, 0, 9] }, NECK = { cat: [9, 6], dog: [8, 5], dino: [6, 5] }; // rows of the head, its first column, a hat's lowest row and column
D.WEAR = WEAR; D.CLOTH = CLOTH;
// What the visitor's own pet has on: in December its hat, whatever else it wears.
D.outfit = () => { const w = D.S.wears ? [D.S.wears] : []; if (D.S.theme === "snowy" && !w.includes("scarf")) w.unshift("scarf"); if (D.st?.music.on) return [...w.filter(x => x === "scarf"), "headphones"]; return D.S.season && new Date().getMonth() === 11 ? [...w.filter(x => x === "scarf"), "santa"] : w; };
// Headphones: the band over the head, the cup over the ear, and a note while it nods along.
const BAND = { cat: [[10, 0], [11, -1], [12, -1], [13, -1], [14, 0], [9, 1], [15, 1]], dog: [[8, 0], [9, -1], [10, -1], [11, -1], [12, -1], [13, 0]], dino: [[7, 0], [8, -1], [9, -1], [10, -1], [11, -1]] }, CUP = { cat: [9, 2], dog: [8, 1], dino: [6, 1] };
const phones = (pet, pose, second, top) => {
  const [cx, cy] = CUP[pet], dots = BAND[pet].map(([x, y]) => [x, top + y, "#f4f7ff"]);
  for (let y = 0; y < 3; y++) dots.push([cx, top + cy + y, "#b06cf0"], [cx + 1, top + cy + y, y === 1 ? "#3e7be0" : "#b06cf0"]);
  if (pet === "cat") for (let y = 2; y < 5; y++) dots.push([15, top + y, "#b06cf0"]);
  if (pose === "nod") { const x = second ? 4 : 3, y = second ? 0 : 1; for (const [a, b] of [[1, 0], [1, 1], [1, 2], [2, 0], [2, 1], [0, 3], [1, 3]]) dots.push([x + a, y + b, "#ffc83d"]); }
  return dots;
};
D.dress = (pet, pose, second, pieces) => {
  const top = 15 - (second ? { run: 1, alert: 2 }[pose] || 0 : 0) - 11 - (pose === "sleep" ? 0 : 2), dip = pose === "nod" && second ? 1 : 0, [, , y0, x0] = HEAD[pet];
  return pieces.flatMap(p => { if (p === "headphones") return pose === "sleep" || pose === "duck" ? [] : phones(pet, pose, second, top + dip); if (p === "scarf") { const [x, y] = NECK[pet]; return [..."KKkKK"].map((c, i) => [x + i, top + y, CLOTH[c]]).concat([..."KkK"].map((c, i) => [x, top + y + 1 + i, CLOTH[c]])); } const rows = WEAR[p]; return rows.flatMap((r, y) => [...r].flatMap((c, x) => c === "." ? [] : [[x0 + x, top + dip + y0 - rows.length + 1 + y, CLOTH[c]]])); });
};
const LOW = { cat: ["..........B...B.", "..........BB.BB.", "B.........BBBBB.", "BBBBBBBBBBBEBEB.", ".BSBBSBBSBBLPLB.", ".BSBBSBBSBLLLLL.", ".BBLLLLLLBBB...."], dog: [".........BBBBB..", "........SBBBBB..", "B.......SSBEBBB.", "BBBBBBBBSSBBBBBP", ".BBSSSBBSSLLLLL.", ".BSSSSBBBRRRR...", ".BBLLLLLLBBB...."], dino: ["........BBBBBBB.", ".......SBEBBBBBB", "B......BBBBBBBBB", "BB..SBBSBBBBB...", "BBBBBBBBBBBBB...", ".BBBBBBBLL.B....", "..BBBBBBL......."] }; // bent under something that flies
const still = matchMedia("(prefers-reduced-motion:reduce)");
D.grid = (pet, pose, second) => {
  const legs = pet === "dino" ? TWO : FOUR;
  let body = UPPER[pet], lift = 0;
  if (pose === "run") { body = [...body, ...legs[second ? "gathered" : "apart"]]; lift = second ? 1 : 0; }
  if (pose === "stand") body = [...body.map((row, y) => second && y >= 2 && y <= 4 ? ".." + row.slice(2) : row), ...legs.together];
  if (pose === "nod" || pose === "pant") body = [...body, ...legs.together];
  if (pose === "nod" && second) { const [n, x] = HEAD[pet], b = body.map(r => [...r]); for (let y = n - 1; y >= 0; y--) for (let i = x; i < 16; i++) { if (b[y][i] !== ".") b[y + 1][i] = b[y][i]; b[y][i] = "."; } body = b.map(r => r.join("")); }
  if (pose === "duck") body = [...LOW[pet], (pet === "dino" ? ["....BB.BB.......", "....BB..BB......"] : [".BB.BB..BB.BB...", "..BB..BB..BB...."])[+second]];
  if (pose === "sleep") body = body.map(row => row.replaceAll("E", "S"));
  if (pose === "alert") { body = [...body, ...legs[second ? "gathered" : "together"]]; lift = second ? 2 : 0; }
  const dots = [];
  body.forEach((row, y) => [...row].forEach((c, x) => { if (c !== ".") dots.push([x, 15 - lift - body.length + y, COAT[pet][c] || ALL[c]]); }));
  if (pose === "sleep") { const y = second ? 2 : 4; for (let x = 3; x <= 6; x++) dots.push([x, y, "Z"], [x, y + 3, "Z"]); dots.push([5, y + 1, "Z"], [4, y + 2, "Z"]); }
  if (pose === "pant") { const y = 2 + (pet === "dino" ? 4 : 5); dots.push([13, y, "#f0708a"]); if (second) dots.push([13, y + 1, "#f0708a"]); }
  if (pose === "alert") for (const y of [0, 1, 2, 4]) dots.push([4, y, "!"]);
  return dots;
};
D.beat = pose => !still.matches && Math.floor(performance.now() / PACE[pose]) % 2 === 1;
D.paintCats = () => document.querySelectorAll("canvas.cat").forEach(canvas => {
  const { pose = "stand", pet = D.S?.pet || "cat", ink = "#f2f2f0" } = canvas.dataset, second = !("still" in canvas.dataset) && D.beat(pose), own = !canvas.dataset.pet, pieces = own && D.S ? D.outfit() : [], over = own ? 2 : 0, key = pet + pose + second + pieces;
  if (canvas.dataset.key === key) return;
  canvas.dataset.key = key; canvas.width = 16; canvas.height = 15 + over;
  const c = canvas.getContext("2d");
  for (const [x, y, colour] of [...D.grid(pet, pose, second), ...(own ? D.dress(pet, pose, second, pieces) : [])]) { c.fillStyle = colour.length === 1 ? ink : colour; c.fillRect(x, y + over, 1, 1); }
});
// The pet where it is only company: everywhere, unless Settings keep it in its own tab or hide it. Two rows over its head are for hats.
D.company = () => D.S.show.pet && D.S.petAt === "everywhere";
D.friend = (pose, scale, more = "") => D.company() ? `<canvas class="cat" data-pose="${pose}" ${more} style="width:${16 * scale}px;height:${17 * scale}px;margin-top:${-2 * scale}px"></canvas>` : "";
}
