import { ArrowRight } from "lucide-react";
import { StaticImport } from "next/dist/shared/lib/get-img-props";
import Image from "next/image";
import React from "react";
interface Props {
    image: StaticImport,
    target: string,
    time: string,
    result: string
}

export default function RecentGamesCard({ image, target, time, result, }: Props) {
    return (
        <div className="flex justify-between w-full border-t border-muted/30">
            <div className="flex gap-2 mt-3 items-center">
                <Image width={50} height={50} alt="chess" src={image} />
                <div className="flex flex-col gap-1 items-start">
                    <h3 className="text-white font-medium text-[16px]">{target}</h3>
                    <p className="text-muted text-[14px] font-medium">{time}</p>
                    <p className="text-green-600 text-[14px] font-medium">Analyzed</p>
                </div>
            </div>
            <div className="flex gap-5 items-center">
                <h3 className="text-muted font-medium text-[14px]">{result}</h3>
                <button className="text-muted/80 flex items-center gap-2 text-[16px]">Analyze<ArrowRight /></button>
            </div>
        </div>
    )
}