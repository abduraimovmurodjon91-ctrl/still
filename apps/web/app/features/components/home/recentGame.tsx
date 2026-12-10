import RecentGamesCard from "./recentGameCard";
import chess from "../../../../public/chess.png"
import Link from "next/link"
import { ArrowRight } from "lucide-react";
export default function RecentGames() {
    return (
        <div className="px-7 py-7 bg-card rounded-lg w-200">
            <div className="flex justify-between">
                <div className="flex gap-3 items-center">
                    <h3 className="text-white font-medium text-[16px]">Recent games</h3>
                    <p className="text-muted font-medium text-[14px]">Local + sample games</p>
                </div>
                <Link className="text-muted text-[16px] font-medium hover:text-white duration-300 flex items-center gap-2 hover:bg-card/50" href="/all-games">View All Games <ArrowRight/></Link>
            </div>
            <div className="mt-5 flex flex-col gap-3">
                <RecentGamesCard image={chess} target="Computer · 2000 target" time="10+0 · White · 12/8/2026, 6:33:22 PM" result="Checkmate"/>
                <RecentGamesCard image={chess} target="Computer · 2000 target" time="10+0 · White · 12/8/2026, 6:33:22 PM" result="Checkmate"/>
                <RecentGamesCard image={chess} target="Computer · 2000 target" time="10+0 · White · 12/8/2026, 6:33:22 PM" result="Checkmate"/>
                <RecentGamesCard image={chess} target="Computer · 2000 target" time="10+0 · White · 12/8/2026, 6:33:22 PM" result="Checkmate"/>
                <RecentGamesCard image={chess} target="Computer · 2000 target" time="10+0 · White · 12/8/2026, 6:33:22 PM" result="Checkmate"/>
            </div>
        </div>
    )
}