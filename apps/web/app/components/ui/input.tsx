import { cn } from "@/app/lib/utils";
import React from "react";

export function Input({className, ...props}: React.ComponentProps<"input">) {
    return (
        <Input className={cn("w-full rounded-lg border border-muted/50 bg-canvas px-3 py.2.5 text-white placeholder:text-muted/50 focus:border-gold focus:outline-none", className)} {...props}/>
    )
}