import { BookOpen, ChevronRight } from "lucide-react";

export default function Learn() {
    return (
        <div className="w-105 rounded-lg px-5 py-7 bg-card flex border border-muted/50 duration-300 hover:border-gold items-center justify-between">
            <div className="flex gap-3 items-center">
                <span className="text-muted"><BookOpen size={20}/></span>
                <div className="flex flex-col gap-1">
                    <h3 className="text-white font-medium text-[14px]">Build your opening reportiore</h3>
                    <p className="text-muted font-medium text-[14px]">Learn the ideas behind the moves</p>
                </div>
            </div>
            <span className="text-muted"><ChevronRight/></span>
        </div>
    )
}