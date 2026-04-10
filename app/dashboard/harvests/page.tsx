"use client";

import { useState } from "react";
import { useApp } from "@/context/AppContext";
import { HarvestCard } from "@/components/shared/HarvestCard";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Modal } from "@/components/ui/Modal";
import { EmptyState } from "@/components/ui/EmptyState";
import { BENUE_LGAS, CROPS } from "@/data/mockData";
import { Plus } from "lucide-react";
import type { HarvestAnnouncement } from "@/types";

function genId() { return Math.random().toString(36).slice(2, 9); }

export default function DashboardHarvests() {
  const { user, harvests, addHarvest } = useApp();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    crop: "Maize", quantity: "", unit: "bags",
    expectedPrice: "", lga: user?.lga ?? "Makurdi",
    location: "", harvestDate: "", contactPhone: user?.phone ?? "", description: "",
  });
  const [error, setError] = useState("");

  const cropOptions = CROPS.map(c => ({ value: c.name, label: `${c.emoji} ${c.name}` }));
  const lgaOptions  = BENUE_LGAS.map(l => ({ value: l, label: l }));
  const unitOptions = ["bags", "tubers", "tons", "kg", "crates"].map(u => ({ value: u, label: u }));

  // Only show logged-in user's own harvests
  const myHarvests = harvests.filter(h => h.farmerId === (user?.id ?? "local-user") || h.farmerId.startsWith("demo") || h.farmerId === "local-user");

  function submit() {
    setError("");
    if (!form.quantity || !form.expectedPrice || !form.harvestDate || !form.contactPhone || !form.location) {
      setError("Please fill in all required fields."); return;
    }
    const crop = CROPS.find(c => c.name === form.crop);
    const harvest: HarvestAnnouncement = {
      id: genId(),
      farmerId: user?.id ?? "local-user",
      farmerName: user?.name ?? "My Farm",
      crop: form.crop, emoji: crop?.emoji ?? "🌾",
      quantity: Number(form.quantity), unit: form.unit,
      expectedPrice: Number(form.expectedPrice),
      priceUnit: form.unit.replace(/s$/, "") || "unit",
      lga: form.lga, location: form.location,
      harvestDate: form.harvestDate,
      status: new Date(form.harvestDate) <= new Date() ? "ready" : "upcoming",
      contactPhone: form.contactPhone,
      description: form.description,
      createdAt: new Date().toISOString(),
    };
    addHarvest(harvest);
    setOpen(false);
    setForm({ crop: "Maize", quantity: "", unit: "bags", expectedPrice: "", lga: user?.lga ?? "Makurdi", location: "", harvestDate: "", contactPhone: user?.phone ?? "", description: "" });
  }

  return (
    <div className="max-w-5xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="font-serif text-[22px] font-black text-soil tracking-tight">Harvest Announcements</h2>
          <p className="text-[#7A6550] text-[13.5px] mt-1">Let buyers know what&apos;s coming from your farm.</p>
        </div>
        <Button variant="amber" onClick={() => setOpen(true)} leftIcon={<Plus size={15} />}>
          Announce Harvest
        </Button>
      </div>

      {myHarvests.length === 0 ? (
        <EmptyState title="No harvest announcements yet"
          description="Post your first harvest so buyers can plan purchases and contact you in advance."
          action={{ label: "Announce First Harvest", onClick: () => setOpen(true) }} />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {myHarvests.map(h => <HarvestCard key={h.id} harvest={h} />)}
        </div>
      )}

      <Modal isOpen={open} onClose={() => setOpen(false)}
        title="Announce Harvest"
        description="Let buyers know what's coming from your farm"
        size="lg"
        footer={
          <>
            <Button variant="ghost" size="sm" onClick={() => setOpen(false)}>Cancel</Button>
            <Button variant="amber" size="sm" onClick={submit}>Post Announcement</Button>
          </>
        }>
        {error && <div className="bg-red-50 border border-red-200 text-red-700 text-[13px] font-medium px-4 py-2.5 rounded-xl mb-4">{error}</div>}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Select label="Crop *" options={cropOptions} value={form.crop} onChange={e => setForm(p => ({ ...p, crop: e.target.value }))} />
          <Select label="Unit *" options={unitOptions} value={form.unit} onChange={e => setForm(p => ({ ...p, unit: e.target.value }))} />
          <Input label="Quantity *" type="number" placeholder="e.g. 200" value={form.quantity} onChange={e => setForm(p => ({ ...p, quantity: e.target.value }))} />
          <Input label="Expected Price (₦) *" type="number" placeholder="e.g. 18000" value={form.expectedPrice} onChange={e => setForm(p => ({ ...p, expectedPrice: e.target.value }))} />
          <Select label="LGA *" options={lgaOptions} value={form.lga} onChange={e => setForm(p => ({ ...p, lga: e.target.value }))} />
          <Input label="Town / Location *" placeholder="e.g. Aliade town" value={form.location} onChange={e => setForm(p => ({ ...p, location: e.target.value }))} />
          <Input label="Harvest Date *" type="date" value={form.harvestDate} onChange={e => setForm(p => ({ ...p, harvestDate: e.target.value }))} />
          <Input label="Contact Phone *" type="tel" placeholder="e.g. 08012345678" value={form.contactPhone} onChange={e => setForm(p => ({ ...p, contactPhone: e.target.value }))} />
        </div>
        <div className="mt-4">
          <Input label="Description (optional)" placeholder="Any extra details for buyers..." value={form.description} onChange={e => setForm(p => ({ ...p, description: e.target.value }))} />
        </div>
      </Modal>
    </div>
  );
}
