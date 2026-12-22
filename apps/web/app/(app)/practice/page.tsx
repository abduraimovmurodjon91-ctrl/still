import MainTitle from "@/app/components/title/mainTitle";
import { ChessBoard } from "@/app/features/components/chess-board";
import { GameControls } from "@/app/features/components/game-control";


export default function PracticePage() {
  return (
    <div className="flex gap-10 items-center mt-10 justify-center">
      <div className="flex flex-col items-start">
        <MainTitle title="Practice board" smallTitle="Move both sides and test ideas." />
        <ChessBoard />
      </div>
      <div className="flex items-center">
        <GameControls />
      </div>
    </div>
  );
}