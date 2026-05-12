import { useMemo, useState } from "react";

const initiateBoard = () => new Array(9).fill(null);

const useTicTacToe = () => {
  const [board, setBoard] = useState(initiateBoard());
  const [isXTurn, setIsXTurn] = useState(true);
  const [gameOver, setGameOver] = useState(false);

  const WINNING_PATTERN = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
  ];

  const handleClick = (idx) => {
    if (gameOver || board[idx]) return;
    const newBoard = [...board];
    newBoard[idx] = isXTurn ? "X" : "O";
    setBoard(newBoard);
    setIsXTurn((prev) => !prev);
  };

  const calculateWinner = () => {
    for (let i = 0; i < WINNING_PATTERN.length; i++) {
      const [a, b, c] = WINNING_PATTERN[i];
      if (board[a] && board[a] === board[b] && board[b] === board[c]) {
        setGameOver(true);
        return board[a];
      }
    }
    const boardCount = board.filter(Boolean).length;
    if (boardCount === 9) setGameOver(true);
    return boardCount === 9 ? -1 : false;
  };

  const getStatusMessage = () => {
    const winner = calculateWinner();
    if (gameOver) {
      if (winner !== -1) return `Player ${winner} wins`;
      return `Game draw`;
    }
    return `Player ${isXTurn ? "X" : "O"}'s turn`;
  };

  const resetGame = () => {
    setBoard(initiateBoard());
    setGameOver(false);
    setIsXTurn(true);
  };

  return { board, handleClick, calculateWinner, getStatusMessage, resetGame };
};

export default useTicTacToe;
