"use client";

import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { StorageCard } from "@/components/shared/StorageCard";
import { EmptyState } from "@/components/ui/EmptyState";
import { Select } from "@/components/ui/Select";
import { Input } from "@/components/ui/Input";
import { useApp } from "@/context/AppContext";
import { Warehouse } from "lucide-react";
import { BENUE_LGAS } from "@/data/mockData";
import { Search } from "lucide-react";

export default function StorageFinderPage() {
  const { storage } = useApp();
  const [search, setSearch] = useState("");
  const [lga, setLga]       = useState("all");

  const filtered = storage.filter(s => {
    const matchSearch = s.facilityName.toLowerCase().includes(search.toLowerCase()) ||
                        s.ownerName.toLowerCase().includes(search.toLowerCase());
    const matchLga    = lga === "all" || s.lga === lga;
    return matchSearch && matchLga;
  });

  const lgaOptions = [{ value: "all", label: "All LGAs" }, ...BENUE_LGAS.map(l => ({ value: l, label: l }))];

  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-16 bg-cream">
        <div className="bg-gradient-to-br from-[#4a2c12] to-[#8a5a28] pt-16 pb-14 px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-[11px] font-bold tracking-[2.5px] uppercase text-white/50 mb-3">✦ Storage Finder</div>
            <h1 className="font-serif text-[clamp(34px,4vw,52px)] font-black text-white tracking-[-2px] leading-[1.1] mb-3">
              Find Storage Near You
            </h1>
            <p className="text-[15px] text-white/55 max-w-lg leading-relaxed">
              Locate verified storage facilities across Benue State. Reserve space before harvest to prevent post-harvest losses.
            </p>
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-6 -mt-6">
          <div className="bg-white rounded-2xl p-5 shadow-[0_8px_32px_rgba(44,26,14,0.1)] flex flex-col sm:flex-row gap-3">
            <Input placeholder="Search facility name or owner..." value={search} onChange={e => setSearch(e.target.value)} leftIcon={<Search size={15} />} />
            <Select options={lgaOptions} value={lga} onChange={e => setLga(e.target.value)} fullWidth={false} className="min-w-[180px]" />
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-6 py-10">
          {filtered.length === 0 ? (
            <EmptyState icon={Warehouse} title="No storage found" description="No facilities match your search. Try a different LGA or search term." />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filtered.map(s => <StorageCard key={s.id} s={s} />)}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
