import type { Square } from "chess.js";

export type Color = "w" | "b";
export type PromotionPiece = "q" | "r" | "b" | "n";

export type MoveInput = {
  from: Square;
  to: Square;
  promotion?: PromotionPiece;
};

export type MoveRecord = MoveInput & {
  san: string;
  color: Color;
  fenAfter: string;
};

export type DrawReason =
  | "stalemate"
  | "insufficient-material"
  | "threefold-repetition"
  | "fifty-move-rule";

export type GameStatus =
  | { kind: "ongoing" }
  | { kind: "checkmate"; winner: Color }
  | { kind: "draw"; reason: DrawReason };

export type GameState = {
  initialFen: string;
  fen: string;
  turn: Color;
  moves: MoveRecord[];
  status: GameStatus;
};

export type MoveResult =
  | { ok: true; state: GameState }
  | { ok: false; error: string };