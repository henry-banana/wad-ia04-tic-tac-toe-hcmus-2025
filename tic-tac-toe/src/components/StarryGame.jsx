// src/components/StarryGame.jsx
import { useState, useEffect } from 'react';
import { calculateWinner } from '../utils/calculateWinner';
import '../styles/starry.css';

function StarrySquare({ value, onSquareClick, isWinning }) {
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

function StarryBoard({ squares, onPlay, winningLine }) {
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
          <StarrySquare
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

export default function StarryGame({ onThemeSwitch }) {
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

  useEffect(() => {
    function createStars() {
      const container = document.body;
      // Remove existing stars first
      const existingStars = container.querySelectorAll('.stars, .stars-small, .stars-medium, .stars-large');
      existingStars.forEach(star => star.remove());

      // Layer 1: Small stars (300 ngôi sao nhỏ) - Chậm nhất
      for (let i = 0; i < 300; i++) {
        const star = document.createElement("div");
        star.className = "stars stars-small";
        star.style.left = Math.random() * window.innerWidth + "px";
        star.style.top = Math.random() * window.innerHeight + "px";
        star.style.animationDelay = Math.random() * 30 + "s";
        star.style.animationDuration = (Math.random() * 15 + 10) + "s"; // 10-25s
        container.appendChild(star);
      }

      // Layer 2: Medium stars (150 ngôi sao vừa) - Trung bình
      for (let i = 0; i < 150; i++) {
        const star = document.createElement("div");
        star.className = "stars stars-medium";
        star.style.left = Math.random() * window.innerWidth + "px";
        star.style.top = Math.random() * window.innerHeight + "px";
        star.style.animationDelay = Math.random() * 25 + "s";
        star.style.animationDuration = (Math.random() * 10 + 12) + "s"; // 25-35s
        container.appendChild(star);
      }

      // Layer 3: Large stars (50 ngôi sao lớn) - Nhanh nhất
      for (let i = 0; i < 50; i++) {
        const star = document.createElement("div");
        star.className = "stars stars-large";
        star.style.left = Math.random() * window.innerWidth + "px";
        star.style.top = Math.random() * window.innerHeight + "px";
        star.style.animationDelay = Math.random() * 20 + "s";
        star.style.animationDuration = (Math.random() * 10 + 11) + "s"; // 15-25s
        container.appendChild(star);
      }
    }
    createStars();

    return () => {
      // Cleanup stars on unmount
      const stars = document.body.querySelectorAll('.stars, .stars-small, .stars-medium, .stars-large');
      stars.forEach(star => star.remove());
    };
  }, []);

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
    <div className="app-container">
      <div className="game-card">
        <h1 className="game-title">Tic-Tac-Toe</h1>
        <div className="game-layout">
          <div className="game-board-wrapper">
            <div className="status-display">{status}</div>
            <div className="board-container">
              <StarryBoard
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
                <button className="theme-switch-button" onClick={onThemeSwitch}>
                  🌙 Switch to Modern Theme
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
