import MainTitle from "@/app/components/title/mainTitle";
import RecentGamesCard from "@/app/features/components/home/recentGameCard";
import Chess from "../../../public/chess.png"

export default function Games() {
    return (
        <div className="flex flex-col justify-center items-center mt-5">
            <div className="flex justify-between items-center w-250">
                <MainTitle smallTitle="EVERY GAME IS PART OF THE STORY" title="Games history" />
                <p className="text-muted text-[14px] font-medium">2 saved locally · 5 sample games</p>
            </div>
            <div className="bg-card rounded-lg w-250 px-5 py-7 flex flex-col justify-between mt-5">
                <div className="flex gap-5 items-center">
                    <div className="flex flex-col items-start">
                        <label className="text-[14px] font-medium text-muted">Time control</label>
                        <select className="px-3 py-3 bg-base border w-75 border-muted/50 rounded-lg focus:border-gold text-white focus:outline">
                            <option>All</option>
                            <option>1 + 0</option>
                            <option>2 + 1</option>
                            <option>3 + 0</option>
                            <option>3 + 2</option>
                            <option>5 + 0</option>
                            <option>5 + 3</option>
                            <option>10 + 0</option>
                            <option>15 + 10</option>
                            <option>No clock</option>
                        </select>
                    </div>
                    <div className="flex flex-col items-start">
                        <label className="text-[14px] font-medium text-muted">Result</label>
                        <select className="px-3 py-3 w-75 bg-base border border-muted/50 rounded-lg focus:border-gold text-white focus:outline">
                            <option>All</option>
                            <option>Win</option>
                            <option>Loss</option>
                            <option>Draw</option>
                        </select>
                    </div>
                    <div className="flex flex-col items-start">
                        <label className="text-[14px] font-medium text-muted">Your Color</label>
                        <select className="px-3 py-3 w-75 bg-base border border-muted/50 rounded-lg focus:border-gold text-white focus:outline">
                            <option>All</option>
                            <option>White</option>
                            <option>Black</option>
                        </select>
                    </div>
                </div>
            </div>
            <div className="rounded-lg bg-card px-5 py-5 w-250 mt-5">
                <p className="text-muted font-medium text-[14px]">7 games found</p>
                <div className="flex flex-col gap-3 ">
                    <RecentGamesCard image={Chess} target="Computer · 2000 target" time="10+0 · White · 12/8/2026, 6:33:22 PM" result="Checkmate" />
                    <RecentGamesCard image={Chess} target="Computer · 2000 target" time="10+0 · White · 12/8/2026, 6:33:22 PM" result="Checkmate" />
                    <RecentGamesCard image={Chess} target="Computer · 2000 target" time="10+0 · White · 12/8/2026, 6:33:22 PM" result="Checkmate" />
                    <RecentGamesCard image={Chess} target="Computer · 2000 target" time="10+0 · White · 12/8/2026, 6:33:22 PM" result="Checkmate" />
                    <RecentGamesCard image={Chess} target="Computer · 2000 target" time="10+0 · White · 12/8/2026, 6:33:22 PM" result="Checkmate" />
                    <RecentGamesCard image={Chess} target="Computer · 2000 target" time="10+0 · White · 12/8/2026, 6:33:22 PM" result="Checkmate" />
                    <RecentGamesCard image={Chess} target="Computer · 2000 target" time="10+0 · White · 12/8/2026, 6:33:22 PM" result="Checkmate" />
                </div>
            </div>
        </div>
    )
}