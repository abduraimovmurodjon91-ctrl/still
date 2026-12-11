import MainTitle from "@/app/components/title/mainTitle";
import CoachCard from "@/app/features/components/coach/coachCard";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export default function Coach() {
    return (
        <div className="flex flex-col items-center justify-center mt-5">
            <div className="flex flex-col items-start gap-3 w-275">
                <MainTitle title="A second pair of eyes" smallTitle="THINK. TRY. UNDERSTAND" />
                <p className="text-muted text-[14px] font-medium">Choose your coach’s style. Learn from the moments that matter.</p>
            </div>
            <div className="flex gap-3 items-center mt-5">
                <CoachCard category="Easy" subtitle="Patient and encouraging.Build confidence with simple, clear ideas" />
                <CoachCard category="Easy" subtitle="Patient and encouraging.Build confidence with simple, clear ideas" />
                <CoachCard category="Easy" subtitle="Patient and encouraging.Build confidence with simple, clear ideas" />
            </div>
            <div className="flex flex-col w-275 gap-3 items-start mt-7">
                <Link className="bg-gold text-base font-medium px-5 py-3 rounded-lg flex gap-1 items-center" href="/coaching_session">Start coaching session <ArrowRight /></Link>
                <p className="text-muted text-[14px] font-medium">Local two-ply coaching · Not Stockfish · No server connection required</p>
            </div>
        </div>
    )
}