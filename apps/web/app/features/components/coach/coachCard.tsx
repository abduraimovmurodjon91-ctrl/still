import { GraduationCap } from "lucide-react";

export default function CoachCard({ category, subtitle }: { category: string, subtitle: string }) {
    return (
        <div className="bg-card px-5 py-5 rounded-lg w-90 h-50 flex flex-col gap-4 border border-muted/50 hover:not-focus:bg-base duration-200">
            <span className="text-gold"><GraduationCap /></span>
            <h3 className="text-[20px] font-bold text-white">{category}</h3>
            <p className="text-muted w-70 text-[15px] font-medium">{subtitle}</p>
        </div>
    )
}