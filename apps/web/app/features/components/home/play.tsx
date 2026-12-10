import { Globe } from "lucide-react";
import PlayCard from "./playCard";

export default function Play() {
    return (
        <div className="px-7 py-10 bg-card w-200 rounded-lg border border-muted/30">
            <div className="flex justify-between items-center">
                <div className="flex flex-col gap-3">
                    <h3 className="text-white font-medium text-2xl">Play a person</h3>
                    <p className="text-muted font-medium text-[14px]">Pick your pace. Find your next opponent.</p>
                </div>
                <span className="text-gold"><Globe /></span>
            </div>
            <div className="mt-5 grid grid-cols-4 gap-2 items-center">
                <PlayCard time="1 + 0" category="Bullet" />
                <PlayCard time="2 + 1" category="Bullet" />
                <PlayCard time="3 + 0" category="Blitz" />
                <PlayCard time="3 + 2" category="Blitz" />
                <PlayCard time="5 + 0" category="Blitz" />
                <PlayCard time="5 + 3" category="Blitz" />
                <PlayCard time="10 + 0" category="Rapid" />
                <PlayCard time="15 + 10" category="Rapid" />
            </div>
            <div className="mt-5 flex justify-between">
                <p className="text-muted font-medium text-[14px]">Online matchmaking · interface previev</p>
                <p className="text-gold text-[14px]">Play friend onthis device</p>
            </div>
        </div>
    )
}