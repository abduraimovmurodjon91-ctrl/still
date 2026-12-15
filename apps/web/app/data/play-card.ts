export type TimeCategory = "Bullet" | "Blitz" | "Rapid";

export type TimeControl = {
  id: string;
  minutes: number;
  increment: number;
  category: TimeCategory;
};

export const TimeControls: TimeControl[] = [
  { id: "1+0", minutes: 1, increment: 0, category: "Bullet" },
  { id: "2+1", minutes: 2, increment: 1, category: "Bullet" },
  { id: "3+0", minutes: 3, increment: 0, category: "Blitz" },
  { id: "3+2", minutes: 3, increment: 2, category: "Blitz" },
  { id: "5+0", minutes: 5, increment: 0, category: "Blitz" },
  { id: "5+3", minutes: 5, increment: 3, category: "Blitz" },
  { id: "10+0", minutes: 10, increment: 0, category: "Rapid" },
  { id: "10+10", minutes: 15, increment: 10, category: "Rapid" },
];


export function FormatTimeControl(control: TimeControl) {
    return `${control.minutes} + ${control.increment}`
}