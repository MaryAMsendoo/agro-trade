import { Phone, MapPin, Calendar, Package, Sprout } from "lucide-react";
import type { HarvestAnnouncement } from "@/types";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";

const statusMap = {
  ready:    { label: "READY",    variant: "green" as const },
  soon:     { label: "SOON",     variant: "amber" as const },
  upcoming: { label: "UPCOMING", variant: "muted" as const },
};

interface HarvestCardProps {
  harvest: HarvestAnnouncement;
}

export function HarvestCard({ harvest }: HarvestCardProps) {
  const status = statusMap[harvest.status];

  return (
    <Card hover className="flex flex-col gap-4">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-[rgba(90,122,58,0.08)] flex items-center justify-center flex-shrink-0">
            <Sprout size={22} className="text-sage" />
          </div>
          <div>
            <h3 className="font-serif font-bold text-[16px] text-soil leading-tight">{harvest.crop}</h3>
            <p className="text-[12.5px] text-[#7A6550] mt-0.5">{harvest.farmerName}</p>
          </div>
        </div>
        <Badge variant={status.variant}>{status.label}</Badge>
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        <div className="flex items-center gap-2 text-[12.5px] text-[#7A6550]">
          <Package size={13} className="text-sage flex-shrink-0" />
          <span>{harvest.quantity} {harvest.unit}</span>
        </div>
        <div className="flex items-center gap-2 text-[12.5px] text-[#7A6550]">
          <MapPin size={13} className="text-sage flex-shrink-0" />
          <span>{harvest.lga}</span>
        </div>
        <div className="flex items-center gap-2 text-[12.5px] text-[#7A6550]">
          <Calendar size={13} className="text-sage flex-shrink-0" />
          <span>{new Date(harvest.harvestDate).toLocaleDateString("en-NG", { day: "numeric", month: "short", year: "numeric" })}</span>
        </div>
        <div className="flex items-center gap-2 text-[12.5px] text-[#7A6550]">
          <Phone size={13} className="text-sage flex-shrink-0" />
          <span>{harvest.contactPhone}</span>
        </div>
      </div>

      <div className="flex items-center justify-between pt-2 border-t border-[#F2EDE4]">
        <div>
          <span className="font-serif text-[20px] font-bold text-soil">
            ₦{harvest.expectedPrice.toLocaleString()}
          </span>
          <span className="text-[11.5px] text-[#7A6550] ml-1">/{harvest.priceUnit}</span>
        </div>
        <a href={`tel:${harvest.contactPhone}`}
          className="flex items-center gap-1.5 text-[12.5px] font-semibold text-sage hover:text-[#4a6830] transition-colors">
          <Phone size={13} /> Contact
        </a>
      </div>
    </Card>
  );
}
