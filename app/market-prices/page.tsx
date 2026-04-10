"use client";

import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PriceRow } from "@/components/shared/PriceRow";
import { EmptyState } from "@/components/ui/EmptyState";
import { Select } from "@/components/ui/Select";
import { Input } from "@/components/ui/Input";
import { useApp } from "@/context/AppContext";
import { BENUE_LGAS } from "@/data/mockData";
import { Search, BarChart3 } from "lucide-react";

export default function MarketPricesPage() {
  const { marketPrices } = useApp();
  const [search, setSearch] = useState("");
  const [lga, setLga] = useState("all");

  const filtered = marketPrices.filter(p => {
    const matchSearch = p.crop.toLowerCase().includes(search.toLowerCase()) ||
                        p.marketName.toLowerCase().includes(search.toLowerCase());
    const matchLga = lga === "all" || p.lga === lga;
    return matchSearch && matchLga;
  });

  const lgaOptions = [
    { value: "all", label: "All LGAs" },
    ...BENUE_LGAS.map(l => ({ value: l, label: l })),
  ];

  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-16 bg-cream">
        {/* Header */}
        <div className="bg-soil pt-16 pb-14 px-6">
          <div className="max-w-4xl mx-auto">
            <div className="text-[11px] font-bold tracking-[2.5px] uppercase text-harvest mb-3">✦ Live Data</div>
            <h1 className="font-serif text-[clamp(34px,4vw,52px)] font-black text-white tracking-[-2px] leading-[1.1] mb-3">
              Market Prices
            </h1>
            <p className="text-[15px] text-white/50 leading-relaxed max-w-lg">
              Real-time crop prices submitted by field agents from major markets across Benue State.
            </p>
          </div>
        </div>

        {/* Filters */}
        <div className="max-w-4xl mx-auto px-6 -mt-6">
          <div className="bg-white rounded-2xl p-5 shadow-[0_8px_32px_rgba(44,26,14,0.1)] flex flex-col sm:flex-row gap-3">
            <Input
              placeholder="Search crop or market..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              leftIcon={<Search size={15} />}
            />
            <Select
              options={lgaOptions}
              value={lga}
              onChange={e => setLga(e.target.value)}
              fullWidth={false}
              className="min-w-[180px]"
            />
          </div>
        </div>

        {/* Results */}
        <div className="max-w-4xl mx-auto px-6 py-10">
          {filtered.length === 0 ? (
            <EmptyState
              icon={BarChart3}
              title="No prices found"
              description="Try adjusting your search or filter to find crop prices."
            />
          ) : (
            <div className="bg-white rounded-2xl p-6 shadow-[0_2px_16px_rgba(44,26,14,0.05)] border border-[rgba(44,26,14,0.06)]">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <BarChart3 size={16} className="text-sage" />
                  <span className="text-[13px] font-semibold text-soil">{filtered.length} prices found</span>
                </div>
                <span className="text-[11.5px] text-[#7A6550]">Updated today</span>
              </div>
              {filtered.map(p => <PriceRow key={p.id} price={p} />)}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
