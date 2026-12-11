import MainTitle from "@/app/components/title/mainTitle";
import PlayCard from "@/app/features/components/home/playCard";
import Link from "next/link";

export default function Play() {
    return (
        <div className="flex items-center justify-center mt-5 flex-col gap-3">
            <div className="flex flex-col gap-3 items-start w-200">
                <MainTitle title="Play a person" smallTitle="FIND YOUR NEXT GAME" />
                <p className="text-[14px] font-medium text-muted">Choose a time control, and make room for your next move.</p>
            </div>
            <div className="bg-card w-200 px-5 py-5 rounded-lg">
                <div className="mt-5 grid grid-cols-4 gap-2 items-center ">
                    <PlayCard time="1 + 0" category="Bullet" />
                    <PlayCard time="2 + 1" category="Bullet" />
                    <PlayCard time="3 + 0" category="Blitz" />
                    <PlayCard time="3 + 2" category="Blitz" />
                    <PlayCard time="5 + 0" category="Blitz" />
                    <PlayCard time="5 + 3" category="Blitz" />
                    <PlayCard time="10 + 0" category="Rapid" />
                    <PlayCard time="15 + 10" category="Rapid" />
                </div>
                <div className="flex flex-col gap-3 mt-3">
                    <Link href="/play-friend" className="bg-card w-full flex items-center justify-center px-2 py-3 text-white border font-medium border-muted/50 rounded-lg hover:border-muted">Play a friend on the device</Link>
                    <p className="text-muted text-[14px] font-medium text-center">Online matchmaking is a preview; local two-player games work on this device.</p>
                </div>
            </div>
        </div>
    )
}