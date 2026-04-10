"use client";

import { useState } from "react";
import { useApp } from "@/context/AppContext";
import { TransportCard } from "@/components/shared/TransportCard";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Modal } from "@/components/ui/Modal";
import { EmptyState } from "@/components/ui/EmptyState";
import { BENUE_LGAS } from "@/data/mockData";
import { Plus, Truck } from "lucide-react";
import type { TransportListing } from "@/types";

function genId() { return Math.random().toString(36).slice(2, 9); }

const truckTypes = ["5-Ton Pickup", "10-Ton Lorry", "20-Ton Trailer", "Mini Van"].map(t => ({ value: t, label: t }));

export default function DashboardTransport() {
  const { user, transport, addTransport } = useApp();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    truckType: "10-Ton Lorry", capacityTons: "", origin: user?.lga ?? "Makurdi",
    destination: "", departureDate: "", pricePerTon: "", availableSpace: "",
  });
  const [error, setError] = useState("");

  const lgaOptions = BENUE_LGAS.map(l => ({ value: l, label: l }));
  const allDestinations = [...BENUE_LGAS.map(l => ({ value: l, label: `${l} (Benue)` })), { value: "Abuja", label: "Abuja" }, { value: "Lagos", label: "Lagos" }, { value: "Kano", label: "Kano" }];

  const myTrucks = transport.filter(t => t.ownerId === (user?.id ?? "demo-hauler"));

  function submit() {
    setError("");
    if (!form.capacityTons || !form.destination || !form.departureDate || !form.pricePerTon || !form.availableSpace) {
      setError("Please fill in all required fields."); return;
    }
    const listing: TransportListing = {
      id: genId(),
      ownerId: user?.id ?? "demo-hauler",
      ownerName: user?.name ?? "My Haulage",
      ownerPhone: user?.phone ?? "—",
      truckType: form.truckType,
      capacityTons: Number(form.capacityTons),
      origin: form.origin,
      destination: form.destination,
      departureDate: form.departureDate,
      pricePerTon: Number(form.pricePerTon),
      availableSpace: Number(form.availableSpace),
      isAvailable: true,
      createdAt: new Date().toISOString(),
    };
    addTransport(listing);
    setOpen(false);
    setForm({ truckType: "10-Ton Lorry", capacityTons: "", origin: user?.lga ?? "Makurdi", destination: "", departureDate: "", pricePerTon: "", availableSpace: "" });
  }

  return (
    <div className="max-w-5xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="font-serif text-[22px] font-black text-soil tracking-tight">My Trucks</h2>
          <p className="text-[#7A6550] text-[13.5px] mt-1">List your available trucks and routes for farmers to find.</p>
        </div>
        <Button variant="primary" onClick={() => setOpen(true)} leftIcon={<Plus size={15} />}>Add Truck</Button>
      </div>

      {myTrucks.length === 0 ? (
        <EmptyState icon={Truck} title="No trucks listed yet"
          description="List your trucks and available routes so farmers can find affordable transport."
          action={{ label: "List First Truck", onClick: () => setOpen(true) }} />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {myTrucks.map(t => <TransportCard key={t.id} t={t} />)}
        </div>
      )}

      <Modal isOpen={open} onClose={() => setOpen(false)}
        title="List Your Truck"
        description="Make your truck visible to farmers needing transport"
        size="lg"
        footer={
          <>
            <Button variant="ghost" size="sm" onClick={() => setOpen(false)}>Cancel</Button>
            <Button variant="primary" size="sm" onClick={submit}>Add Truck</Button>
          </>
        }>
        {error && <div className="bg-red-50 border border-red-200 text-red-700 text-[13px] font-medium px-4 py-2.5 rounded-xl mb-4">{error}</div>}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Select label="Truck Type *" options={truckTypes} value={form.truckType} onChange={e => setForm(p => ({ ...p, truckType: e.target.value }))} />
          <Input label="Total Capacity (tons) *" type="number" placeholder="e.g. 10" value={form.capacityTons} onChange={e => setForm(p => ({ ...p, capacityTons: e.target.value }))} />
          <Select label="Origin (LGA) *" options={lgaOptions} value={form.origin} onChange={e => setForm(p => ({ ...p, origin: e.target.value }))} />
          <Select label="Destination *" options={allDestinations} value={form.destination} onChange={e => setForm(p => ({ ...p, destination: e.target.value }))} />
          <Input label="Departure Date *" type="date" value={form.departureDate} onChange={e => setForm(p => ({ ...p, departureDate: e.target.value }))} />
          <Input label="Price per Ton (₦) *" type="number" placeholder="e.g. 15000" value={form.pricePerTon} onChange={e => setForm(p => ({ ...p, pricePerTon: e.target.value }))} />
          <Input label="Available Space (tons) *" type="number" placeholder="e.g. 8" value={form.availableSpace} onChange={e => setForm(p => ({ ...p, availableSpace: e.target.value }))} />
        </div>
      </Modal>
    </div>
  );
}