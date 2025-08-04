 // script.js
"use strict";

const boardEl = document.querySelector(".board");
const statusEl = document.getElementById("status");
const resetBtn  = document.getElementById("reset");

let cells, currentPlayer, gameActive;

const WINNERS = [
  [0,1,2], [3,4,5], [6,7,8],   // rows
  [0,3,6], [1,4,7], [2,5,8],   // columns
  [0,4,8], [2,4,6]             // diagonals
];

function resetGame() {
  boardEl.innerHTML = "";
  cells = [];
  currentPlayer = "X";
  gameActive = true;
  statusEl.textContent = `Player ${currentPlayer}'s turn`;

  for (let i = 0; i < 9; i++) {
    const cell = document.createElement("div");
    cell.classList.add("cell");
    cell.dataset.index = i;
    cell.addEventListener("click", onCellClick);
    boardEl.appendChild(cell);
    cells.push(cell);
  }
}

function onCellClick(e) {
  const cell = e.target;
  if (!gameActive || cell.textContent) return;

  cell.textContent = currentPlayer;
  if (isWinner()) {
    statusEl.textContent = `Player ${currentPlayer} wins!`;
    gameActive = false;
  } else if (isDraw()) {
    statusEl.textContent = "It's a draw!";
    gameActive = false;
  } else {
    currentPlayer = currentPlayer === "X" ? "O" : "X";
    statusEl.textContent = `Player ${currentPlayer}'s turn`;
  }
}

function isWinner() {
  return WINNERS.some(combination =>
    combination.every(idx => cells[idx].textContent === currentPlayer)
  );
}

function isDraw() {
  return cells.every(cell => cell.textContent !== "");
}

resetBtn.addEventListener("click", resetGame);
resetGame();
