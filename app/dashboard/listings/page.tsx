"use client";

import { useState } from "react";
import { useApp } from "@/context/AppContext";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Modal } from "@/components/ui/Modal";
import { EmptyState } from "@/components/ui/EmptyState";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { BENUE_LGAS, CROPS } from "@/data/mockData";
import { Plus, MapPin, Package, Phone, ShoppingBasket } from "lucide-react";
import type { ProduceListing } from "@/types";

function genId() { return Math.random().toString(36).slice(2, 9); }

export default function DashboardListings() {
  const { user, listings, addListing } = useApp();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    crop: "Maize", quantity: "", unit: "bags",
    pricePerUnit: "", lga: user?.lga ?? "Makurdi",
    location: "", description: "",
  });
  const [error, setError] = useState("");

  const cropOptions = CROPS.map(c => ({ value: c.name, label: `${c.emoji} ${c.name}` }));
  const lgaOptions  = BENUE_LGAS.map(l => ({ value: l, label: l }));
  const unitOptions = ["bags", "tubers", "tons", "kg", "crates"].map(u => ({ value: u, label: u }));

  const myListings = listings.filter(l => l.farmerId === (user?.id ?? "local-user") || l.farmerId.startsWith("f") || l.farmerId === "local-user");

  function submit() {
    setError("");
    if (!form.quantity || !form.pricePerUnit || !form.location) {
      setError("Please fill in all required fields."); return;
    }
    const crop = CROPS.find(c => c.name === form.crop);
    const listing: ProduceListing = {
      id: genId(),
      farmerId: user?.id ?? "local-user",
      farmerName: user?.name ?? "My Farm",
      farmerPhone: user?.phone ?? "—",
      crop: form.crop, emoji: crop?.emoji ?? "🌾",
      quantity: Number(form.quantity), unit: form.unit,
      pricePerUnit: Number(form.pricePerUnit),
      lga: form.lga, location: form.location,
      isAvailable: true, description: form.description,
      createdAt: new Date().toISOString(),
    };
    addListing(listing);
    setOpen(false);
    setForm({ crop: "Maize", quantity: "", unit: "bags", pricePerUnit: "", lga: user?.lga ?? "Makurdi", location: "", description: "" });
  }

  return (
    <div className="max-w-5xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="font-serif text-[22px] font-black text-soil tracking-tight">Produce Listings</h2>
          <p className="text-[#7A6550] text-[13.5px] mt-1">Crops you currently have available for sale.</p>
        </div>
        <Button variant="primary" onClick={() => setOpen(true)} leftIcon={<Plus size={15} />}>
          List Produce
        </Button>
      </div>

      {myListings.length === 0 ? (
        <EmptyState icon={ShoppingBasket} title="No listings yet"
          description="List your crops for sale so buyers across Benue can find and contact you directly."
          action={{ label: "Create First Listing", onClick: () => setOpen(true) }} />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {myListings.map(l => (
            <Card key={l.id} hover className="flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-[rgba(90,122,58,0.08)] flex items-center justify-center flex-shrink-0">
                    <ShoppingBasket size={20} className="text-sage" />
                  </div>
                  <div>
                    <h3 className="font-serif font-bold text-[16px] text-soil">{l.crop}</h3>
                    <p className="text-[12px] text-[#7A6550]">{l.farmerName}</p>
                  </div>
                </div>
                <Badge variant={l.isAvailable ? "green" : "muted"}>{l.isAvailable ? "AVAILABLE" : "SOLD"}</Badge>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="flex items-center gap-1.5 text-[12.5px] text-[#7A6550]">
                  <Package size={12} className="text-sage" /> {l.quantity} {l.unit}
                </div>
                <div className="flex items-center gap-1.5 text-[12.5px] text-[#7A6550]">
                  <MapPin size={12} className="text-sage" /> {l.lga}
                </div>
                <div className="flex items-center gap-1.5 text-[12.5px] text-[#7A6550] col-span-2">
                  <Phone size={12} className="text-sage" /> {l.farmerPhone}
                </div>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-[#F2EDE4]">
                <div>
                  <span className="font-serif text-[20px] font-bold text-soil">₦{l.pricePerUnit.toLocaleString()}</span>
                  <span className="text-[11.5px] text-[#7A6550] ml-1">/{l.unit.replace(/s$/, "")}</span>
                </div>
                <span className="text-[11px] text-[#7A6550]">
                  {new Date(l.createdAt).toLocaleDateString("en-NG", { day: "numeric", month: "short" })}
                </span>
              </div>
            </Card>
          ))}
        </div>
      )}

      <Modal isOpen={open} onClose={() => setOpen(false)}
        title="List Produce for Sale"
        description="Make your crops visible to buyers across Benue State"
        size="lg"
        footer={
          <>
            <Button variant="ghost" size="sm" onClick={() => setOpen(false)}>Cancel</Button>
            <Button variant="primary" size="sm" onClick={submit}>Create Listing</Button>
          </>
        }>
        {error && <div className="bg-red-50 border border-red-200 text-red-700 text-[13px] font-medium px-4 py-2.5 rounded-xl mb-4">{error}</div>}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Select label="Crop *" options={cropOptions} value={form.crop} onChange={e => setForm(p => ({ ...p, crop: e.target.value }))} />
          <Select label="Unit *" options={unitOptions} value={form.unit} onChange={e => setForm(p => ({ ...p, unit: e.target.value }))} />
          <Input label="Quantity *" type="number" placeholder="e.g. 100" value={form.quantity} onChange={e => setForm(p => ({ ...p, quantity: e.target.value }))} />
          <Input label="Price per unit (₦) *" type="number" placeholder="e.g. 18000" value={form.pricePerUnit} onChange={e => setForm(p => ({ ...p, pricePerUnit: e.target.value }))} />
          <Select label="LGA *" options={lgaOptions} value={form.lga} onChange={e => setForm(p => ({ ...p, lga: e.target.value }))} />
          <Input label="Location / Town *" placeholder="e.g. Gboko town" value={form.location} onChange={e => setForm(p => ({ ...p, location: e.target.value }))} />
        </div>
        <div className="mt-4">
          <Input label="Description (optional)" placeholder="Any extra details for buyers..." value={form.description} onChange={e => setForm(p => ({ ...p, description: e.target.value }))} />
        </div>
      </Modal>
    </div>
  );
}
