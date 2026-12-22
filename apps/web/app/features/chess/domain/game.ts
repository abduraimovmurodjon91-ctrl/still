import { Chess, DEFAULT_POSITION } from "chess.js";
import type { Square } from "chess.js";
import type { GameState, GameStatus, MoveInput, MoveRecord, MoveResult } from "./types";

function readStatus(chess: Chess): GameStatus {
  if (chess.isCheckmate()) {
    return { kind: "checkmate", winner: chess.turn() === "w" ? "b" : "w" };
  }
  if (chess.isStalemate()) return { kind: "draw", reason: "stalemate" };
  if (chess.isInsufficientMaterial()) return { kind: "draw", reason: "insufficient-material" };
  if (chess.isThreefoldRepetition()) return { kind: "draw", reason: "threefold-repetition" };
  if (chess.isDraw()) return { kind: "draw", reason: "fifty-move-rule" };
  return { kind: "ongoing" };
}

function replay(initialFen: string, moves: MoveRecord[]): Chess {
  const chess = new Chess(initialFen);
  for (const m of moves) {
    chess.move({ from: m.from, to: m.to, promotion: m.promotion });
  }
  return chess;
}

function buildState(initialFen: string, chess: Chess, moves: MoveRecord[]): GameState {
  return {
    initialFen,
    fen: chess.fen(),
    turn: chess.turn(),
    moves,
    status: readStatus(chess),
  };
}

export function createGame(initialFen: string = DEFAULT_POSITION): GameState {
  return buildState(initialFen, new Chess(initialFen), []);
}

export function applyMove(state: GameState, input: MoveInput): MoveResult {
  if (state.status.kind !== "ongoing") {
    return { ok: false, error: "Game is over" };
  }

  const chess = replay(state.initialFen, state.moves);

  try {
    const move = chess.move(input);
    const record: MoveRecord = {
      from: move.from,
      to: move.to,
      promotion: input.promotion,
      san: move.san,
      color: move.color,
      fenAfter: chess.fen(),
    };
    return { ok: true, state: buildState(state.initialFen, chess, [...state.moves, record]) };
  } catch {
    return { ok: false, error: "Illegal move" };
  }
}

export function undoMove(state: GameState): GameState {
  if (state.moves.length === 0) return state;
  const moves = state.moves.slice(0, -1);
  return buildState(state.initialFen, replay(state.initialFen, moves), moves);
}

export function legalTargets(state: GameState, from: Square): Square[] {
  const chess = replay(state.initialFen, state.moves);
  const targets = chess.moves({ square: from, verbose: true }).map((m) => m.to);
  return [...new Set(targets)]
}

export function isPromotionMove(state:GameState, from:Square, to:Square):boolean {
  const chess  = replay(state.initialFen, state.moves)
  return chess.moves({square: from, verbose:true}).some((m) => m.to === to && m.promotion !== undefined)
}

export function placeColorAt(state:GameState, square:Square):Color | null {
  const chess = replay(state.initialFen, state.moves)
  return chess.get(square)?.color ?? null
}


