import MainTitle from "@/app/components/title/mainTitle";
import { ChessBoard } from "@/app/features/components/chess-board";
import { GameControls } from "@/app/features/components/game-control";


export default function PracticePage() {
  return (
    <div className="space-y-6 flex items-center mt-10 flex-col">
      <MainTitle title="Practice board" smallTitle="Move both sides and test ideas." />
      <div className="flex items-start gap-6">
        <ChessBoard />
        <GameControls/>
      </div>
    </div>
  );
}