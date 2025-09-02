import React from 'react';
import { motion } from 'framer-motion';

const Square = ({ value, onClick }) => {
  return (
    <motion.button
      className="w-24 h-24 bg-white border-2 border-gray-300 text-5xl font-bold flex items-center justify-center rounded-lg shadow-md"
      onClick={onClick}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: "spring", stiffness: 260, damping: 20 }}
    >
      {value === 'X' && (
        <motion.span
          className="text-blue-600"
          initial={{ rotate: -90, opacity: 0 }}
          animate={{ rotate: 0, opacity: 1 }}
          transition={{ duration: 0.3 }}
        >
          X
        </motion.span>
      )}
      {value === 'O' && (
        <motion.span
          className="text-red-600"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.3 }}
        >
          O
        </motion.span>
      )}
    </motion.button>
  );
};

const Board = ({ squares, onClick }) => {
  return (
    <motion.div
      className="grid grid-cols-3 gap-4 p-4 bg-gray-100 rounded-xl shadow-inner"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
    >
      {squares.map((square, i) => (
        <Square key={i} value={square} onClick={() => onClick(i)} />
      ))}
    </motion.div>
  );
};

export default Board;