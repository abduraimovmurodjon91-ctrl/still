import { create } from "zustand";
import type { Square } from "chess.js";
import { applyMove, createGame, legalTargets, undoMove } from "../domain/game";
import type { GameState, MoveInput } from "../domain/types";

type GameStore = {
  game: GameState;
  selected: Square | null;
  targets: Square[];
  select: (square: Square | null) => void;
  move: (input: MoveInput) => boolean;
  undo: () => void;
  reset: () => void;
};

export const useGameStore = create<GameStore>((set, get) => ({
  game: createGame(),
  selected: null,
  targets: [],

  select: (square) => {
    if (square === null) {
      set({ selected: null, targets: [] });
      return;
    }
    set({ selected: square, targets: legalTargets(get().game, square) });
  },

  move: (input) => {
    const result = applyMove(get().game, input);
    if (!result.ok) return false;
    set({ game: result.state, selected: null, targets: [] });
    return true;
  },

  undo: () => {
    set({ game: undoMove(get().game), selected: null, targets: [] });
  },

  reset: () => {
    set({ game: createGame(), selected: null, targets: [] });
  },
}));