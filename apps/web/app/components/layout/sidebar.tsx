"use client"

import { cn } from "@/app/lib/utils";
import { Menu } from "lucide-react";
import { useState } from "react";
import { navItems } from "./nav-items";
import { NavLink } from "./nav-link";
import Image from "next/image";
import Logo from "../../../public/logo.png"

export default function SideBar() {
    const [collapsed, setCollapsed] = useState(false)
    return (
        <aside className={cn("sticky top-0 py-4 flex h-dvh shrink-0 flex-col border-r border-muted bg-card transition-[width] duration-300 items-start", collapsed ? "w-20 px-1 items-center" : "w-65 px-2")}>
            <div className="flex gap-2 items-center">
                <Image loading="eager" src={Logo} width={50} height={50} alt="logo" />
                {!collapsed && <h1 className="text-3xl mt-5 flex  gap-1 font-semibold">still <span className="text-gold">.</span></h1>}
            </div>
            {!collapsed && <p className="text-muted text-[16px] mt-5 font-medium flex items-center justify-center">YOUR SPACE TO THINK</p>}
            <nav className={`flex flex-col gap-3 px-2 mt-5 ${collapsed ? "w-auto" : "w-full"}`}>
                {navItems.map((item) => (
                    <NavLink key={item.href} item={item} collapsed={collapsed} />
                ))}
                <div className="p-2 absolute bottom-20 flex items-center gap-2">
                    <button type="button" onClick={() => setCollapsed((c) => !c)} aria-label={collapsed ? "Expend sidebar" : "Collapse sidebar"} className="rounded-lg duration-300 hover-text-white"><Menu /></button>
                    {!collapsed && <p className="capitalize text-muted text-[16px] font-medium">collapsed navbar</p>}
                </div>
            </nav>
        </aside>
    )
}

