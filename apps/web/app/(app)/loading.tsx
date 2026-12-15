import { Skeletion } from "../components/ui/skeletion";

export default function Loading() {
    return (
        <div className="space-y-6">
            <div className="space-y-2">
                <Skeletion className="h-8 w-48"/>
                <Skeletion className="h-4 w-72"/>
            </div>
            <div className="grid grid-cols-4 gap-4 ">
                {Array.from({length: 4}).map((_,i)=> (
                    <Skeletion key={i} className="h-28"/>
                ))}
            </div>
            <Skeletion className="h-64"/>
        </div>
    )
}