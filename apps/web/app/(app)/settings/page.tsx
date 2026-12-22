import CardTitle from "@/app/components/title/cardTitle";
import MainTitle from "@/app/components/title/mainTitle";
import { ChessBoard } from "@/app/features/components/chess-board";

const boardTheme = [
    { id: 1, label: "Slate" },
    { id: 2, label: "Sage" },
    { id: 3, label: "Sand" },
    { id: 4, label: "Lavender" },
    { id: 5, label: "Graphite" },
]

const Piece = [
    { id: 1, label: "Statuntion" },
    { id: 2, label: "Facet" },
    { id: 3, label: "Outline" },
]

const Background = [
    { id: 1, label: "Plain" },
    { id: 2, label: "CheckerBoard" },
    { id: 3, label: "Knignts" },
]

export default function Settings() {
    return (
        <div className="flex gap-10 items-start justify-center mt-10">
            <div className="flex flex-col gap-3">
                <div className="flex flex-col gap-3">
                    <MainTitle smallTitle="MAKE YOURSELF AT HOME" title="Appearance" />
                    <p className="text-muted text-sm font-medium">Your board. Your space. Preferences are saved on this device.</p>
                </div>
                <div className="bg-card p-5 rounded-lg ">
                    <CardTitle text="Board theme"/>
                    <div className="grid grid-cols-5 gap-3 items-center">
                        {boardTheme.map((theme) => (
                            <div key={theme.id} className="p-3 rounded-lg mt-5 flex flex-col items-center justify-center border border-muted/50 focus:border-gold">
                                <span className="text-muted text-sm">{theme.label}</span>
                            </div>
                        ))}
                    </div>
                    <CardTitle text="Piece set"/>
                    <div className="grid grid-cols-3 items-center gap-3">
                        {Piece.map((p) => (
                            <div className="p-6 mt-5 rounded-lg flex items-center justify-center  border border-muted/50" key={p.id}>
                                <span className="text-muted text-sm">{p.label}</span>
                            </div>
                        ))}
                    </div>
                    <CardTitle text="Page background"/>
                    <div className="grid grid-cols-3 gap-3">
                        {Background.map((b) => (
                            <button className="p-3 rounded-lg mt-5 border border-muted/50 text-white  font-bold text-sm" key={b.id}>{b.label}</button>
                        ))}
                    </div>
                </div>
            </div>
            <ChessBoard/>
        </div>
    )
}