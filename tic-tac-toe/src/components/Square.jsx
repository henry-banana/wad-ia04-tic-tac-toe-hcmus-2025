// src/components/Square.jsx
import React from 'react';

function Square({ value, onSquareClick, isWinning }) {
  const winningClass = isWinning ? 'bg-green-400 text-white' : 'bg-white';
  return (
    <button
      className={`w-20 h-20 border-2 border-gray-400 text-3xl font-bold leading-9 text-center transition-all duration-300 hover:bg-gray-100 ${winningClass}`}
      onClick={onSquareClick}
    >
      {value}
    </button>
  );
}

export default React.memo(Square);
