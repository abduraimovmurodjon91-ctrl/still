"use client";

import type { CSSProperties } from "react";
import type { Square } from "chess.js";
import { Chessboard } from "react-chessboard";
import { useGameStore } from "../chess/store/game.store";
import { PromotionDialog } from "./promotion-diolog";

type ChessBoardProps = {
  size?: number;
  orientation?: "white" | "black";
};

export function ChessBoard({ size = 560, orientation = "white" }: ChessBoardProps) {
  const fen = useGameStore((s) => s.game.fen);
  const lastMove = useGameStore((s) => s.game.moves[s.game.moves.length - 1]);
  const selected = useGameStore((s) => s.selected);
  const targets = useGameStore((s) => s.targets);
  const clickSquare = useGameStore((s) => s.clickSquare);
  const dropPiece = useGameStore((s) => s.dropPiece);

  const squareStyles: Record<string, CSSProperties> = {};

  if (lastMove) {
    squareStyles[lastMove.from] = { backgroundColor: "rgba(245, 184, 61, 0.3)" };
    squareStyles[lastMove.to] = { backgroundColor: "rgba(245, 184, 61, 0.3)" };
  }
  if (selected) {
    squareStyles[selected] = { backgroundColor: "rgba(245, 184, 61, 0.55)" };
  }
  for (const square of targets) {
    squareStyles[square] = {
      ...squareStyles[square],
      background: "radial-gradient(circle, rgba(0,0,0,0.3) 22%, transparent 24%)",
    };
  }

  return (
    <div className="relative aspect-square" style={{ width: size }}>
      <Chessboard
        options={{
          position: fen,
          boardOrientation: orientation,
          squareStyles,
          lightSquareStyle: { backgroundColor: "var(--color-board-light)" },
          darkSquareStyle: { backgroundColor: "var(--color-board-dark)" },
          onSquareClick: ({ square }) => clickSquare(square as Square),
          onPieceDrop: ({ sourceSquare, targetSquare }) => {
            if (!targetSquare) return false;
            return dropPiece(sourceSquare as Square, targetSquare as Square);
          },
        }}
      />
      <PromotionDialog />
    </div>
  );
}