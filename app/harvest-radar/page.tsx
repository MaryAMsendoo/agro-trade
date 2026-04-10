"use client";

import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HarvestCard } from "@/components/shared/HarvestCard";
import { EmptyState } from "@/components/ui/EmptyState";
import { Select } from "@/components/ui/Select";
import { Input } from "@/components/ui/Input";
import { useApp } from "@/context/AppContext";
import { Radio } from "lucide-react";
import { BENUE_LGAS, CROPS } from "@/data/mockData";
import { Search } from "lucide-react";
import type { HarvestStatus } from "@/types";

export default function HarvestRadarPage() {
  const { harvests } = useApp();
  const [search, setSearch]   = useState("");
  const [lga, setLga]         = useState("all");
  const [status, setStatus]   = useState("all");

  const filtered = harvests.filter(h => {
    const matchSearch = h.crop.toLowerCase().includes(search.toLowerCase()) ||
                        h.farmerName.toLowerCase().includes(search.toLowerCase());
    const matchLga    = lga    === "all" || h.lga    === lga;
    const matchStatus = status === "all" || h.status === status;
    return matchSearch && matchLga && matchStatus;
  });

  const lgaOptions = [{ value: "all", label: "All LGAs" }, ...BENUE_LGAS.map(l => ({ value: l, label: l }))];
  const statusOptions = [
    { value: "all",      label: "All Status" },
    { value: "ready",    label: "Ready Now"  },
    { value: "soon",     label: "Coming Soon" },
    { value: "upcoming", label: "Upcoming"   },
  ];

  const counts = {
    all:      harvests.length,
    ready:    harvests.filter(h => h.status === "ready").length,
    soon:     harvests.filter(h => h.status === "soon").length,
    upcoming: harvests.filter(h => h.status === "upcoming").length,
  };

  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-16 bg-cream">
        {/* Header */}
        <div className="bg-gradient-to-br from-[#3d5c1e] to-sage pt-16 pb-14 px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-[11px] font-bold tracking-[2.5px] uppercase text-white/50 mb-3">✦ Harvest Radar</div>
            <h1 className="font-serif text-[clamp(34px,4vw,52px)] font-black text-white tracking-[-2px] leading-[1.1] mb-3">
              Upcoming Harvests
            </h1>
            <p className="text-[15px] text-white/55 leading-relaxed max-w-lg">
              Farmers announce upcoming harvests so buyers can plan purchases and arrange logistics in advance.
            </p>

            {/* Status pills */}
            <div className="flex gap-3 mt-7 flex-wrap">
              {(["all","ready","soon","upcoming"] as const).map(s => (
                <button key={s} onClick={() => setStatus(s)}
                  className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-[12.5px] font-semibold transition-all
                    ${status === s ? "bg-white text-sage shadow-sm" : "bg-white/15 text-white/70 hover:bg-white/25"}`}>
                  {s === "all" ? "All" : s === "ready" ? "Ready" : s === "soon" ? "Soon" : "Upcoming"}
                  <span className={`text-[11px] font-bold px-1.5 py-0.5 rounded-full ${status === s ? "bg-sage/10 text-sage" : "bg-white/20 text-white/60"}`}>
                    {counts[s]}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="max-w-6xl mx-auto px-6 -mt-6">
          <div className="bg-white rounded-2xl p-5 shadow-[0_8px_32px_rgba(44,26,14,0.1)] flex flex-col sm:flex-row gap-3">
            <Input placeholder="Search crop or farmer..." value={search} onChange={e => setSearch(e.target.value)} leftIcon={<Search size={15} />} />
            <Select options={lgaOptions} value={lga} onChange={e => setLga(e.target.value)} fullWidth={false} className="min-w-[160px]" />
          </div>
        </div>

        {/* Grid */}
        <div className="max-w-6xl mx-auto px-6 py-10">
          {filtered.length === 0 ? (
            <EmptyState icon={Radio} title="No harvests found" description="Try changing your filters or check back soon for new harvest announcements." />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filtered.map(h => <HarvestCard key={h.id} harvest={h} />)}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
