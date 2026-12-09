
import {
  Home, Cpu, Swords, GraduationCap, Puzzle, FlaskConical, History, Settings,
  type LucideIcon,BookOpenCheck,
} from "lucide-react";

export type NavItem = { href: string; label: string; icon: LucideIcon };

export const navItems: NavItem[] = [
  { href: "/", label: "Home", icon: Home },
  { href: "/play", label: "Play", icon: Swords },
  { href: "/computer", label: "Computer", icon: Cpu },
  { href: "/puzzles", label: "Puzzles", icon: Puzzle },
  { href: "/learn", label: "Learn", icon: GraduationCap },
  { href: "/practice", label: "Practice", icon: FlaskConical },
  { href: "/games", label: "Games", icon: History },
  { href: "/settings", label: "Settings", icon: Settings },
  { href: "/coach", label: "Coach", icon: BookOpenCheck},
];