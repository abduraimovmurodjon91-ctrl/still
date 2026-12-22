"use client";

import { PromotionPiece } from "../chess/domain/types";
import { useGameStore } from "../chess/store/game.store";


const choices: { piece: PromotionPiece; label: string; symbol: string }[] = [
  { piece: "q", label: "Queen", symbol: "♕" },
  { piece: "r", label: "Rook", symbol: "♖" },
  { piece: "b", label: "Bishop", symbol: "♗" },
  { piece: "n", label: "Knight", symbol: "♘" },
];

export function PromotionDialog() {
  const pending = useGameStore((s) => s.pendingPromotion);
  const promote = useGameStore((s) => s.promote);
  const cancel = useGameStore((s) => s.cancelPromotion);

  if (!pending) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Choose promotion piece"
      className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-4 bg-black/70"
    >
      <div className="flex gap-3">
        {choices.map((choice) => (
          <button
            key={choice.piece}
            type="button"
            onClick={() => promote(choice.piece)}
            className="flex w-20 flex-col items-center gap-1 rounded-lg border border-muted/30 bg-card py-3 transition-colors hover:border-gold"
          >
            <span className="text-4xl text-white">{choice.symbol}</span>
            <span className="text-sm text-muted">{choice.label}</span>
          </button>
        ))}
      </div>
      <button type="button" onClick={cancel} className="text-sm text-muted hover:text-white">
        Cancel
      </button>
    </div>
  );
}