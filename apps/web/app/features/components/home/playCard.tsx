export default function PlayCard({ time, category }: { time: string, category: string }) {
    return (
        <div className="group">
            <div className="bg-card border border-muted/30 group-hover:border-gold duration-300  px-3 py-5 flex items-center justify-center rounded-lg flex-col gap-3">
                <h1 className="text-white group-hover:text-gold font-normal text-2xl">{time}</h1>
                <p className="text-muted font-medium text-[16px]">{category}</p>
            </div>
        </div>
    )
}