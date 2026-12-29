(() => {
  // Each route visits every cell once. An elbow has four orientations, a straight has two.
  const puzzles = [
    [
      [0, 1, 2, 5, 4, 3, 6, 7, 8],
      [0, 1, 1, 0, 1, 1, 0, 1, 0],
    ],
    [
      [0, 3, 6, 7, 4, 1, 2, 5, 8],
      [1, 0, 1, 1, 1, 0, 2, 1, 1],
    ],
    [
      [0, 1, 2, 5, 4, 3, 6, 7, 8],
      [1, 1, 2, 1, 0, 2, 1, 1, 1],
    ],
  ];
  const directions = ["up", "right", "down", "left"];
  const delta = [-3, 1, 3, -1];
  function makeBoard([route, offsets]) {
    const cells = [];
    route.forEach((at, i) => {
      const a = i === 0 ? 3 : delta.indexOf(route[i - 1] - at);
      const b = i === 8 ? 1 : delta.indexOf(route[i + 1] - at);
      const straight = Math.abs(a - b) === 2;
      const rotation = straight ? a % 2 : (a + 1) % 4 === b ? a : b;
      cells[at] = { straight, turn: rotation - offsets[at] };
    });
    return cells;
  }
  function exits(cell) {
    const first = ((cell.turn % 4) + 4) % 4;
    return [first, (first + (cell.straight ? 2 : 1)) % 4];
  }
  function trace(board) {
    const connected = new Set();
    let at = 0,
      from = 3;
    while (board[at] && !connected.has(at)) {
      const pair = exits(board[at]);
      if (!pair.includes(from)) break;
      connected.add(at);
      const to = pair.find((dir) => dir !== from);
      if (at === 8 && to === 1) return { connected, won: connected.size === 9 };
      if ((to === 1 && at % 3 === 2) || (to === 3 && at % 3 === 0)) break;
      at += delta[to];
      from = (to + 2) % 4;
    }
    return { connected, won: false };
  }
  if (typeof document === "undefined") return { puzzles, makeBoard, trace };
  const panel = document.querySelector(".challenge");
  const tiles = [...panel.querySelectorAll("[data-tile]")];
  const status = panel.querySelector(".puzzle-state");
  let level = 0,
    board,
    moves,
    won;
  const records = [];
  function paint() {
    const result = trace(board);
    won = result.won;
    panel.classList.toggle("solved", won);
    tiles.forEach((tile, i) => {
      const cell = board[i];
      tile.classList.toggle("powered", result.connected.has(i));
      tile.setAttribute("aria-disabled", String(won));
      tile.setAttribute(
        "aria-label",
        `Row ${1 + Math.floor(i / 3)}, column ${1 + (i % 3)}, ${exits(cell)
          .map((d) => directions[d])
          .join(" and ")}${result.connected.has(i) ? ", connected" : ""}`,
      );
      tile.querySelector("svg").style.transform =
        `rotate(${90 * cell.turn}deg)`;
    });
    if (won) records[level] = Math.min(records[level] ?? Infinity, moves);
    status.textContent =
      (won ? "Connected! " : "") +
      moves +
      (moves === 1 ? " turn" : " turns") +
      (records[level] ? " · Best " + records[level] : "");
  }
  function start() {
    board = makeBoard(puzzles[level]);
    moves = 0;
    panel.querySelector("[data-level]").textContent =
      `${level + 1} of ${puzzles.length}`;
    tiles.forEach((tile, i) =>
      tile
        .querySelector("path")
        .setAttribute(
          "d",
          board[i].straight ? "M32 0V64" : "M32 0V16Q32 32 48 32H64",
        ),
    );
    paint();
  }
  tiles.forEach((tile, i) => {
    // Keep the whole puzzle one Tab stop so readers can skip it.
    tile.tabIndex = i === 0 ? 0 : -1;
    tile.onfocus = () => {
      tiles.forEach((other) => {
        other.tabIndex = other === tile ? 0 : -1;
      });
    };
    tile.onclick = () => {
      if (!won) {
        board[i].turn++;
        moves++;
        paint();
      }
    };
    tile.onkeydown = (e) => {
      const d = ["ArrowUp", "ArrowRight", "ArrowDown", "ArrowLeft"].indexOf(
        e.key,
      );
      if (d < 0) return;
      e.preventDefault();
      if ((d === 1 && i % 3 === 2) || (d === 3 && i % 3 === 0)) return;
      tiles[i + delta[d]]?.focus();
    };
  });
  panel.querySelector("[data-reset]").onclick = start;
  panel.querySelector("[data-next]").onclick = () => {
    level = (level + 1) % puzzles.length;
    start();
  };
  start();
  panel.hidden = false;
})();
