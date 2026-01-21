const board = [
    ['r', 'n', 'b', 'q', 'k', 'b', 'n', 'r'],
    ['p', 'p', 'p', 'p', 'p', 'p', 'p', 'p'],
    ['', '', '', '', '', '', '', ''],
    ['', '', '', '', '', '', '', ''],
    ['', '', '', '', '', '', '', ''],
    ['', '', '', '', '', '', '', ''],
    ['P', 'P', 'P', 'P', 'P', 'P', 'P', 'P'],
    ['R', 'N', 'B', 'Q', 'K', 'B', 'N', 'R']
];

const chessBoardElement = document.getElementById('chessBoard');
let selectedPiece = null;
let selectedPiecePosition = null;
let isWhiteTurn = true; // Keep track of whose turn it is

// Function to create the chessboard
function createChessBoard() {
    for (let row = 0; row < 8; row++) {
        for (let col = 0; col < 8; col++) {
            const square = document.createElement('div');
            square.classList.add('square');
            square.classList.add((row + col) % 2 === 0 ? 'light' : 'dark');

            const piece = board[row][col];
            if (piece) {
                square.textContent = piece;
            }

            square.addEventListener('click', () => handleMove(row, col, square));
            chessBoardElement.appendChild(square);
        }
    }
}

// Function to handle piece movement
function handleMove(row, col, square) {
    const piece = board[row][col];

    if (selectedPiece) {
        // If a piece is already selected, try to move it to the new position
        if (isValidMove(selectedPiece, selectedPiecePosition, { row, col })) {
            board[row][col] = selectedPiece;
            board[selectedPiecePosition.row][selectedPiecePosition.col] = '';
            isWhiteTurn = !isWhiteTurn; // Change turn after a valid move
        }

        selectedPiece = null;
        selectedPiecePosition = null;
        refreshBoard();
    } else if (piece && ((isWhiteTurn && piece === piece.toUpperCase()) || (!isWhiteTurn && piece === piece.toLowerCase()))) {
        // Select the piece only if it matches the current player's turn
        selectedPiece = piece;
        selectedPiecePosition = { row, col };
        square.classList.add('selected');
    }
}

// Function to validate if a move is legal
function isValidMove(piece, fromPos, toPos) {
    const rowDiff = toPos.row - fromPos.row;
    const colDiff = toPos.col - fromPos.col;
    const targetSquare = board[toPos.row][toPos.col];

    switch (piece.toLowerCase()) {
        case 'p': // Pawn
            const direction = piece === 'P' ? -1 : 1;
            if (colDiff === 0 && rowDiff === direction && !targetSquare) return true;
            if (colDiff === 0 && rowDiff === 2 * direction && fromPos.row === (piece === 'P' ? 6 : 1) && !targetSquare) return true;
            if (Math.abs(colDiff) === 1 && rowDiff === direction && targetSquare && targetSquare !== '') return true;
            break;
        case 'r': // Rook
            if ((rowDiff === 0 || colDiff === 0) && isPathClear(fromPos, toPos)) return true;
            break;
        case 'n': // Knight
            if ((Math.abs(rowDiff) === 2 && Math.abs(colDiff) === 1) || (Math.abs(rowDiff) === 1 && Math.abs(colDiff) === 2)) return true;
            break;
        case 'b': // Bishop
            if (Math.abs(rowDiff) === Math.abs(colDiff) && isPathClear(fromPos, toPos)) return true;
            break;
        case 'q': // Queen
            if ((Math.abs(rowDiff) === Math.abs(colDiff) || rowDiff === 0 || colDiff === 0) && isPathClear(fromPos, toPos)) return true;
            break;
        case 'k': // King
            if (Math.abs(rowDiff) <= 1 && Math.abs(colDiff) <= 1) return true;
            break;
    }

    return false; // Return false if none of the conditions are met
}

// Function to check if the path is clear for rooks, bishops, and queens
function isPathClear(fromPos, toPos) {
    const rowDirection = Math.sign(toPos.row - fromPos.row);
    const colDirection = Math.sign(toPos.col - fromPos.col);

    let currentRow = fromPos.row + rowDirection;
    let currentCol = fromPos.col + colDirection;

    while (currentRow !== toPos.row || currentCol !== toPos.col) {
        if (board[currentRow][currentCol] !== '') {
            return false; // If a piece is blocking the path, return false
        }
        currentRow += rowDirection;
        currentCol += colDirection;
    }

    return true; // The path is clear
}

// Function to refresh the chessboard display
function refreshBoard() {
    chessBoardElement.innerHTML = '';
    createChessBoard();
}

// Initialize the chessboard
createChessBoard();