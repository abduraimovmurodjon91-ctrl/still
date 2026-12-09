import React from "react";
import SideBar from "../components/layout/sidebar";

export default function AppLayout({children}: {children:React.ReactNode}) {
    return (
        <div className="flex min-h-dvh">
            <SideBar/>
            <main className="min-w-0 flex-1 p-6">{children}</main>
        </div>
    )
}