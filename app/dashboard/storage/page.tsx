"use client";

import { useState } from "react";
import { useApp } from "@/context/AppContext";
import { StorageCard } from "@/components/shared/StorageCard";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Modal } from "@/components/ui/Modal";
import { EmptyState } from "@/components/ui/EmptyState";
import { BENUE_LGAS } from "@/data/mockData";
import { Plus, Warehouse } from "lucide-react";

function genId() { return Math.random().toString(36).slice(2, 9); }

const featuresList = ["Pest control", "24hr security", "Loading dock", "Moisture control", "Ventilation", "Cold storage", "Loading bay"];

export default function DashboardStorage() {
  const { user, storage } = useApp();
  // Note: we'll use a local state add since AppContext doesn't have addStorage yet — easy to add
  const [facilities, setFacilities] = useState<StorageFacility[]>(storage.filter(s => s.ownerId === (user?.id ?? "demo-storage")));
  const [open, setOpen] = useState(false);
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>(["Pest control", "Security"]);
  const [form, setForm] = useState({
    facilityName: "", lga: user?.lga ?? "Makurdi", address: "",
    totalCapacity: "", availableCapacity: "", pricePerTonPerMonth: "",
  });
  const [error, setError] = useState("");

  const lgaOptions = BENUE_LGAS.map(l => ({ value: l, label: l }));

  function toggleFeature(f: string) {
    setSelectedFeatures(prev => prev.includes(f) ? prev.filter(x => x !== f) : [...prev, f]);
  }

  function submit() {
    setError("");
    if (!form.facilityName || !form.address || !form.totalCapacity || !form.availableCapacity || !form.pricePerTonPerMonth) {
      setError("Please fill in all required fields."); return;
    }
    const facility: StorageFacility = {
      id: genId(),
      ownerId: user?.id ?? "demo-storage",
      ownerName: user?.name ?? "My Storage",
      ownerPhone: user?.phone ?? "—",
      facilityName: form.facilityName,
      lga: form.lga, address: form.address,
      totalCapacityTons: Number(form.totalCapacity),
      availableCapacityTons: Number(form.availableCapacity),
      pricePerTonPerMonth: Number(form.pricePerTonPerMonth),
      features: selectedFeatures,
      isVerified: false,
      createdAt: new Date().toISOString(),
    };
    setFacilities(prev => [facility, ...prev]);
    setOpen(false);
    setForm({ facilityName: "", lga: user?.lga ?? "Makurdi", address: "", totalCapacity: "", availableCapacity: "", pricePerTonPerMonth: "" });
    setSelectedFeatures(["Pest control", "Security"]);
  }

  return (
    <div className="max-w-5xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="font-serif text-[22px] font-black text-soil tracking-tight">My Storage Facilities</h2>
          <p className="text-[#7A6550] text-[13.5px] mt-1">List your facilities so farmers can find and reserve space.</p>
        </div>
        <Button variant="primary" onClick={() => setOpen(true)} leftIcon={<Plus size={15} />}>Add Facility</Button>
      </div>

      {facilities.length === 0 ? (
        <EmptyState icon={Warehouse} title="No facilities listed yet"
          description="List your storage facilities so farmers across Benue can find and reserve space."
          action={{ label: "List First Facility", onClick: () => setOpen(true) }} />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {facilities.map(s => <StorageCard key={s.id} s={s} />)}
        </div>
      )}

      <Modal isOpen={open} onClose={() => setOpen(false)}
        title="List Storage Facility"
        description="Make your facility visible to farmers needing storage"
        size="lg"
        footer={
          <>
            <Button variant="ghost" size="sm" onClick={() => setOpen(false)}>Cancel</Button>
            <Button variant="primary" size="sm" onClick={submit}>Add Facility</Button>
          </>
        }>
        {error && <div className="bg-red-50 border border-red-200 text-red-700 text-[13px] font-medium px-4 py-2.5 rounded-xl mb-4">{error}</div>}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input label="Facility Name *" placeholder="e.g. Makurdi Central Warehouse" value={form.facilityName} onChange={e => setForm(p => ({ ...p, facilityName: e.target.value }))} />
          <Select label="LGA *" options={lgaOptions} value={form.lga} onChange={e => setForm(p => ({ ...p, lga: e.target.value }))} />
          <Input label="Address *" placeholder="e.g. High Level, Makurdi" value={form.address} onChange={e => setForm(p => ({ ...p, address: e.target.value }))} />
          <Input label="Price / ton / month (₦) *" type="number" placeholder="e.g. 3500" value={form.pricePerTonPerMonth} onChange={e => setForm(p => ({ ...p, pricePerTonPerMonth: e.target.value }))} />
          <Input label="Total Capacity (tons) *" type="number" placeholder="e.g. 500" value={form.totalCapacity} onChange={e => setForm(p => ({ ...p, totalCapacity: e.target.value }))} />
          <Input label="Available Space (tons) *" type="number" placeholder="e.g. 200" value={form.availableCapacity} onChange={e => setForm(p => ({ ...p, availableCapacity: e.target.value }))} />
        </div>
        <div className="mt-4">
          <label className="text-[13px] font-bold text-soil block mb-2">Facilities / Features</label>
          <div className="flex flex-wrap gap-2">
            {featuresList.map(f => (
              <button key={f} onClick={() => toggleFeature(f)}
                className={`px-3 py-1.5 rounded-full text-[12px] font-semibold border transition-all
                  ${selectedFeatures.includes(f) ? "bg-sage text-white border-sage" : "bg-white text-[#7A6550] border-[rgba(44,26,14,0.12)] hover:border-sage/40"}`}>
                {f}
              </button>
            ))}
          </div>
        </div>
      </Modal>
    </div>
  );
}
