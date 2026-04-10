import { TrendingUp, TrendingDown, Minus, Wheat } from "lucide-react";
import type { MarketPrice } from "@/types";

interface PriceRowProps {
  price: MarketPrice;
}

export function PriceRow({ price }: PriceRowProps) {
  const isUp     = price.trend === "up";
  const isDown   = price.trend === "down";
  const isStable = price.trend === "stable";

  return (
    <div className="flex items-center justify-between py-3.5 border-b border-dashed border-[rgba(44,26,14,0.08)] last:border-0 group hover:bg-mist/50 -mx-4 px-4 rounded-xl transition-colors cursor-default">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-[rgba(90,122,58,0.07)] flex items-center justify-center flex-shrink-0">
          <Wheat size={17} className="text-sage" />
        </div>
        <div>
          <div className="font-semibold text-[14px] text-soil">{price.crop}</div>
          <div className="text-[11.5px] text-[#7A6550] mt-0.5">{price.marketName} · {price.lga}</div>
        </div>
      </div>

      <div className="text-right">
        <div className="font-serif font-bold text-[17px] text-soil">
          ₦{price.pricePerUnit.toLocaleString()}
        </div>
        <div className="text-[11px] text-[#7A6550]">per {price.unit}</div>
        <div className={`inline-flex items-center gap-1 text-[10.5px] font-bold mt-1 px-2 py-0.5 rounded-full
          ${isUp     ? "bg-[rgba(90,122,58,0.1)] text-sage"   : ""}
          ${isDown   ? "bg-[rgba(212,112,10,0.1)] text-amber" : ""}
          ${isStable ? "bg-[rgba(44,26,14,0.07)] text-[#7A6550]" : ""}
        `}>
          {isUp     && <TrendingUp   size={10} />}
          {isDown   && <TrendingDown size={10} />}
          {isStable && <Minus        size={10} />}
          {isStable ? "Stable" : `${isUp ? "▲" : "▼"} ${price.trendPercent}%`}
        </div>
      </div>
    </div>
  );
}
