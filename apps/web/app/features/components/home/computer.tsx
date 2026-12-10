import { ArrowRight, Play } from "lucide-react";
import Link from "next/link";

export default function Computer() {
    return (
        <div className="w-105 bg-card px-5 py-7 rounded-lg border border-muted/50 flex flex-col gap-5">
            <span className="w-12 h-12 rounded-lg bg-gold/50 border border-gold px-2 py-2 text-gold flex items-center justify-center"><Play /></span>
            <h1 className="text-white font-medium text-2xl">Play the computer</h1>
            <p className="text-muted font-medium text-[16px]">A worthy opponent, on your terms.Choose a strength and take your time.</p>
            <Link href="/computer" className="w-full flex justify-between px-3 py-3 bg-gold text-base rounded-lg">Set up the game <span className="text-base"><ArrowRight /></span></Link>
        </div>
    )
}