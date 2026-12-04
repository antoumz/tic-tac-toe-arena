const cells = document.querySelectorAll(".board button");
cells.forEach((cell) => {
    cell.addEventListener("click", () => {
        cell.textContent = "X";
    });
});