import MainTitle from "@/app/components/title/mainTitle";
import { ChessBoard } from "@/app/features/components/chess-board";

export default function Puzzle() {
    return (
        <div className="mt-10 flex gap-10 items-center justify-center">
            <div className="flex flex-col gap-5">
                <MainTitle title="Find the move that matters." smallTitle="A LITTLE DAILY PRACTICE" />
                <ChessBoard />
            </div>
            <div className="flex flex-col gap-5">
                <div className="px-5 py-5 bg-card rounded-lg w-100 border border-muted/50">
                    <div className="flex flex-col gap-3 items-start">
                        <p className="text-muted text-sm font-medium">PUZZLE 1 · 850</p>
                        <h3 className="text-xl font-medium font-mono">Find the best move for Black</h3>
                        <p className="text-muted font-medium font-mono">An exposed king</p>
                        <div className="flex gap-3 items-center mt-3">
                            <button className="px-2 py-2 text-muted hover:text-white duration-300 hover:bg-card">Hint</button>
                            <button className="text-muted font-medium px-2 py-2 hover:bg-card duration-300 hover:text-white">Sip puzzle</button>
                        </div>
                    </div>
                </div>
                <div className="px-5 py-5 bg-card rounded-lg w-100 border border-muted/50">
                    <div className="flex flex-col gap-3">
                        <h1 className="text-muted text-lg font-medium">Your puzzle progress</h1>
                        <div className="flex gap-20 items-center mt-3">
                            <div className="flex flex-col gap-2 items-start">
                                <h1 className="text-3xl font-medium text-white">1200</h1>
                                <p className="text-muted text-sm font-medium">Local rating</p>
                            </div>
                            <div className="flex flex-col gap-2 items-start">
                                <h1 className="text-3xl font-medium text-gold">0</h1>
                                <p className="text-muted text-sm font-medium">Current streak</p>
                            </div>
                        </div>
                        <p className="mt-5 text-muted font-medium text-sm">Saved on this device · 3 curated positions in rotation</p>
                    </div>
                </div>
            </div>
        </div>
    )
}