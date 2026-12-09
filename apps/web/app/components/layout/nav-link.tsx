"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { NavItem } from "./nav-items";
import { cn } from "@/app/lib/utils";

type NavLinkProps = { item: NavItem; collapsed: boolean };

export function NavLink({ item, collapsed }: NavLinkProps) {
  const pathname = usePathname();
  const isActive =
    item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
  const Icon = item.icon;

  return (
    <Link
      href={item.href}
      aria-current={isActive ? "page" : undefined}
      title={collapsed ? item.label : undefined}
      className={cn(
        "flex items-center gap-3 rounded-lg px-2 py-2 text-sm transition-colors",
        isActive
          ? "bg-gold/10 px-2 py-2 w-full text-gold"
          : "text-muted hover:bg-surface-2 hover:text-white hover:bg-line duration-300",
      )}
    >
      <Icon className="size-5 shrink-0" />
      <span className={cn(collapsed && "sr-only", "text-[18px]")} >{item.label}</span>
    </Link>
  );

}