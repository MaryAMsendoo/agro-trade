import { Truck, MapPin, Calendar, Phone, Package } from "lucide-react";
import type { TransportListing } from "@/types";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";

export function TransportCard({ t }: { t: TransportListing }) {
  return (
    <Card hover className="flex flex-col gap-4">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-[rgba(44,26,14,0.07)] flex items-center justify-center flex-shrink-0">
            <Truck size={22} className="text-bark" />
          </div>
          <div>
            <h3 className="font-serif font-bold text-[16px] text-soil">{t.ownerName}</h3>
            <p className="text-[12.5px] text-[#7A6550] mt-0.5">{t.truckType}</p>
          </div>
        </div>
        <Badge variant={t.isAvailable ? "green" : "muted"}>
          {t.isAvailable ? "AVAILABLE" : "BOOKED"}
        </Badge>
      </div>

      {/* Route */}
      <div className="flex items-center gap-2 bg-mist rounded-xl px-4 py-3">
        <MapPin size={14} className="text-sage flex-shrink-0" />
        <span className="text-[13px] font-semibold text-soil">{t.origin}</span>
        <span className="text-[#7A6550] text-sm mx-1">→</span>
        <span className="text-[13px] font-semibold text-soil">{t.destination}</span>
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        <div className="flex items-center gap-2 text-[12.5px] text-[#7A6550]">
          <Package size={13} className="text-sage" />
          <span>{t.capacityTons}T capacity</span>
        </div>
        <div className="flex items-center gap-2 text-[12.5px] text-[#7A6550]">
          <Package size={13} className="text-amber" />
          <span>{t.availableSpace}T available</span>
        </div>
        <div className="flex items-center gap-2 text-[12.5px] text-[#7A6550]">
          <Calendar size={13} className="text-sage" />
          <span>{new Date(t.departureDate).toLocaleDateString("en-NG", { day: "numeric", month: "short" })}</span>
        </div>
        <div className="flex items-center gap-2 text-[12.5px] text-[#7A6550]">
          <Phone size={13} className="text-sage" />
          <span>{t.ownerPhone}</span>
        </div>
      </div>

      <div className="flex items-center justify-between pt-2 border-t border-[#F2EDE4]">
        <div>
          <span className="font-serif text-[20px] font-bold text-soil">
            ₦{t.pricePerTon.toLocaleString()}
          </span>
          <span className="text-[11.5px] text-[#7A6550] ml-1">/ton</span>
        </div>
        <a href={`tel:${t.ownerPhone}`}
          className="flex items-center gap-1.5 text-[12.5px] font-semibold text-sage hover:text-[#4a6830] transition-colors">
          <Phone size={13} /> Contact
        </a>
      </div>
    </Card>
  );
}
