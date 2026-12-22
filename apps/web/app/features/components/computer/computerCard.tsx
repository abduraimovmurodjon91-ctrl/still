"use client"
import MainTitle from "@/app/components/title/mainTitle";
import { ChessBoard } from "@/app/features/components/chess-board";
import { useState } from "react";

const MIN_ELO = 1320
const MAX_ELO = 3190

const PRESETS = [
    { label: "1500", value: 1500 },
    { label: "2000", value: 2000 },
    { label: "2500", value: 2500 },
    { label: "Max", value: MAX_ELO },
]

const timeControls = ["1+0", "3+0", "3+2", "5+0", "10+0", "15+10"]

export default function ComputerCard() {
    const [elo, setElo] = useState<number>(2110)
    const [playAs, setPlayAs] = useState<"White" | "Black" | "Random">("White")
    const [timeControl, setTimeControl] = useState<string>("10+0")
    const [isSelectOpen, setIsSelectOpen] = useState<boolean>(false)

    const fillPercentage = ((elo - MIN_ELO) / (MAX_ELO - MIN_ELO) * 100)
    return (
        <div className="flex items-center gap-10 mt-10 justify-center">
            <div className="flex flex-col gap-5 items-start">
                <div className="flex flex-col gap-3 items-start">
                    <MainTitle title="Play the computer" smallTitle="ON YOUR TERMS" />
                    <p className="text-muted font-medium">Choose your challenge. Make room to think.</p>
                </div>
                <div className="mt-5 flex gap-10 items-center">
                    <div className="bg-card rounded-lg w-130  px-7 py-7 flex flex-col">
                        <div className="flex items-center justify-between">
                            <h3 className="text-[20px] text-white font-bold">Stockfish Elo</h3>
                            <span className="text-3xl font-medium font-mono text-gold">{elo}</span>
                        </div>
                        <div className="space-y-2 mt-5">
                            <input className="w-full h-2 rounded-lg appearance-none cursor-pointer text-gold" type="range" min={MIN_ELO} max={MAX_ELO} step={10} value={elo} onChange={(e) => setElo(Number(e.target.value))} style={{ background: `linear-gradient(to right, #f4b43a ${fillPercentage}%, #2a2f3d ${fillPercentage}%)` }} />
                            <div className="flex justify-between text-xs text-muted font-mono mt-3">
                                <span>{MIN_ELO}</span>
                                <span>{MAX_ELO}</span>
                            </div>
                        </div>
                        <div className="grid grid-cols-4 gap-2 mt-5">
                            {PRESETS.map((preset) => (
                                <button className={`py-2.5 rounded-lg text-sm font-medium border transition ${elo === preset.value ? "border-gold" : "border-muted/50"}`} key={preset.label} type="button" onClick={() => setElo(preset.value)}>{preset.label}</button>
                            ))}
                        </div>
                        <div className="px-3 mt-5 py-3 rounded-lg text-sm bg-base text-muted w-full">
                            <p>Stockfish target-strength interface. This preview uses a lightweight local opponent, not Stockfish; actual Elo strength is not guaranteed</p>
                        </div>
                        <div className="space-y-2 mt-5">
                            <label className="text-sm text-muted block">Play As</label>
                            <div className="grid grid-cols-3 gap-2 mt-4">
                                {(["White", "Black", "Random"] as const).map((side) => (
                                    <button key={side} type="button" onClick={() => setPlayAs(side)} className={`py-2.5 rounded-lg text-sm font-medium border transition-colors ${playAs === side ? "border-gold" : "border-muted/50"}`}>{side}</button>
                                ))}
                            </div>
                        </div>
                        <div className="space-y-2 mt-7 relative">
                            <label className="text-sm  text-muted block">Time Control</label>
                            <button type="button" onClick={() => setIsSelectOpen(!isSelectOpen)} className="w-full flex justify-between items-center bg-[#1e222d] border border-gray-700 rounded-lg px-4 py-3 text-sm text-white">
                                <span>{timeControl}</span>
                                <span className={`transition-transform ${isSelectOpen ? "rotate-180" : ""}`}>▼</span>
                            </button>
                            {isSelectOpen && (
                                <ul className="absolute bottom-full  left-0  w-full mb-2 bg-[#1e222d] border border-gray-700 rounded-lg shadow-xl overflow-hidden z-10">
                                    {timeControls.map((time) => (
                                        <li className={`px-4 py-2.5 text-sm cursor-pointer hover:bg-[#2a2f3d] ${timeControl === time ? 'text-[#f4b43a] font-semibold' : 'text-gray-200'
                                            }`} key={time} onClick={() => { setTimeControl(time); setIsSelectOpen(false); }}></li>
                                    ))}
                                </ul>
                            )}
                        </div>
                        <button type="button" onClick={() => console.log({ elo, playAs, timeControl })} className="w-full mt-5 bg-[#f4b43a] hover:bg-[#e0a22b] text-black font-semibold py-3.5 px-5 rounded-xl flex justify-between items-center transition">
                            <span>Start game</span>
                            <span>→</span>
                        </button>
                    </div>
                </div>
            </div>
                <ChessBoard /> 
        </div>
    )
}