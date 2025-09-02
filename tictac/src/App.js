import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Board from './components/Board';
import { calculateWinner, getBestMove } from './utils/gameLogic';
import { Smile, X, Circle } from 'lucide-react';

const App = () => {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [xIsNext, setXIsNext] = useState(true);
  const [winner, setWinner] = useState(null);
  const [gameOver, setGameOver] = useState(false);

  const humanPlayer = 'X';
  const aiPlayer = 'O';

  useEffect(() => {
    const currentWinner = calculateWinner(board);
    if (currentWinner) {
      setWinner(currentWinner);
      setGameOver(true);
    } else if (!board.includes(null)) {
      setGameOver(true);
    } else if (!xIsNext && !gameOver) {
      // AI's turn
      const timer = setTimeout(() => {
        const aiMove = getBestMove(board, aiPlayer);
        if (aiMove !== null) {
          handleClick(aiMove);
        }
      }, 500); // Small delay for AI move
      return () => clearTimeout(timer);
    }
  }, [board, xIsNext, gameOver]);

  const handleClick = (i) => {
    if (winner || board[i] || gameOver) {
      return;
    }

    const newBoard = [...board];
    newBoard[i] = xIsNext ? humanPlayer : aiPlayer;
    setBoard(newBoard);
    setXIsNext(!xIsNext);
  };

  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setXIsNext(true);
    setWinner(null);
    setGameOver(false);
  };

  const getStatus = () => {
    if (winner) {
      return winner === humanPlayer ? "¡Felicidades, ganaste! (¿Cómo lo hiciste?)" : "Jajaja perdiste, vuelve a intentarlo";
    } else if (!board.includes(null)) {
      return "¡Empate! (Casi me ganas, casi...)";
    } else {
      return `Siguiente jugador: ${xIsNext ? 'Tú (X)' : 'Yo (O)'}`;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-indigo-100 flex items-center justify-center p-4">
      <motion.div
        className="bg-white/80 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-gray-200/50 flex flex-col items-center"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, type: "spring", damping: 15, stiffness: 100 }}
      >
        <motion.h1
          className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-700 mb-6"
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
        >
          Tic-Tac-Toe: La Venganza de la IA
        </motion.h1>

        <Board squares={board} onClick={handleClick} />

        <motion.div
          className="mt-8 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <p className="text-xl font-semibold text-gray-700 mb-4">
            {getStatus()}
          </p>

          <AnimatePresence>
            {gameOver && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
              >
                {winner === aiPlayer && (
                  <motion.p
                    className="text-red-600 text-2xl font-bold mb-4"
                    initial={{ scale: 0.8 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 300, damping: 10 }}
                  >
                    Jajaja perdiste, vuelve a intentarlo
                  </motion.p>
                )}
                <motion.button
                  onClick={resetGame}
                  className="px-8 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-bold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2 mx-auto"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Smile className="w-6 h-6" />
                  Jugar de nuevo
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default App;