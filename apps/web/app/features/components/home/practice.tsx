import { ArrowRight, Zap } from "lucide-react";
import Link from "next/link";

export default function Practice() {
    return (
        <div className="w-105 bg-card rounded-lg px-5 py-7 flex border border-muted/50 flex-col gap-5">
            <div className="flex gap-3 items-center">
                <span className="text-gold"><Zap /></span>
                <h1 className="text-[14px] font-bold text-gold">A LITTLE DAILY PRACTICE</h1>
            </div>
            <h1 className="text-white text-[20px] font-bold">One position. A fresh perspective.</h1>
            <p className="text-muted font-medium text-[14px]">Train your eye for the move that matters.</p>
            <Link className="text-muted hover:text-white duration-300 bg-card/80 font-medium text-[16px] flex items-center gap-2" href="/puzzles">Solve a puzzle <ArrowRight /></Link>
        </div>
    )
}