"use client"
import Link from "next/link"
import { usePathname } from "next/navigation";

export default function AuthTabs() {
    const pathName = usePathname()
    return (
        <div className="w-full bg-base flex gap-2 px-2 py-2 mt-7 rounded-lg">
            <Link href="/login" className={`${pathName === "/login" ? "bg-card" : ""} px-2 py-2 rounded-lg text-white w-full text-center`}>Login</Link>
            <Link href="/signup" className={`${pathName === "/signup" ? "bg-card" : ""} px-2 py-2 rounded-lg text-white w-full text-center`}>Sign Up</Link>
        </div>
    )
}