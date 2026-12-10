import Computer from "../features/components/home/computer";
import Learn from "../features/components/home/learn";
import Play from "../features/components/home/play";
import Practice from "../features/components/home/practice";
import Rating from "../features/components/home/rating";
import RecentGames from "../features/components/home/recentGame";

export default function Home() {
    return (
        <main className="flex flex-col items-center justify-center">
            <Rating/>
            <div className="flex gap-5 mt-5">
                <div className="flex items-start flex-col gap-5">
                    <Play/>
                    <RecentGames/>
                </div>
                <div className="flex flex-col gap-3 items-center">
                    <Computer/>
                    <Practice/>
                    <Learn/>
                </div>
            </div>
        </main>
    )
}