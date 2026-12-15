import React from "react";
import MainTitle from "../components/title/mainTitle";
import AuthTabs from "../features/auth/auth.tabs";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-[radial-gradient(circle_at_center,#1d2030_0%,#0d0e12_70%)]">
            <div className="w-115 rounded-lg bg-card px-8 py-8 border border-muted/50">
                <MainTitle title="Welcome to Still" smallTitle="YOUR NEXT CHAPTER" />
                <AuthTabs/>
                {children}
            </div>
        </div>
    )
}