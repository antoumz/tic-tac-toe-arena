const cells = document.querySelectorAll(".board button");
let currentPlayer = "X";
cells.forEach((cell) => {
    cell.addEventListener("click", () => {
        if (cell.textContent !== "") {
            return;
        }
        cell.textContent = currentPlayer;
        if (currentPlayer === "X") {
            currentPlayer = "O";
        }
        else {
            currentPlayer = "X";
        }
    });
});