const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const restartBtn = document.getElementById("restart");
const resetBtn = document.getElementById("reset");

let currentPlayer = "X";
let board = ["", "", "", "", "", "", "", "", ""];
let gameActive = true;

let scoreX = 0;
let scoreO = 0;
let scoreDraw = 0;

// All possible winning combinations
const winningCombinations = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

// Add click events to all cells
cells.forEach(cell => {
    cell.addEventListener("click", handleClick);
});

// Handle player moves
function handleClick(event) {
    const cell = event.currentTarget;
    const index = Number(cell.dataset.index);

    // Prevent invalid moves
    if (board[index] !== "" || !gameActive) {
        return;
    }

    board[index] = currentPlayer;
    cell.textContent = currentPlayer;
    cell.classList.add(currentPlayer.toLowerCase());

    checkWinner();
}

// Check winner or draw
function checkWinner() {

    for (let combination of winningCombinations) {

        const [a, b, c] = combination;

        if (
            board[a] !== "" &&
            board[a] === board[b] &&
            board[a] === board[c]
        ) {
            statusText.textContent =
                `Player ${currentPlayer} Wins!`;

            statusText.style.color = "#4ade80";
            gameActive = false;

            // Highlight winning cells
            combination.forEach(index => {
                cells[index].classList.add("winner");
            });

            // Update winner score
            if (currentPlayer === "X") {
                scoreX++;
            } else {
                scoreO++;
            }

            updateScore();
            return;
        }
    }

    // Check for draw
    if (!board.includes("")) {
        statusText.textContent = "It's a Draw!";
        statusText.style.color = "#fbbf24";

        gameActive = false;
        scoreDraw++;

        updateScore();
        return;
    }

    // Switch player
    currentPlayer = currentPlayer === "X" ? "O" : "X";

    statusText.textContent =
        `Player ${currentPlayer}'s turn`;

    statusText.style.color =
        currentPlayer === "X" ? "#38bdf8" : "#f472b6";
}

// Update scoreboard
function updateScore() {
    document.getElementById("scoreX").textContent = scoreX;
    document.getElementById("scoreO").textContent = scoreO;
    document.getElementById("scoreDraw").textContent = scoreDraw;
}

// Restart current game
function restartGame() {
    board = ["", "", "", "", "", "", "", "", ""];
    currentPlayer = "X";
    gameActive = true;

    cells.forEach(cell => {
        cell.textContent = "";
        cell.classList.remove("x", "o", "winner");
    });

    statusText.textContent = "Player X's turn";
    statusText.style.color = "#38bdf8";
}

// Reset all scores
function resetScore() {
    scoreX = 0;
    scoreO = 0;
    scoreDraw = 0;

    updateScore();
    restartGame();
}

restartBtn.addEventListener("click", restartGame);
resetBtn.addEventListener("click", resetScore);