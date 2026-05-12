import React from "react";
import useTicTacToe from "../hooks/useTicTacToe";

export default function Game() {
  const { board, handleClick, getStatusMessage, resetGame } = useTicTacToe();

  return (
    <div className="game">
      <div className="status">
        <div className="sub-title">{getStatusMessage()}</div>
        <button className="reset-btn" onClick={resetGame}>
          Reset
        </button>
      </div>
      <div className="board">
        {board.map((cell, idx) => (
          <button
            className="cell"
            key={idx}
            onClick={() => handleClick(idx)}
            disabled={cell}
          >
            {cell}
          </button>
        ))}
      </div>
    </div>
  );
}
