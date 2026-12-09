export type Rating = {
  label: string;
  value: number;
  trend: number;
};

export type RecentGame = {
  id: string;
  opponent: string;
  result: "win" | "loss" | "draw";
  timeControl: string;
  playedAt: string;
  moves: number;
};

const ratings: Rating[] = [
  { label: "Bullet", value: 1420, trend: 13 },
  { label: "Blitz", value: 1535, trend: -8 },
  { label: "Rapid", value: 1610, trend: 24 },
  { label: "Puzzles", value: 1780, trend: 0 },
];

const racingGames: RecentGame[] = [
  {
    id: "g1",
    opponent: "Computer 1800",
    result: "win",
    timeControl: "5 + 0",
    playedAt: "2026-12-05T18:20:00Z",
    moves: 41,
  },
  {
    id: "g1",
    opponent: "Computer 1800",
    result: "loss",
    timeControl: "10 + 0",
    playedAt: "2026-12-05T18:20:00Z",
    moves: 58,
  },
  {
    id: "g1",
    opponent: "Computer 1800",
    result: "draw",
    timeControl: "3 + 2",
    playedAt: "2026-12-05T18:20:00Z",
    moves: 63,
  },
  {
    id: "g1",
    opponent: "Computer 1800",
    result: "win",
    timeControl: "5 + 3",
    playedAt: "2026-12-05T18:20:00Z",
    moves: 36,
  },
  {
    id: "g1",
    opponent: "Computer 1800",
    result: "loss",
    timeControl: "15 + 10",
    playedAt: "2026-12-05T18:20:00Z",
    moves: 72,
  },
];

export async function GetDashboardData() {
  return { ratings, racingGames };
}
