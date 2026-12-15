"use client"
import { ArrowRight } from "lucide-react";


export default function SignUp() {
    return (
        <form onSubmit={(e) => e.preventDefault()} className="flex flex-col gap-7 items-start mt-8">
            <div className="flex flex-col items-start gap-3 w-full">
                <label htmlFor="email" className="text-white font-medium text-[14px]">Email</label>
                <input id="email" placeholder="you@example.com" type="email" className="bg-base w-full rounded-lg px-3 py-2.5 text-muted border border-muted/50 focus:border-gold focus:outline" />
            </div>
            <div className="flex flex-col items-start gap-3 w-full">
                <label htmlFor="password" className="text-white font-medium text-[14px]">Password</label>
                <input id="password" placeholder="At least 8 characters" type="password" className="bg-base w-full   rounded-lg px-3 py-2.5 text-muted border border-muted/50 focus:border-gold focus:outline" />
            </div>
                <button className="px-2 py-2 rounded-lg bg-gold text-base w-full mt-5 flex gap-2 items-center justify-center">Create account<ArrowRight /></button>
        </form>
    )
}