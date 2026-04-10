"use client";

import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HarvestCard } from "@/components/shared/HarvestCard";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Modal } from "@/components/ui/Modal";
import { EmptyState } from "@/components/ui/EmptyState";
import { useApp } from "@/context/AppContext";
import { BENUE_LGAS, CROPS } from "@/data/mockData";
import { Plus, Radio, ShoppingBasket, BarChart3, Wheat } from "lucide-react";
import type { HarvestAnnouncement, ProduceListing } from "@/types";

function genId() { return Math.random().toString(36).slice(2, 9); }

export default function FarmerDashboard() {
  const { harvests, listings, addHarvest, addListing } = useApp();
  const [tab, setTab] = useState<"harvests" | "listings">("harvests");

  // Harvest form
  const [harvestModal, setHarvestModal] = useState(false);
  const [hForm, setHForm] = useState({ crop: "Maize", emoji: "🌽", quantity: "", unit: "bags", expectedPrice: "", lga: "Makurdi", location: "", harvestDate: "", contactPhone: "", description: "" });

  // Listing form
  const [listingModal, setListingModal] = useState(false);
  const [lForm, setLForm] = useState({ crop: "Maize", emoji: "🌽", quantity: "", unit: "bags", pricePerUnit: "", lga: "Makurdi", location: "", description: "" });

  const cropOptions = CROPS.map(c => ({ value: c.name, label: `${c.emoji} ${c.name}` }));
  const lgaOptions  = BENUE_LGAS.map(l => ({ value: l, label: l }));
  const unitOptions = ["bags", "tubers", "tons", "kg", "crates"].map(u => ({ value: u, label: u }));

  function submitHarvest() {
    if (!hForm.quantity || !hForm.expectedPrice || !hForm.harvestDate || !hForm.contactPhone) return;
    const crop = CROPS.find(c => c.name === hForm.crop);
    const harvest: HarvestAnnouncement = {
      id: genId(), farmerId: "local-user", farmerName: "My Farm",
      crop: hForm.crop, emoji: crop?.emoji ?? "🌾",
      quantity: Number(hForm.quantity), unit: hForm.unit,
      expectedPrice: Number(hForm.expectedPrice), priceUnit: hForm.unit.slice(0, -1) || "unit",
      lga: hForm.lga, location: hForm.location,
      harvestDate: hForm.harvestDate, status: "upcoming",
      contactPhone: hForm.contactPhone, description: hForm.description,
      createdAt: new Date().toISOString(),
    };
    addHarvest(harvest);
    setHarvestModal(false);
    setHForm({ crop: "Maize", emoji: "🌽", quantity: "", unit: "bags", expectedPrice: "", lga: "Makurdi", location: "", harvestDate: "", contactPhone: "", description: "" });
  }

  function submitListing() {
    if (!lForm.quantity || !lForm.pricePerUnit || !lForm.location) return;
    const crop = CROPS.find(c => c.name === lForm.crop);
    const listing: ProduceListing = {
      id: genId(), farmerId: "local-user", farmerName: "My Farm",
      farmerPhone: "—",
      crop: lForm.crop, emoji: crop?.emoji ?? "🌾",
      quantity: Number(lForm.quantity), unit: lForm.unit,
      pricePerUnit: Number(lForm.pricePerUnit),
      lga: lForm.lga, location: lForm.location,
      isAvailable: true, description: lForm.description,
      createdAt: new Date().toISOString(),
    };
    addListing(listing);
    setListingModal(false);
    setLForm({ crop: "Maize", emoji: "🌽", quantity: "", unit: "bags", pricePerUnit: "", lga: "Makurdi", location: "", description: "" });
  }

  const tabs = [
    { id: "harvests", label: "Harvest Announcements", icon: Radio, count: harvests.length },
    { id: "listings", label: "Produce Listings",      icon: ShoppingBasket, count: listings.length },
  ] as const;

  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-16 bg-cream">
        {/* Header */}
        <div className="bg-gradient-to-br from-soil to-bark pt-16 pb-14 px-6">
          <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-start sm:items-end justify-between gap-6">
            <div>
              <div className="text-[11px] font-bold tracking-[2.5px] uppercase text-white/40 mb-3">✦ Farmer Dashboard</div>
              <h1 className="font-serif text-[clamp(30px,3.5vw,46px)] font-black text-white tracking-[-2px] leading-[1.1] mb-2">
                Your Farm Hub
              </h1>
              <p className="text-[14.5px] text-white/50">Manage your harvests and produce listings</p>
            </div>
            <div className="flex gap-3">
              <Button variant="amber" onClick={() => setHarvestModal(true)} leftIcon={<Plus size={15} />}>
                Announce Harvest
              </Button>
              <Button variant="outline" onClick={() => setListingModal(true)} leftIcon={<Plus size={15} />}
                className="!border-white/30 !text-white hover:!bg-white/10">
                List Produce
              </Button>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="max-w-6xl mx-auto px-6 pt-8">
          <div className="flex gap-1 bg-white rounded-xl p-1.5 shadow-[0_2px_12px_rgba(44,26,14,0.06)] border border-[rgba(44,26,14,0.05)] w-fit">
            {tabs.map(({ id, label, icon: Icon, count }) => (
              <button key={id} onClick={() => setTab(id)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-[13.5px] font-semibold transition-all
                  ${tab === id ? "bg-sage text-white shadow-sm" : "text-[#7A6550] hover:text-soil hover:bg-mist"}`}>
                <Icon size={14} />
                {label}
                <span className={`text-[11px] font-bold px-1.5 py-0.5 rounded-full ${tab === id ? "bg-white/20 text-white" : "bg-mist text-[#7A6550]"}`}>
                  {count}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="max-w-6xl mx-auto px-6 py-8">
          {tab === "harvests" && (
            harvests.length === 0 ? (
              <EmptyState icon={Radio} title="No harvest announcements yet" description="Announce your upcoming harvest so buyers can plan and contact you in advance."
                action={{ label: "Announce First Harvest", onClick: () => setHarvestModal(true) }} />
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {harvests.map(h => <HarvestCard key={h.id} harvest={h} />)}
              </div>
            )
          )}

          {tab === "listings" && (
            listings.length === 0 ? (
              <EmptyState icon={ShoppingBasket} title="No produce listed yet" description="List your crops for sale so buyers across Benue can find and contact you."
                action={{ label: "List First Produce", onClick: () => setListingModal(true) }} />
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {listings.map(l => (
                  <div key={l.id} className="bg-white rounded-2xl p-5 border border-[rgba(44,26,14,0.06)] shadow-[0_2px_16px_rgba(44,26,14,0.05)] flex flex-col gap-3">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-2xl bg-[rgba(90,122,58,0.08)] flex items-center justify-center flex-shrink-0">
                        <ShoppingBasket size={20} className="text-sage" />
                      </div>
                      <div>
                        <h3 className="font-serif font-bold text-[16px] text-soil">{l.crop}</h3>
                        <p className="text-[12px] text-[#7A6550]">{l.farmerName} · {l.lga}</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between border-t border-[#F2EDE4] pt-3">
                      <div>
                        <span className="font-serif text-[19px] font-bold text-soil">₦{l.pricePerUnit.toLocaleString()}</span>
                        <span className="text-[11.5px] text-[#7A6550] ml-1">/{l.unit.replace(/s$/, "")}</span>
                      </div>
                      <span className="text-[12.5px] text-[#7A6550]">{l.quantity} {l.unit}</span>
                    </div>
                  </div>
                ))}
              </div>
            )
          )}
        </div>
      </main>

      {/* Harvest Modal */}
      <Modal isOpen={harvestModal} onClose={() => setHarvestModal(false)} title="Announce Harvest" description="Let buyers know what's coming from your farm" size="lg"
        footer={<><Button variant="ghost" onClick={() => setHarvestModal(false)}>Cancel</Button><Button variant="amber" onClick={submitHarvest}>Announce Harvest</Button></>}>
        <div className="grid grid-cols-2 gap-4">
          <Select label="Crop" options={cropOptions} value={hForm.crop} onChange={e => setHForm(p => ({ ...p, crop: e.target.value }))} />
          <Select label="Unit" options={unitOptions} value={hForm.unit} onChange={e => setHForm(p => ({ ...p, unit: e.target.value }))} />
          <Input label="Quantity" type="number" placeholder="e.g. 200" value={hForm.quantity} onChange={e => setHForm(p => ({ ...p, quantity: e.target.value }))} />
          <Input label="Expected Price (₦)" type="number" placeholder="e.g. 18000" value={hForm.expectedPrice} onChange={e => setHForm(p => ({ ...p, expectedPrice: e.target.value }))} />
          <Select label="LGA" options={lgaOptions} value={hForm.lga} onChange={e => setHForm(p => ({ ...p, lga: e.target.value }))} />
          <Input label="Location/Town" placeholder="e.g. Aliade town" value={hForm.location} onChange={e => setHForm(p => ({ ...p, location: e.target.value }))} />
          <Input label="Harvest Date" type="date" value={hForm.harvestDate} onChange={e => setHForm(p => ({ ...p, harvestDate: e.target.value }))} />
          <Input label="Contact Phone" type="tel" placeholder="e.g. 08012345678" value={hForm.contactPhone} onChange={e => setHForm(p => ({ ...p, contactPhone: e.target.value }))} />
        </div>
      </Modal>

      {/* Listing Modal */}
      <Modal isOpen={listingModal} onClose={() => setListingModal(false)} title="List Produce for Sale" description="Make your crops visible to buyers across Benue" size="lg"
        footer={<><Button variant="ghost" onClick={() => setListingModal(false)}>Cancel</Button><Button variant="primary" onClick={submitListing}>Create Listing</Button></>}>
        <div className="grid grid-cols-2 gap-4">
          <Select label="Crop" options={cropOptions} value={lForm.crop} onChange={e => setLForm(p => ({ ...p, crop: e.target.value }))} />
          <Select label="Unit" options={unitOptions} value={lForm.unit} onChange={e => setLForm(p => ({ ...p, unit: e.target.value }))} />
          <Input label="Quantity" type="number" placeholder="e.g. 100" value={lForm.quantity} onChange={e => setLForm(p => ({ ...p, quantity: e.target.value }))} />
          <Input label="Price per unit (₦)" type="number" placeholder="e.g. 18000" value={lForm.pricePerUnit} onChange={e => setLForm(p => ({ ...p, pricePerUnit: e.target.value }))} />
          <Select label="LGA" options={lgaOptions} value={lForm.lga} onChange={e => setLForm(p => ({ ...p, lga: e.target.value }))} />
          <Input label="Location/Town" placeholder="e.g. Gboko town" value={lForm.location} onChange={e => setLForm(p => ({ ...p, location: e.target.value }))} />
        </div>
      </Modal>

      <Footer />
    </>
  );
}
