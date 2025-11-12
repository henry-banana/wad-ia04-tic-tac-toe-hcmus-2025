// src/components/Board.jsx
import Square from './Square';
import { calculateWinner } from '../utils/calculateWinner';

function Board({ xIsNext, squares, onPlay }) {
  function handleClick(i) {
    const winnerInfo = calculateWinner(squares);
    if (winnerInfo || squares[i]) {
      return;
    }
    const nextSquares = squares.slice();
    nextSquares[i] = xIsNext ? 'X' : 'O';
    onPlay(nextSquares, i);
  }

  const winnerInfo = calculateWinner(squares);
  const winner = winnerInfo ? winnerInfo.winner : null;
  const winningLine = winnerInfo ? winnerInfo.line : [];
  
  let status;
  if (winner) {
    status = 'Winner: ' + winner;
  } else if (squares.every(Boolean)) {
    status = 'Result: Draw';
  } else {
    status = 'Next player: ' + (xIsNext ? 'X' : 'O');
  }

  const boardSize = 3;
  const boardRows = [];
  
  for (let row = 0; row < boardSize; row++) {
    const squaresInRow = [];
    for (let col = 0; col < boardSize; col++) {
      const squareIndex = row * boardSize + col;
      squaresInRow.push(
        <Square
          key={squareIndex}
          value={squares[squareIndex]}
          onSquareClick={() => handleClick(squareIndex)}
          isWinning={winningLine.includes(squareIndex)}
        />
      );
    }
    boardRows.push(
      <div key={row} className="flex">
        {squaresInRow}
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center">
      <div className="mb-4 text-2xl font-bold text-gray-800">{status}</div>
      <div className="inline-block bg-gray-200 p-2 rounded-lg shadow-lg">
        {boardRows}
      </div>
    </div>
  );
}

export default Board;
