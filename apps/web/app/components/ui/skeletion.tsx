import { cn } from "@/app/lib/utils";

export function Skeletion({ className }: { className: string }) {
    return <div className={cn("animate-pulse rounded-lg bg-muted/20", className)} />
}