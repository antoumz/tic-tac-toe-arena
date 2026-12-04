const cells = document.querySelectorAll(".board button");
let currentPlayer = "X";
let gameActive = true;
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
cells.forEach((cell) => {
    cell.addEventListener("click", () => {
        if (!gameActive || cell.textContent !== "") {
            return;
        }
        cell.textContent = currentPlayer;
        const winner = checkWinner();
        if (winner !== null) {
            gameActive = false;
            console.log("Winner: " + winner);
            return;
        }

        if (checkDraw()) {
            gameActive = false;
            console.log("Draw!");
            return;
        }

        if (currentPlayer === "X") {
            currentPlayer = "O";
        }
        else {
            currentPlayer = "X";
        }
    });
});

function checkWinner() {
    for (const combination of winningCombinations) {
        const [a, b, c] = combination;
        const cellA = cells[a].textContent;
        const cellB = cells[b].textContent;
        const cellC = cells[c].textContent;

        if (cellA !== "" && cellA === cellB && cellA === cellC)
        {
            return cellA;
        }
    }
    return null;
}

function checkDraw() {
    for (const cell of cells) {
        if (cell.textContent === "") {
            return false;
        }
    }
    return true;
}