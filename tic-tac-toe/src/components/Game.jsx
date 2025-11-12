// src/components/Game.jsx
import { useState } from 'react';
import '../styles/starry.css';
import { calculateWinner } from '../utils/calculateWinner';

function ModernSquare({ value, onSquareClick, isWinning }) {
  const playerClass = value ? `player-${value.toLowerCase()}` : '';
  const winningClass = isWinning ? 'winning' : '';

  return (
    <button
      className={`square ${winningClass}`}
      onClick={onSquareClick}
    >
      <span className={playerClass}>{value}</span>
    </button>
  );
}

function ModernBoard({ squares, onPlay, winningLine }) {
  const boardSize = 3;

  function handleClick(i) {
    if (squares[i] || winningLine.length > 0) {
      return;
    }
    const nextSquares = squares.slice();
    onPlay(nextSquares, i);
  }

  const renderBoard = () => {
    let board = [];
    for (let row = 0; row < boardSize; row++) {
      let boardRow = [];
      for (let col = 0; col < boardSize; col++) {
        const squareIndex = row * boardSize + col;
        boardRow.push(
          <ModernSquare
            key={squareIndex}
            value={squares[squareIndex]}
            onSquareClick={() => handleClick(squareIndex)}
            isWinning={winningLine.includes(squareIndex)}
          />
        );
      }
      board.push(<div key={row} className="board-row">{boardRow}</div>);
    }
    return board;
  };

  return <>{renderBoard()}</>;
}

export default function Game({ onThemeSwitch }) {
  const [history, setHistory] = useState([
    { squares: Array(9).fill(null), location: null, player: null },
  ]);
  const [currentMove, setCurrentMove] = useState(0);
  const [isAscending, setIsAscending] = useState(true);
  const xIsNext = currentMove % 2 === 0;
  const currentSquares = history[currentMove].squares;
  
  const winnerInfo = calculateWinner(currentSquares);
  const winner = winnerInfo ? winnerInfo.winner : null;
  const winningLine = winnerInfo ? winnerInfo.line : [];

  function handlePlay(nextSquares, squareIndex) {
    if (winner) return;

    const nextPlayer = xIsNext ? 'X' : 'O';
    nextSquares[squareIndex] = nextPlayer;
    
    const row = Math.floor(squareIndex / 3) + 1;
    const col = (squareIndex % 3) + 1;

    const nextHistory = [
      ...history.slice(0, currentMove + 1),
      { squares: nextSquares, location: { row, col }, player: nextPlayer },
    ];

    setHistory(nextHistory);
    setCurrentMove(nextHistory.length - 1);
  }

  function jumpTo(nextMove) {
    setCurrentMove(nextMove);
  }

  function handleRestart() {
    setHistory([{ squares: Array(9).fill(null), location: null, player: null }]);
    setCurrentMove(0);
  }

  const isDraw = !winner && currentSquares.every(sq => sq !== null);
  let status;
  if (winner) {
    status = <>Winner: <span className={`player-${winner.toLowerCase()}`}>{winner}</span></>;
  } else if (isDraw) {
    status = "Draw! No one wins";
  } else {
    status = <>Player: <span className={`player-${xIsNext ? 'x' : 'o'}`}>{xIsNext ? 'X' : 'O'}</span></>;
  }

  const moves = history.map((step, move) => {
    const { location, player } = step;
    const isActive = move === currentMove;

    if (move === 0 && isActive) {
      return (
        <li key={move} className="move-item">
          <div className="current-move-start">
            <span className="star-icon">🧠</span>
            <span>Game start</span>
          </div>
        </li>
      );
    }

    if (isActive) {
      return (
        <li key={move} className="move-item">
          <div className="current-move-active">
            <span className="star-icon">🧠</span>
            <span>You are at move #{move}</span>
          </div>
        </li>
      );
    }

    if (move === 0) {
      return (
        <li key={move} className="move-item">
          <button className="move-button-start" onClick={() => jumpTo(move)}>
            Game started
          </button>
        </li>
      );
    }

    return (
      <li key={move} className="move-item">
        <button className="move-button" onClick={() => jumpTo(move)}>
          #{move}. Player <span className={`player-${player.toLowerCase()}`}>{player}</span> was move at ({location.row}, {location.col})
        </button>
      </li>
    );
  });

  const sortedMoves = isAscending ? moves : [...moves].reverse();

  return (
    <div className="app-container modern-theme">
      <div className="game-card">
        <h1 className="game-title">😈 Tic-Tac-Toe 🐦‍🔥</h1>
        <div className="game-layout">
          <div className="game-board-wrapper">
            <div className="status-display">{status}</div>
            <div className="board-container">
              <ModernBoard
                squares={currentSquares}
                onPlay={handlePlay}
                winningLine={winningLine}
              />
            </div>
            <button className="restart-button" onClick={handleRestart}>
              🔄 Restart Game
            </button>
          </div>
          <div className="game-info-panel">
            <div className="info-container">
              {onThemeSwitch && (
                <button className="theme-switch-button modern-switch" onClick={onThemeSwitch}>
                  ✨ Switch to Starry Theme
                </button>
              )}
              <div className="sort-header">
                <h3 className="history-title">Move History</h3>
                <button className="sort-button" onClick={() => setIsAscending(!isAscending)}>
                  {isAscending ? '↓ Desc' : '↑ Asc'}
                </button>
              </div>
              <ol className="move-list">{sortedMoves}</ol>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
