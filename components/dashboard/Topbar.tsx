"use client";

import { usePathname } from "next/navigation";
import { Menu, Bell, Tractor, Users, Truck, Store, SquarePercent, type LucideIcon } from "lucide-react";
import { useApp } from "@/context/AppContext";
import type { UserRole } from "@/types";

const pageTitles: Record<string, { title: string; subtitle: string }> = {
  "/dashboard/overview":  { title: "Overview",      subtitle: "Welcome back to your dashboard" },
  "/dashboard/harvests":  { title: "My Harvests",   subtitle: "Manage your harvest announcements" },
  "/dashboard/listings":  { title: "My Listings",   subtitle: "Manage your produce for sale" },
  "/dashboard/transport": { title: "My Trucks",     subtitle: "Manage your transport listings" },
  "/dashboard/storage":   { title: "My Storage",    subtitle: "Manage your storage facilities" },
  "/dashboard/prices":    { title: "Submit Prices", subtitle: "Submit real-time market prices" },
};

const roleIcons: Record<UserRole, LucideIcon> = {
  farmer:        Tractor,
  buyer:         Users,
  transporter:   Truck,
  storage_owner: Store,
  agent:         SquarePercent,
};

interface TopbarProps {
  onMenuClick: () => void;
}

export function Topbar({ onMenuClick }: TopbarProps) {
  const { user } = useApp();
  const pathname = usePathname();
  const page = pageTitles[pathname] ?? { title: "Dashboard", subtitle: "" };

  return (
    <header className="h-16 flex items-center justify-between px-6 bg-white border-b border-[rgba(44,26,14,0.07)] flex-shrink-0">
      <div className="flex items-center gap-4">
        <button onClick={onMenuClick}
          className="lg:hidden w-9 h-9 flex items-center justify-center rounded-xl hover:bg-mist text-soil transition-colors">
          <Menu size={19} />
        </button>
        <div>
          <h1 className="font-serif text-[18px] font-bold text-soil tracking-tight leading-tight">{page.title}</h1>
          <p className="text-[12px] text-[#7A6550] hidden sm:block">{page.subtitle}</p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button className="relative w-9 h-9 flex items-center justify-center rounded-xl hover:bg-mist text-[#7A6550] transition-colors">
          <Bell size={17} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-amber rounded-full" />
        </button>

        {user && (() => {
          const RoleIcon = roleIcons[user.role];
          return (
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 bg-[rgba(90,122,58,0.1)] rounded-xl flex items-center justify-center">
              </div>
              <div className="hidden sm:block">
                <div className="text-[13px] font-semibold text-soil leading-tight">{user.name.split(" ")[0]}</div>
                <div className="text-[11px] text-[#7A6550] capitalize">{user.lga}</div>
              </div>
            </div>
          );
        })()}
      </div>
    </header>
  );
}
