"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Wheat, LayoutDashboard, Radio, ShoppingBasket,
  BarChart3, Truck, Warehouse, LogOut, X, ChevronRight,
  Tractor, Users, Store, SquarePercent, MapPin,
  type LucideIcon,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import type { UserRole } from "@/types";
import Image from "next/image";

interface NavItem {
  href:   string;
  label:  string;
  icon:   React.ElementType;
  roles?: UserRole[];
}

const navItems: NavItem[] = [
  { href: "/dashboard/overview",  label: "Overview",        icon: LayoutDashboard },
  { href: "/dashboard/harvests",  label: "My Harvests",     icon: Radio,           roles: ["farmer"] },
  { href: "/dashboard/listings",  label: "My Listings",     icon: ShoppingBasket,  roles: ["farmer"] },
  { href: "/dashboard/transport", label: "My Trucks",       icon: Truck,           roles: ["transporter"] },
  { href: "/dashboard/storage",   label: "My Storage",      icon: Warehouse,       roles: ["storage_owner"] },
  { href: "/dashboard/prices",    label: "Submit Prices",   icon: BarChart3,       roles: ["agent"] },
];

const roleColors: Record<UserRole, string> = {
  farmer:        "bg-[rgba(90,122,58,0.12)] text-sage",
  buyer:         "bg-[rgba(212,112,10,0.12)] text-amber",
  transporter:   "bg-[rgba(46,111,173,0.12)] text-blue-600",
  storage_owner: "bg-[rgba(74,44,18,0.1)] text-bark",
  agent:         "bg-[rgba(44,26,14,0.08)] text-[#7A6550]",
};

const roleIcons: Record<UserRole, LucideIcon> = {
  farmer:        Tractor,
  buyer:         Users,
  transporter:   Truck,
  storage_owner: Store,
  agent:         SquarePercent,
};

interface SidebarProps {
  onClose?: () => void;
}

export function Sidebar({ onClose }: SidebarProps) {
  const { user, logout } = useApp();
  const pathname = usePathname();
  const router = useRouter();

  function handleLogout() {
    logout();
    router.push("/login");
  }

  const visibleItems = navItems.filter(item =>
    !item.roles || (user && item.roles.includes(user.role))
  );

  return (
    <aside className="flex flex-col h-full bg-soil w-64 flex-shrink-0">
      {/* Logo */}
      <div className="flex items-center justify-between px-6 h-16 border-b border-white/[0.06] flex-shrink-0">
        <Link href="/" className="flex items-center gap-2.5">
         <div>
            <Image src="/logo2.png" alt="AgroTrade" width={100} height={24} />
         </div>
          
        </Link>
        {onClose && (
          <button onClick={onClose} className="text-white/40 hover:text-white transition-colors lg:hidden">
            <X size={18} />
          </button>
        )}
      </div>

      {/* User card */}
      {user && (
        <div className="mx-4 mt-4 bg-white/[0.05] rounded-xl p-4 flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-sage/20 flex items-center justify-center flex-shrink-0">
              {(() => { const RoleIcon = roleIcons[user.role]; return  })()}
            </div>
            <div className="min-w-0">
              <div className="text-[13.5px] font-semibold text-white truncate">{user.name}</div>
              <span className={`inline-flex items-center text-[10px] font-bold tracking-wide px-2 py-0.5 rounded-full mt-0.5 ${roleColors[user.role]}`}>
                {user.role.replace("_", " ").toUpperCase()}
              </span>
            </div>
          </div>
          <div className="flex items-center gap-1.5 mt-2.5 text-[11.5px] text-white/40">
            <MapPin size={11} /> {user.lga} LGA
          </div>
        </div>
      )}

      {/* Nav */}
      <nav className="flex-1 px-4 py-4 flex flex-col gap-1 overflow-y-auto">
        {visibleItems.map(({ href, label, icon: Icon }) => {
          const active = pathname === href;
          return (
            <Link key={href} href={href} onClick={onClose}
              className={`flex items-center gap-3 px-3.5 py-3 rounded-xl text-[13.5px] font-medium transition-all group
                ${active
                  ? "bg-sage text-white shadow-[0_2px_12px_rgba(90,122,58,0.4)]"
                  : "text-white/50 hover:text-white hover:bg-white/[0.07]"
                }`}>
              <Icon size={16} className={active ? "text-white" : "text-white/40 group-hover:text-white/70"} />
              <span className="flex-1">{label}</span>
              {active && <ChevronRight size={13} className="text-white/60" />}
            </Link>
          );
        })}
      </nav>

      {/* Logout */}
      <div className="px-4 pb-6 flex-shrink-0 border-t border-white/[0.06] pt-4">
        <button onClick={handleLogout}
          className="flex items-center gap-3 w-full px-3.5 py-3 rounded-xl text-[13.5px] font-medium text-white/40 hover:text-red-400 hover:bg-red-400/10 transition-all">
          <LogOut size={16} />
          Sign Out
        </button>
      </div>
    </aside>
  );
}
