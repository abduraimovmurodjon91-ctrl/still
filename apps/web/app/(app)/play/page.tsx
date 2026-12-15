"use client"
import MainTitle from "@/app/components/title/mainTitle";
import { TimeControl, TimeControls } from "@/app/data/play-card";
import {PlayCard} from "@/app/features/components/home/playCard";
import Link from "next/link";
import { useState } from "react";

export default function Play() {
    const [selected,setSelected] = useState<TimeControl | null>(null)
    return (
        <div className="flex items-center justify-center mt-5 flex-col gap-3">
            <div className="flex flex-col gap-3 items-start w-200">
                <MainTitle title="Play a person" smallTitle="FIND YOUR NEXT GAME" />
                <p className="text-[14px] font-medium text-muted">Choose a time control, and make room for your next move.</p>
            </div>
            <div className="bg-card w-200 px-5 py-5 rounded-lg">
                <div className="mt-5 grid grid-cols-4 gap-2 items-center ">
                    {TimeControls.map((control) => (
                        <PlayCard key={control.id} control={control} isSelected={selected?.id === control.id} onSelect={setSelected}/>
                    ))}
                </div>
                <div className="flex flex-col gap-3 mt-3">
                    <Link href="/play-friend" className="bg-card w-full flex items-center justify-center px-2 py-3 text-white border font-medium border-muted/50 rounded-lg hover:border-muted">Play a friend on the device</Link>
                    <p className="text-muted text-[14px] font-medium text-center">Online matchmaking is a preview; local two-player games work on this device.</p>
                </div>
            </div>
        </div>
    )
}