import MainTitle from "@/app/components/title/mainTitle";
import LearnBtn from "@/app/features/components/learn/learnBtn";
import LearnCard from "@/app/features/components/learn/learnCard";

export default function Learn() {
    return (
        <div className="flex flex-col items-center justify-center mt-5">
            <div className="flex flex-col items-start gap-3 w-275">
                <MainTitle title="Build your repertoire" smallTitle="YOUR NEXT CHAPTER" />
                <p className="text-muted text-[14px] font-medium">Find an opening that feels like you. Learn the ideas behind every move.</p>
                <div className="flex gap-3 items-center">
                    <LearnBtn btnText="Openings for White" />
                    <LearnBtn btnText="Openings for Black" />
                </div>
                <div className="mt-3 flex gap-3 items-center">
                    <input type="search" placeholder="Search Openings" className="border border-muted/50 text-muted rounded-lg px-3 py-3 focus:border-gold focus:outline w-135" />
                    <select className="border bg-base border-muted/50 px-4 py-4 focus:border-gold focus:outline text-white text-[14px] w-67 rounded-lg">
                        <option className="">All difficulties</option>
                        <option>Beginner</option>
                        <option>Intermidiate</option>
                        <option>Advanced</option>
                    </select>
                    <select className="border bg-base border-muted/50 px-4 py-4 focus:border-gold focus:outline text-white text-[14px] w-67 rounded-lg">
                        <option >All styles</option>
                        <option>Agressive</option>
                        <option>Solid</option>
                        <option>Tricky</option>
                    </select>
                </div>
                <p className="text-muted text-xs font-medium mt-3">12 openings to explore</p>
            </div>
            <div className="grid grid-cols-3 gap-4 items-center mt-5">
                <LearnCard category="Agressive" opening="Italian Game" paragraph="Develop naturally. Put pressure on the center" grade="Beginner 6 moves" />
                <LearnCard category="Agressive" opening="Queen's Gambit" paragraph="Develop naturally. Put pressure on the center" grade="intermidiate 6 moves" />
                <LearnCard category="Solid" opening="London System" paragraph="Develop naturally. Put pressure on the center" grade="Beginner 6 moves" />
                <LearnCard category="Solid" opening="Ruy Lopez" paragraph="Develop naturally. Put pressure on the center" grade="Intermediate 6 moves" />
                <LearnCard category="Solid" opening="English Opening" paragraph="Develop naturally. Put pressure on the center" grade="Intermediate 6 moves" />
                <LearnCard category="Solid" opening="Kin indian Attack" paragraph="Develop naturally. Put pressure on the center" grade="InterMediate 6 moves" />
                <LearnCard category="Agressive" opening="Scotch Game" paragraph="Develop naturally. Put pressure on the center" grade="Beginner 6 moves" />
                <LearnCard category="Tricky" opening="Vienna Game" paragraph="Develop naturally. Put pressure on the center" grade="Beginner 6 moves" />
                <LearnCard category="Agressive" opening="King's gambit" paragraph="Develop naturally. Put pressure on the center" grade="Advanced 6 moves" />
                <LearnCard category="Solid" opening="Catalan opening" paragraph="Develop naturally. Put pressure on the center" grade="Advanced 6 moves" />
                <LearnCard category="Tricky" opening="Reti opening" paragraph="Develop naturally. Put pressure on the center" grade="Intermediate 6 moves" />
                <LearnCard category="Tricky" opening="Birds opening" paragraph="Develop naturally. Put pressure on the center" grade="Intermediate 6 moves" />
            </div>
        </div>
    )
}