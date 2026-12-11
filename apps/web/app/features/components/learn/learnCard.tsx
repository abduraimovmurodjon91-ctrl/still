import { ArrowRight, BookOpen } from "lucide-react";
interface Props {
    category:string,
    opening:string,
    paragraph:string,
    grade:string
}
export default function LearnCard({category,opening,paragraph, grade}:Props) {
    return (
        <div className="px-5 w-90 py-5 bg-card border border-muted/30 hover:border-gold duration-300 rounded-lg">
            <div className="flex flex-col gap-3">
                <div className="flex justify-between">
                    <span className="text-gold"><BookOpen/></span>
                    <p className="px-2 py-2 w-fit text-xs text-muted bg-base/50 rounded-lg">{category}</p>
                </div>
                <div className="flex flex-col gap-3">
                    <h3 className="text-[20px] font-bold text-white">{opening}</h3>
                    <p className="text-muted text-[14px] font-medium">{paragraph}</p>
                </div>
                <div className="w-full border-muted/50  mt-5"></div>
                <div className="flex justify-between">
                    <p className="text-muted font-medium text-[13px]">{grade}</p>
                    <span className="text-gold"><ArrowRight/></span>
                </div>
            </div>
        </div>
    )
}