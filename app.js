const size = 4;
let grid = [];
let score = 0;

const boardEl = document.getElementById("board");
const scoreEl = document.getElementById("score");

function emptyCells() {
  const out = [];
  for (let r = 0; r < size; r++)
    for (let c = 0; c < size; c++)
      if (!grid[r][c]) out.push([r, c]);
  return out;
}

function spawn() {
  const cells = emptyCells();
  if (!cells.length) return;
  const [r, c] = cells[Math.floor(Math.random() * cells.length)];
  grid[r][c] = Math.random() < 0.9 ? 2 : 4;
}

function slide(line) {
  const nums = line.filter(Boolean);
  const merged = [];
  for (let i = 0; i < nums.length; i++) {
    if (nums[i] === nums[i + 1]) {
      merged.push(nums[i] * 2);
      score += nums[i] * 2;
      i++;
    } else merged.push(nums[i]);
  }
  while (merged.length < size) merged.push(0);
  return merged;
}

function move(dir) {
  const before = JSON.stringify(grid);
  if (dir === "left" || dir === "right") {
    for (let r = 0; r < size; r++) {
      let row = grid[r].slice();
      if (dir === "right") row.reverse();
      row = slide(row);
      if (dir === "right") row.reverse();
      grid[r] = row;
    }
  } else {
    for (let c = 0; c < size; c++) {
      let col = grid.map((row) => row[c]);
      if (dir === "down") col.reverse();
      col = slide(col);
      if (dir === "down") col.reverse();
      for (let r = 0; r < size; r++) grid[r][c] = col[r];
    }
  }
  if (JSON.stringify(grid) !== before) {
    spawn();
    render();
  }
}

function render() {
  boardEl.innerHTML = "";
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      const v = grid[r][c];
      const cell = document.createElement("div");
      cell.className = "cell" + (v ? ` v${v}` : "");
      cell.textContent = v || "";
      boardEl.appendChild(cell);
    }
  }
  scoreEl.textContent = score;
}

function reset() {
  grid = Array.from({ length: size }, () => Array(size).fill(0));
  score = 0;
  spawn();
  spawn();
  render();
}

const map = {
  ArrowLeft: "left", a: "left", A: "left",
  ArrowRight: "right", d: "right", D: "right",
  ArrowUp: "up", w: "up", W: "up",
  ArrowDown: "down", s: "down", S: "down",
};

window.addEventListener("keydown", (e) => {
  const dir = map[e.key];
  if (!dir) return;
  e.preventDefault();
  move(dir);
});

document.getElementById("restart").addEventListener("click", reset);
reset();
