export default function LearnBtn({ btnText }: { btnText: string }) {
    return (
        <button className="text-white px-3 py-3 font-bold text-[14px] rounded-lg bg-card border border-muted/50 hover:border-muted duration-300">{btnText}</button>
    )
}