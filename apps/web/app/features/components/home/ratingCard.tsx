import { MoveUpRight } from "lucide-react";
import React from "react";
interface Props {
    icon: React.ReactNode,
    category: string,
    currentRating: number,
    highRating: number

}
export default function RatingCard({ icon, category, currentRating, highRating }: Props) {
    return (
        <div className="flex flex-col w-43 gap-3 px-3 py-3 bg-base/50 border border-muted/50 rounded-lg ">
            <div className="flex gap-2 items-center">
                <span className="text-muted">{icon}</span>
                <h3 className="text-muted font-medium text-[14px]">{category}</h3>
            </div>
            <div className="mt-3 flex justify-between">
                <p className="text-muted font-medium text-[14px]">{currentRating}</p>
                <p className="text-muted flex items-center gap-1 font-medium text-[14px]"><MoveUpRight size={16}/>{highRating}</p>
            </div>
        </div>
    )
}