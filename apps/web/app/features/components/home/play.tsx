"use client"
import { Globe } from "lucide-react";
import {PlayCard} from "./playCard";
import { TimeControl, TimeControls } from "@/app/data/play-card";
import { useState } from "react";

export default function Play() {
    const [selected,setSelected] = useState<TimeControl | null>(null)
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
                {TimeControls.map((control) => (
                    <PlayCard key={control.id} control={control} isSelected={selected?.id === control.id} onSelect={setSelected}/>
                ))}
            </div>
            <div className="mt-5 flex justify-between">
                <p className="text-muted font-medium text-[14px]">Online matchmaking · interface previev</p>
                <p className="text-gold text-[14px]">Play friend onthis device</p>
            </div>
        </div>
    )
}