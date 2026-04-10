import Link from "next/link";
import { Wheat, MapPin } from "lucide-react";

const links = {
  Features: [
    { href: "/market-prices",  label: "Market Prices" },
    { href: "/harvest-radar",  label: "Harvest Radar" },
    { href: "/transport-pool", label: "Transport Pool" },
    { href: "/storage-finder", label: "Storage Finder" },
  ],
  Platform: [
    { href: "/farmer-dashboard", label: "Farmer Dashboard" },
    { href: "/farmer-dashboard", label: "Sign Up" },
    { href: "/farmer-dashboard", label: "Sign In" },
  ],
  Contact: [
    { href: "#", label: "hello@agrotrade.ng" },
    { href: "#", label: "Support" },
    { href: "#", label: "Privacy Policy" },
  ],
};

export function Footer() {
  return (
    <footer className="bg-soil pt-14 pb-8">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">

          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 bg-sage rounded-xl flex items-center justify-center">
                <Wheat size={18} className="text-white" />
              </div>
              <span className="font-serif text-[19px] font-bold text-white tracking-tight">
                Agro<span className="text-harvest">Trade</span>
              </span>
            </Link>
            <p className="text-[13.5px] text-white/40 leading-relaxed max-w-[220px]">
              Connecting Benue State's agricultural value chain — from soil to sale.
            </p>
          </div>

          {/* Link columns */}
          {Object.entries(links).map(([heading, items]) => (
            <div key={heading}>
              <h4 className="text-[10px] font-bold tracking-[2px] uppercase text-white/30 mb-4">{heading}</h4>
              <ul className="flex flex-col gap-2.5">
                {items.map(({ href, label }) => (
                  <li key={label}>
                    <Link href={href}
                      className="text-[13.5px] text-white/50 hover:text-harvest transition-colors">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-white/[0.07] pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <span className="text-[12.5px] text-white/25">© 2026 agrotrade. All rights reserved.</span>
          <span className="flex items-center gap-1.5 text-[12px] text-white/30 font-medium">
            <MapPin size={12} /> Makurdi, Benue State, Nigeria
          </span>
        </div>
      </div>
    </footer>
  );
}
