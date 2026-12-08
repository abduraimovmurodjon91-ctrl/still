"use client";

import { useHealth } from "@/app/features/health/use-health";
import { cn } from "@/app/lib/utils";



export function HealthBadge() {
  const { isPending, isError } = useHealth();

  const label = isPending ? "API: checking..." : isError ? "API: offline" : "API: online";

  return (
    <span
      className={cn(
        "rounded-md border px-2 py-1 text-xs",
        isError ? "border-red-500 text-red-400" : "border-emerald-500 text-emerald-400",
      )}
    >
      {label}
    </span>
  );
}