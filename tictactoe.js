document.addEventListener('DOMContentLoaded', () => {
    const board = document.getElementById('board');
    const cells = document.querySelectorAll('.cell');
    const status = document.getElementById('status');


    let currentPlayer = 'X';
    let gameActive = true;
    let gameState = Array(9).fill('');


    const winningCombos = [
        [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
        [0, 3, 6], [1, 4, 7], [2, 5, 8], // cols
        [0, 4, 8], [2, 4, 6] // diagonals
    ];


    function checkWin() {
        for (let combo of winningCombos) {
            const [a, b, c] = combo;
            if (gameState[a] && gameState[a] === gameState[b] && gameState[a] === gameState[c]) {
                gameActive = false;
                status.textContent = `🎉 Player ${currentPlayer} wins!`;
                return true;
            }
        }
        if (!gameState.includes('')) {
            gameActive = false;
            status.textContent = "It's a draw!";
            return true;
        }
        return false;
    }


    function handleClick(e) {
        const cell = e.target;
        const index = Number(cell.getAttribute('data-index'));


        if (!gameActive || gameState[index] !== '') return;


        gameState[index] = currentPlayer;
        cell.textContent = currentPlayer;


        if (checkWin()) return;


        currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
        status.textContent = `Player ${currentPlayer}'s turn`;
    }


    cells.forEach(cell => cell.addEventListener('click', handleClick));
    status.textContent = `Player ${currentPlayer}'s turn`;
    const originalCheckWin = checkWin;

    function resetGame() {
        gameState = Array(9).fill('');
        cells.forEach(c => c.textContent = '');
        currentPlayer = 'X';
        gameActive = true;
        status.textContent = `Player ${currentPlayer}'s turn`;
    }

    checkWin = function () {
        const ended = originalCheckWin();
        if (ended) setTimeout(resetGame, 2000); // reset 2s after game over
        return ended;
    };
});

