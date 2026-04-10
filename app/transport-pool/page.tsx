"use client";

import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { TransportCard } from "@/components/shared/TransportCard";
import { EmptyState } from "@/components/ui/EmptyState";
import { Select } from "@/components/ui/Select";
import { Input } from "@/components/ui/Input";
import { useApp } from "@/context/AppContext";
import { Truck } from "lucide-react";
import { BENUE_LGAS } from "@/data/mockData";
import { Search } from "lucide-react";

export default function TransportPoolPage() {
  const { transport } = useApp();
  const [search, setSearch] = useState("");
  const [origin, setOrigin] = useState("all");

  const filtered = transport.filter(t => {
    const matchSearch = t.ownerName.toLowerCase().includes(search.toLowerCase()) ||
                        t.destination.toLowerCase().includes(search.toLowerCase()) ||
                        t.origin.toLowerCase().includes(search.toLowerCase());
    const matchOrigin = origin === "all" || t.origin === origin;
    return matchSearch && matchOrigin;
  });

  const lgaOptions = [{ value: "all", label: "All Origins" }, ...BENUE_LGAS.map(l => ({ value: l, label: l }))];

  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-16 bg-cream">
        <div className="bg-gradient-to-br from-[#1a3a5c] to-[#2e6fad] pt-16 pb-14 px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-[11px] font-bold tracking-[2.5px] uppercase text-white/50 mb-3">✦ Transport Pool</div>
            <h1 className="font-serif text-[clamp(34px,4vw,52px)] font-black text-white tracking-[-2px] leading-[1.1] mb-3">
              Available Trucks
            </h1>
            <p className="text-[15px] text-white/55 max-w-lg leading-relaxed">
              Connect directly with truck owners offering routes across Benue State and beyond — no middlemen.
            </p>
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-6 -mt-6">
          <div className="bg-white rounded-2xl p-5 shadow-[0_8px_32px_rgba(44,26,14,0.1)] flex flex-col sm:flex-row gap-3">
            <Input placeholder="Search owner, origin or destination..." value={search} onChange={e => setSearch(e.target.value)} leftIcon={<Search size={15} />} />
            <Select options={lgaOptions} value={origin} onChange={e => setOrigin(e.target.value)} fullWidth={false} className="min-w-[180px]" />
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-6 py-10">
          {filtered.length === 0 ? (
            <EmptyState icon={Truck} title="No trucks available" description="No transport listings match your search. Try changing your filters." />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filtered.map(t => <TransportCard key={t.id} t={t} />)}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
