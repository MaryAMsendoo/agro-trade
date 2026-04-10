"use client";

import Link from "next/link";
import { useApp } from "@/context/AppContext";
import { Card } from "@/components/ui/Card";
import { PriceRow } from "@/components/shared/PriceRow";
import {
  Radio, ShoppingBasket, Truck, Warehouse,
  BarChart3, ArrowRight, TrendingUp, Sprout,
  type LucideIcon,
} from "lucide-react";

function StatCard({ icon: Icon, color, iconColor, label, value, sub }: {
  icon: LucideIcon; color: string; iconColor: string; label: string; value: string | number; sub?: string;
}) {
  return (
    <Card className="flex items-center gap-4">
      <div className={`w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 ${color}`}>
        <Icon size={20} className={iconColor} />
      </div>
      <div>
        <div className="font-serif text-[26px] font-black text-soil tracking-tight leading-none mb-0.5">{value}</div>
        <div className="text-[12.5px] text-[#7A6550] font-medium">{label}</div>
        {sub && <div className="text-[11px] text-sage font-semibold mt-0.5">{sub}</div>}
      </div>
    </Card>
  );
}

type UserRole = "farmer" | "buyer" | "transporter" | "storage_owner" | "agent";

const quickLinks: Record<UserRole, { href: string; icon: LucideIcon; label: string; color: string }[]> = {
  farmer:        [
    { href: "/dashboard/harvests", icon: Radio,          label: "Announce Harvest", color: "bg-amber text-white" },
    { href: "/dashboard/listings", icon: ShoppingBasket, label: "List Produce",      color: "bg-sage text-white" },
    { href: "/harvest-radar",      icon: Radio,          label: "Browse Harvests",   color: "bg-mist text-soil" },
    { href: "/market-prices",      icon: BarChart3,      label: "Check Prices",      color: "bg-mist text-soil" },
  ],
  buyer:         [
    { href: "/harvest-radar",      icon: Radio,          label: "Harvest Radar",     color: "bg-amber text-white" },
    { href: "/market-prices",      icon: BarChart3,      label: "Market Prices",     color: "bg-sage text-white" },
    { href: "/transport-pool",     icon: Truck,          label: "Find Transport",    color: "bg-mist text-soil" },
    { href: "/storage-finder",     icon: Warehouse,      label: "Find Storage",      color: "bg-mist text-soil" },
  ],
  transporter:   [
    { href: "/dashboard/transport", icon: Truck,         label: "My Trucks",         color: "bg-amber text-white" },
    { href: "/transport-pool",      icon: Truck,         label: "Browse Pool",       color: "bg-mist text-soil" },
  ],
  storage_owner: [
    { href: "/dashboard/storage",  icon: Warehouse,      label: "My Facilities",     color: "bg-amber text-white" },
    { href: "/storage-finder",     icon: Warehouse,      label: "Browse Storage",    color: "bg-mist text-soil" },
  ],
  agent:         [
    { href: "/dashboard/prices",   icon: BarChart3,      label: "Submit Price",      color: "bg-amber text-white" },
    { href: "/market-prices",      icon: BarChart3,      label: "All Prices",        color: "bg-mist text-soil" },
  ],
};

export default function OverviewPage() {
  const { user, harvests, listings, transport, storage, marketPrices } = useApp();

  const role      = (user?.role ?? "farmer") as UserRole;
  const firstName = user?.name.split(" ")[0] ?? "there";
  const actions   = quickLinks[role] ?? quickLinks.farmer;

  const stats: { icon: LucideIcon; color: string; iconColor: string; label: string; value: number; sub: string }[] = [
    { icon: Radio,     color: "bg-[rgba(212,112,10,0.1)]",  iconColor: "text-amber", label: "Total Harvests",     value: harvests.length,                              sub: `${harvests.filter(h => h.status === "ready").length} ready now` },
    { icon: BarChart3, color: "bg-[rgba(90,122,58,0.1)]",   iconColor: "text-sage",  label: "Market Prices",      value: marketPrices.length,                          sub: "Updated today" },
    { icon: Truck,     color: "bg-[rgba(44,26,14,0.08)]",   iconColor: "text-bark",  label: "Trucks Available",   value: transport.filter(t => t.isAvailable).length,  sub: "Across Benue" },
    { icon: Warehouse, color: "bg-[rgba(74,44,18,0.08)]",   iconColor: "text-bark",  label: "Storage Facilities", value: storage.length,                               sub: `${storage.filter(s => s.isVerified).length} verified` },
  ];

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-8">
        <h2 className="font-serif text-[clamp(22px,3vw,30px)] font-black text-soil tracking-tight">
          Good day, {firstName}
        </h2>
        <p className="text-[#7A6550] text-[14px] mt-1">Here&apos;s what&apos;s happening on agrotrade today.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map(s => <StatCard key={s.label} {...s} />)}
      </div>

      {/* Quick actions */}
      <div className="mb-8">
        <h3 className="font-serif text-[16px] font-bold text-soil mb-4">Quick Actions</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {actions.map(({ href, icon: Icon, label, color }) => (
            <Link key={`${href}-${label}`} href={href}
              className={`flex flex-col items-center justify-center gap-2.5 py-5 px-3 rounded-2xl font-semibold text-[13px] text-center transition-all hover:-translate-y-1 hover:shadow-[0_8px_24px_rgba(44,26,14,0.12)] ${color}`}>
              <Icon size={22} />
              {label}
            </Link>
          ))}
        </div>
      </div>

      {/* Bottom grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <TrendingUp size={16} className="text-sage" />
              <h3 className="font-serif text-[16px] font-bold text-soil">Latest Prices</h3>
            </div>
            <Link href="/market-prices" className="text-[12.5px] font-semibold text-sage flex items-center gap-1 hover:text-[#4a6830]">
              View all <ArrowRight size={13} />
            </Link>
          </div>
          {marketPrices.slice(0, 4).map(p => <PriceRow key={p.id} price={p} />)}
        </Card>

        <Card>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Sprout size={16} className="text-sage" />
              <h3 className="font-serif text-[16px] font-bold text-soil">Recent Harvests</h3>
              <span className="flex items-center gap-1 text-[10px] font-bold text-sage bg-[rgba(90,122,58,0.1)] px-2 py-0.5 rounded-full">
                <span className="w-1.5 h-1.5 rounded-full bg-sage animate-pulse-dot inline-block" /> Live
              </span>
            </div>
            <Link href="/harvest-radar" className="text-[12.5px] font-semibold text-sage flex items-center gap-1 hover:text-[#4a6830]">
              View all <ArrowRight size={13} />
            </Link>
          </div>
          <div className="flex flex-col gap-3">
            {harvests.slice(0, 4).map(h => {
              const statusStyle = h.status === "ready"
                ? "bg-[rgba(90,122,58,0.1)] text-sage"
                : h.status === "soon"
                  ? "bg-[rgba(212,112,10,0.1)] text-amber"
                  : "bg-[rgba(44,26,14,0.07)] text-[#7A6550]";
              return (
                <div key={h.id} className="flex items-center justify-between py-3 border-b border-dashed border-[rgba(44,26,14,0.08)] last:border-0">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-sage/10 flex items-center justify-center flex-shrink-0">
                      <Sprout size={15} className="text-sage" />
                    </div>
                    <div>
                      <div className="text-[13px] font-semibold text-soil">{h.crop} — {h.quantity} {h.unit}</div>
                      <div className="text-[11.5px] text-[#7A6550]">{h.farmerName} · {h.lga}</div>
                    </div>
                  </div>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${statusStyle}`}>
                    {h.status.toUpperCase()}
                  </span>
                </div>
              );
            })}
          </div>
        </Card>
      </div>
    </div>
  );
}
