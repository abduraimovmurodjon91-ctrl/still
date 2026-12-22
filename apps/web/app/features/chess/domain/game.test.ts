import { describe, it, expect } from "vitest";
import type { Square } from "chess.js";
import { applyMove, createGame, isPromotionMove, legalTargets, undoMove } from "./game";
import type { GameState } from "./types";

function playAll(uciMoves: string[]): GameState {
  let state = createGame();
  for (const uci of uciMoves) {
    const result = applyMove(state, {
      from: uci.slice(0, 2) as Square,
      to: uci.slice(2, 4) as Square,
    });
    if (!result.ok) {
      throw new Error(`Move ${uci} failed: ${result.error}`);
    }
    state = result.state;
  }
  return state;
}

describe("chess domain", () => {
  it("starts with white to move and ongoing status", () => {
    const state = createGame();
    expect(state.turn).toBe("w");
    expect(state.status).toEqual({ kind: "ongoing" });
  });

  it("accepts a legal move and rejects an illegal one", () => {
    const state = createGame();

    const legal = applyMove(state, { from: "e2", to: "e4" });
    expect(legal.ok).toBe(true);

    const illegal = applyMove(state, { from: "e2", to: "e5" });
    expect(illegal.ok).toBe(false);
  });

  it("detects checkmate (fool's mate)", () => {
    const state = playAll(["f2f3", "e7e5", "g2g4", "d8h4"]);
    expect(state.status).toEqual({ kind: "checkmate", winner: "b" });
  });

  it("restores the previous position after undo", () => {
    const start = createGame();
    const moved = applyMove(start, { from: "e2", to: "e4" });
    if (!moved.ok) throw new Error("setup failed");

    const undone = undoMove(moved.state);
    expect(undone.fen).toBe(start.fen);
    expect(undone.moves).toHaveLength(0);
  });

  it("detects threefold repetition", () => {
    const cycle = ["g1f3", "g8f6", "f3g1", "f6g8"];
    const state = playAll([...cycle, ...cycle]);
    expect(state.status).toEqual({ kind: "draw", reason: "threefold-repetition" });
  });

  it("detects prmotion moves", () => {
    const state = createGame("8/P7/8/8/8/8/8/k6K w - - 0 1")
    expect(isPromotionMove(state, "a7", "a8")).toBe(true)
    expect(legalTargets(state, "a7")).toEqual(["a8"])
  })
});