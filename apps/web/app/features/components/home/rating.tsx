import MainTitle from "@/app/components/title/mainTitle";
import Image from "next/image";
import Guest from "../../../../public/guest.png"
import { BookOpen, Clock4, MoveUpRight, Zap } from "lucide-react";
import RatingCard from "./ratingCard";
import Link from "next/link"

export default function Rating() {
    return (
        <div className="flex flex-col items-center gap-3 mt-5">
            <div className="flex justify-between w-310 gap-20 items-center">
                <MainTitle smallTitle="YOUR CHESS, AT A GLANCE" title="Dashboard" />
                <p className="text-muted font-medium text-[16px]">A little focus. A better move.</p>
            </div>
            <div className="flex justify-between border border-muted/30 mt-5 px-7 py-10 w-310 rounded-[20px] bg-card">
                <div className="flex gap-3 items-center">
                    <Image width={50} height={50} src={Guest} alt="guest" />
                    <div className="flex flex-col gap-2 items-start">
                        <h3 className="text-white font-bold text-[18px]">Welcome, guest</h3>
                        <Link href="/login" className="text-gold text-[14px] font-medium flex items-center gap-1">Login track your rating <MoveUpRight size={16}/></Link>
                    </div>
                </div>
                <div className="flex gap-3 items-center">
                    <RatingCard icon={<Zap />} category="Bullet" currentRating={1580} highRating={1600} />
                    <RatingCard icon={<Clock4 />} category="Blitz" currentRating={1780} highRating={1900} />
                    <RatingCard icon={<Clock4 />} category="Rapid" currentRating={1380} highRating={1400} />
                    <RatingCard icon={<BookOpen />} category="Puzzles" currentRating={1280} highRating={1300} />
                </div>
            </div>
        </div>
    )
}