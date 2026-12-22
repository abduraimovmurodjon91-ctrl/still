"use client";

import { useGameStore } from "../chess/store/game.store";


export function GameControls() {
  const moves = useGameStore((s) => s.game.moves);
  const status = useGameStore((s) => s.game.status);
  const undo = useGameStore((s) => s.undo);
  const reset = useGameStore((s) => s.reset);

  return (
    <aside className="w-100 space-y-4 rounded-xl border border-muted/30 bg-card p-4">
      <div className="flex gap-2">
        <button type="button" onClick={undo} className="flex-1 rounded-lg border border-muted/30 py-2 hover:border-gold">Undo</button>
        <button type="button" onClick={reset} className="flex-1 rounded-lg border border-muted/30 py-2 hover:border-gold">Reset</button>
      </div>

      {status.kind !== "ongoing" && (
        <p className="text-gold">
          {status.kind === "checkmate" ? `Checkmate: ${status.winner === "w" ? "White" : "Black"} wins` : `Draw: ${status.reason}`}
        </p>
      )}

      <ol className="grid max-h-96 grid-cols-2 gap-x-4 gap-y-1 overflow-y-auto font-mono text-sm">
        {moves.map((move, index) => (
          <li key={index} className="text-white">
            {index % 2 === 0 && <span className="mr-2 text-muted">{index / 2 + 1}.</span>}
            {move.san}
          </li>
        ))}
      </ol>
    </aside>
  );
}