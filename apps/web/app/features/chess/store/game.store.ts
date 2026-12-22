import { create } from "zustand";
import type { Square } from "chess.js";
import {
  applyMove,
  createGame,
  isPromotionMove,
  legalTargets,
  placeColorAt,
  undoMove,
} from "../domain/game";
import type { GameState, MoveInput, PromotionPiece } from "../domain/types";

type PendingPromotion = { from: Square; to: Square };

type GameStore = {
  game: GameState;
  selected: Square | null;
  targets: Square[];
  pendingPromotion: PendingPromotion | null;
  move: (input: MoveInput) => boolean;
  clickSquare: (square: Square) => void;
  dropPiece: (from: Square, to: Square) => boolean;
  promote: (piece: PromotionPiece) => void;
  cancelPromotion: () => void;
  undo: () => void;
  reset: () => void;
};

const noSelection = (): Pick<
  GameStore,
  "selected" | "targets" | "pendingPromotion"
> => ({
  selected: null,
  targets: [],
  pendingPromotion: null,
});

export const useGameStore = create<GameStore>((set, get) => {
  function attempMove(from: Square, to: Square): boolean {
    const { game } = get();

    if (isPromotionMove(game, from, to)) {
      set({ pendingPromotion: { from, to }, selected: null, targets: [] });
      return true;
    }

    const result = applyMove(game, { from, to });
    if (!result.ok) return false;

    set({ game: result.state, ...noSelection });
    return true;
  }

  return {
    game: createGame(),
    ...noSelection(),

    clickSquare: (square) => {
      const { game, selected, targets } = get();

      if (selected && targets.includes(square)) {
        attempMove(selected, square);
        return;
      }

      if (square === selected) {
        set(noSelection());
        return;
      }

      if (
        game.status.kind === "ongoing" &&
        placeColorAt(game, square) === game.turn
      ) {
        set({
          selected: square,
          targets: legalTargets(game, square),
          pendingPromotion: null,
        });
        return;
      }
      set(noSelection());
    },
    dropPiece: (from, to) => attempMove(from, to),
    promote: (piece) => {
      const { game, pendingPromotion } = get();
      if (!pendingPromotion) return;
      const result = applyMove(game, { ...pendingPromotion, promotion: piece });
      set(result.ok ? { game: result.state, ...noSelection } : noSelection());
    },
    cancelPromotion: () => set(noSelection()),
    undo: () => set({ game: undoMove(get().game), ...noSelection() }),
    reset: () => set({ game: createGame(), ...noSelection() }),
  };
});
