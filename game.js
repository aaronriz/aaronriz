const WINS = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // cols
  [0, 4, 8], [2, 4, 6],             // diagonals
];

let board = Array(9).fill(null);
let currentPlayer = 'X';
let gameOver = false;
let scores = { X: 0, O: 0, draw: 0 };

const cells = document.querySelectorAll('.cell');
const statusEl = document.getElementById('status');
const xScoreEl = document.getElementById('x-score');
const oScoreEl = document.getElementById('o-score');
const drawScoreEl = document.getElementById('draw-score');

cells.forEach(cell => cell.addEventListener('click', handleClick));
document.getElementById('new-game').addEventListener('click', resetBoard);
document.getElementById('reset-scores').addEventListener('click', resetScores);

function handleClick(e) {
  const idx = parseInt(e.target.dataset.index);
  if (gameOver || board[idx]) return;

  board[idx] = currentPlayer;
  renderCell(e.target, currentPlayer);

  const winLine = getWinner();
  if (winLine) {
    highlightWin(winLine);
    scores[currentPlayer]++;
    updateScoreboard();
    statusEl.textContent = `Player ${currentPlayer} wins! 🎉`;
    statusEl.className = 'status win';
    gameOver = true;
    return;
  }

  if (board.every(Boolean)) {
    scores.draw++;
    updateScoreboard();
    statusEl.textContent = "It's a draw!";
    statusEl.className = 'status draw';
    gameOver = true;
    return;
  }

  currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
  statusEl.textContent = `Player ${currentPlayer}'s turn`;
  statusEl.className = 'status';
}

function renderCell(cell, player) {
  cell.textContent = player;
  cell.classList.add(player.toLowerCase(), 'taken');
}

function getWinner() {
  return WINS.find(([a, b, c]) =>
    board[a] && board[a] === board[b] && board[a] === board[c]
  ) || null;
}

function highlightWin(line) {
  line.forEach(i => cells[i].classList.add('winning'));
}

function updateScoreboard() {
  xScoreEl.textContent = scores.X;
  oScoreEl.textContent = scores.O;
  drawScoreEl.textContent = scores.draw;
}

function resetBoard() {
  board = Array(9).fill(null);
  currentPlayer = 'X';
  gameOver = false;
  statusEl.textContent = "Player X's turn";
  statusEl.className = 'status';
  cells.forEach(cell => {
    cell.textContent = '';
    cell.className = 'cell';
  });
}

function resetScores() {
  scores = { X: 0, O: 0, draw: 0 };
  updateScoreboard();
  resetBoard();
}
