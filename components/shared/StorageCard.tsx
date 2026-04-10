import { Warehouse, MapPin, Phone, CheckCircle, Shield } from "lucide-react";
import type { StorageFacility } from "@/types";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";

export function StorageCard({ s }: { s: StorageFacility }) {
  const usedPercent = Math.round(((s.totalCapacityTons - s.availableCapacityTons) / s.totalCapacityTons) * 100);

  return (
    <Card hover className="flex flex-col gap-4">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-[rgba(74,44,18,0.08)] flex items-center justify-center flex-shrink-0">
            <Warehouse size={22} className="text-bark" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <h3 className="font-serif font-bold text-[15px] text-soil leading-tight">{s.facilityName}</h3>
              {s.isVerified && <CheckCircle size={13} className="text-sage flex-shrink-0" />}
            </div>
            <p className="text-[12.5px] text-[#7A6550] mt-0.5">{s.ownerName}</p>
          </div>
        </div>
        <Badge variant={s.isVerified ? "green" : "muted"}>
          {s.isVerified ? "VERIFIED" : "UNVERIFIED"}
        </Badge>
      </div>

      <div className="flex items-center gap-2 text-[12.5px] text-[#7A6550]">
        <MapPin size={13} className="text-sage" />
        <span>{s.address} · {s.lga} LGA</span>
      </div>

      {/* Capacity bar */}
      <div>
        <div className="flex justify-between text-[11.5px] mb-1.5">
          <span className="text-[#7A6550]">{s.availableCapacityTons}T available</span>
          <span className="text-[#7A6550]">{s.totalCapacityTons}T total</span>
        </div>
        <div className="h-2 bg-mist rounded-full overflow-hidden">
          <div
            className="h-full bg-sage rounded-full transition-all"
            style={{ width: `${100 - usedPercent}%` }}
          />
        </div>
      </div>

      {/* Features */}
      <div className="flex flex-wrap gap-1.5">
        {s.features.map(f => (
          <span key={f} className="text-[11px] bg-mist text-[#7A6550] font-medium px-2.5 py-1 rounded-full">
            {f}
          </span>
        ))}
      </div>

      <div className="flex items-center justify-between pt-2 border-t border-[#F2EDE4]">
        <div>
          <span className="font-serif text-[20px] font-bold text-soil">
            ₦{s.pricePerTonPerMonth.toLocaleString()}
          </span>
          <span className="text-[11.5px] text-[#7A6550] ml-1">/ton/month</span>
        </div>
        <a href={`tel:${s.ownerPhone}`}
          className="flex items-center gap-1.5 text-[12.5px] font-semibold text-sage hover:text-[#4a6830] transition-colors">
          <Phone size={13} /> Contact
        </a>
      </div>
    </Card>
  );
}
