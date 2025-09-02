export const calculateWinner = (squares) => {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];
  for (let i = 0; i < lines.length; i++) {
    const [a, b, c] = lines[i];
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return squares[a];
    }
  }
  return null;
};

export const getBestMove = (board, player) => {
  const opponent = player === 'X' ? 'O' : 'X';

  const minimax = (currentBoard, currentPlayer) => {
    const winner = calculateWinner(currentBoard);
    if (winner === player) return { score: 10 };
    if (winner === opponent) return { score: -10 };
    if (!currentBoard.includes(null)) return { score: 0 };

    const availableMoves = currentBoard.map((val, idx) => val === null ? idx : null).filter(val => val !== null);

    let bestScore = currentPlayer === player ? -Infinity : Infinity;
    let bestMove = null;

    for (const move of availableMoves) {
      const newBoard = [...currentBoard];
      newBoard[move] = currentPlayer;
      const score = minimax(newBoard, currentPlayer === player ? opponent : player).score;

      if (currentPlayer === player) {
        if (score > bestScore) {
          bestScore = score;
          bestMove = move;
        }
      } else {
        if (score < bestScore) {
          bestScore = score;
          bestMove = move;
        }
      }
    }
    return { score: bestScore, move: bestMove };
  };

  return minimax(board, player).move;
};