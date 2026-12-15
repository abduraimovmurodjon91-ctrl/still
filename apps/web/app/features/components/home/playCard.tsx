import { FormatTimeControl, TimeControl } from "@/app/data/play-card";
import { cn } from "@/app/lib/utils";

type PlayCardProps = {
  control: TimeControl;
  isSelected?: boolean;
  onSelect: (control: TimeControl) => void;
};

export function PlayCard({
  control,
  isSelected = false,
  onSelect,
}: PlayCardProps) {
  return (
    <button
      type="button"
      onClick={() => onSelect(control)}
      aria-pressed={isSelected}
      className={cn(
        "group flex flex-col items-center justify-center gap-3 rounded-lg border bg-card px-3 py-5 transition-colors duration-300",
        isSelected ? "border-gold" : "border-muted/50 hover:border-gold",
      )}
    >
      <span className="text-2xl text-white group-hover:text-gold">
        {FormatTimeControl(control)}
      </span>
      <span className="font-medium text-muted">{control.category}</span>
    </button>
  );
}
