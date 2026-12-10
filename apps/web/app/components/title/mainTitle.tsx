export default function MainTitle({ smallTitle, title }: { smallTitle: string, title: string }) {
    return (
        <div className="flex flex-col gap-3 items-start">
            <h3 className="text-gold text-[14px]  font-bold">{smallTitle}</h3>
            <h1 className="text-white font-bold text-3xl">{title}<span className="text-gold">.</span></h1>
        </div>
    )
} 