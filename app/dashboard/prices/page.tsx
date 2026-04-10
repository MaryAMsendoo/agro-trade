"use client";

import { useState } from "react";
import { useApp } from "@/context/AppContext";
import { PriceRow } from "@/components/shared/PriceRow";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Modal } from "@/components/ui/Modal";
import { Card } from "@/components/ui/Card";
import { BENUE_LGAS, CROPS } from "@/data/mockData";
import { Plus, BarChart3 } from "lucide-react";
import type { MarketPrice } from "@/types";

function genId() { return Math.random().toString(36).slice(2, 9); }

const marketNames: Record<string, string[]> = {
  Makurdi:     ["Wurukum Market", "North Bank Market", "Modern Market", "Wadata Market"],
  Gboko:       ["Gboko Central Market", "Gboko Main Market"],
  Otukpo:      ["Otukpo Main Market", "Old Township Market"],
  "Katsina-Ala": ["Katsina-Ala Market"],
  Ushongo:     ["Lessel Market", "Ushongo Market"],
};

export default function DashboardPrices() {
  const { user, marketPrices, addPrice } = useApp();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    crop: "Maize", lga: user?.lga ?? "Makurdi",
    marketName: "", pricePerUnit: "", unit: "100kg bag",
    trend: "stable" as "up" | "down" | "stable", trendPercent: "0",
  });
  const [error, setError] = useState("");

  const cropOptions    = CROPS.map(c => ({ value: c.name, label: `${c.emoji} ${c.name}` }));
  const lgaOptions     = BENUE_LGAS.map(l => ({ value: l, label: l }));
  const trendOptions   = [{ value: "up", label: "▲ Price up" }, { value: "down", label: "▼ Price down" }, { value: "stable", label: "— Stable" }];
  const unitOptions    = ["100kg bag", "50kg bag", "tuber", "crate", "ton", "kg"].map(u => ({ value: u, label: u }));
  const marketOptions  = (marketNames[form.lga] ?? ["General Market"]).map(m => ({ value: m, label: m }));

  // Recent prices submitted by this agent
  const myPrices = marketPrices.slice(0, 10);

  function submit() {
    setError("");
    if (!form.marketName || !form.pricePerUnit) {
      setError("Please fill in all required fields."); return;
    }
    const crop = CROPS.find(c => c.name === form.crop);
    const price: MarketPrice = {
      id: genId(),
      crop: form.crop, emoji: crop?.emoji ?? "🌾",
      marketName: form.marketName, lga: form.lga,
      pricePerUnit: Number(form.pricePerUnit), unit: form.unit,
      trend: form.trend, trendPercent: Number(form.trendPercent),
      submittedBy: user?.name ?? "Agent",
      submittedAt: new Date().toISOString(),
    };
    addPrice(price);
    setOpen(false);
    setForm({ crop: "Maize", lga: user?.lga ?? "Makurdi", marketName: "", pricePerUnit: "", unit: "100kg bag", trend: "stable", trendPercent: "0" });
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="font-serif text-[22px] font-black text-soil tracking-tight">Submit Market Prices</h2>
          <p className="text-[#7A6550] text-[13.5px] mt-1">Report real-time prices from your market to help farmers trade better.</p>
        </div>
        <Button variant="amber" onClick={() => setOpen(true)} leftIcon={<Plus size={15} />}>Submit Price</Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        {[
          { label: "Total Prices", value: marketPrices.length,  color: "bg-[rgba(90,122,58,0.1)] text-sage" },
          { label: "Markets Covered", value: Array.from(new Set(marketPrices.map(p => p.marketName))).length, color: "bg-[rgba(212,112,10,0.1)] text-amber" },
          { label: "LGAs Covered",   value: Array.from(new Set(marketPrices.map(p => p.lga))).length, color: "bg-[rgba(44,26,14,0.07)] text-[#7A6550]" },
        ].map(s => (
          <Card key={s.label} className="text-center">
            <div className={`text-[28px] font-serif font-black ${s.color.split(" ")[1]} mb-1`}>{s.value}</div>
            <div className="text-[12px] text-[#7A6550] font-medium">{s.label}</div>
          </Card>
        ))}
      </div>

      {/* Recent prices */}
      <Card>
        <div className="flex items-center gap-2 mb-4">
          <BarChart3 size={16} className="text-sage" />
          <h3 className="font-serif text-[16px] font-bold text-soil">All Market Prices</h3>
        </div>
        {myPrices.map(p => <PriceRow key={p.id} price={p} />)}
      </Card>

      <Modal isOpen={open} onClose={() => setOpen(false)}
        title="Submit Market Price"
        description="Report the current price for a crop in your market"
        size="md"
        footer={
          <>
            <Button variant="ghost" size="sm" onClick={() => setOpen(false)}>Cancel</Button>
            <Button variant="amber" size="sm" onClick={submit}>Submit Price</Button>
          </>
        }>
        {error && <div className="bg-red-50 border border-red-200 text-red-700 text-[13px] font-medium px-4 py-2.5 rounded-xl mb-4">{error}</div>}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Select label="Crop *" options={cropOptions} value={form.crop} onChange={e => setForm(p => ({ ...p, crop: e.target.value }))} />
          <Select label="Unit *" options={unitOptions} value={form.unit} onChange={e => setForm(p => ({ ...p, unit: e.target.value }))} />
          <Select label="LGA / Town *" options={lgaOptions} value={form.lga} onChange={e => setForm(p => ({ ...p, lga: e.target.value, marketName: "" }))} />
          <Select label="Market Name *" options={marketOptions} value={form.marketName} onChange={e => setForm(p => ({ ...p, marketName: e.target.value }))} />
          <Input label="Current Price (₦) *" type="number" placeholder="e.g. 18500" value={form.pricePerUnit} onChange={e => setForm(p => ({ ...p, pricePerUnit: e.target.value }))} />
          <Select label="Price Trend *" options={trendOptions} value={form.trend} onChange={e => setForm(p => ({ ...p, trend: e.target.value as "up" | "down" | "stable" }))} />
          {form.trend !== "stable" && (
            <Input label="Change %" type="number" placeholder="e.g. 4.2" value={form.trendPercent} onChange={e => setForm(p => ({ ...p, trendPercent: e.target.value }))} />
          )}
        </div>
      </Modal>
    </div>
  );
}
