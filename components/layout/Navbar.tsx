"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Wheat } from "lucide-react";
import { useApp } from "@/context/AppContext";
import Image from "next/image";

const navLinks = [
  { href: "/market-prices",   label: "Market Prices" },
  { href: "/harvest-radar",   label: "Harvest Radar" },
  { href: "/transport-pool",  label: "Transport Pool" },
  { href: "/storage-finder",  label: "Storage Finder" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const { isAuthenticated } = useApp();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-cream/90 backdrop-blur-md border-b border-[rgba(44,26,14,0.08)]"
      style={{ animation: "fadeDown 0.6s ease both" }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-10 h-16 flex items-center justify-between">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div>
            <Image src="/logo2.png" alt="AgroTrade" width={100} height={24} />
          </div>
        </Link>

        {/* Desktop links */}
        <ul className="hidden lg:flex items-center gap-1">
          {navLinks.map(({ href, label }) => (
            <li key={href}>
              <Link
                href={href}
                className={`px-4 py-2 rounded-lg text-[13.5px] font-medium transition-all duration-200
                  ${pathname === href
                    ? "bg-sage/10 text-sage font-semibold"
                    : "text-[#7A6550] hover:text-soil hover:bg-mist"
                  }`}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <div className="hidden lg:flex items-center gap-2">
          {isAuthenticated ? (
            <Link href="/dashboard/overview"
              className="text-[13.5px] font-semibold bg-sage text-white px-5 py-2.5 rounded-xl shadow-[0_3px_14px_rgba(90,122,58,0.35)] hover:bg-[#4a6830] hover:-translate-y-px transition-all">
              My Dashboard →
            </Link>
          ) : (
            <>
              <Link href="/login"
                className="text-[13.5px] font-semibold text-[#7A6550] px-4 py-2 rounded-xl hover:bg-mist hover:text-soil transition-all">
                Sign In
              </Link>
              <Link href="/register"
                className="text-[13.5px] font-semibold bg-sage text-white px-5 py-2.5 rounded-xl shadow-[0_3px_14px_rgba(90,122,58,0.35)] hover:bg-[#4a6830] hover:-translate-y-px transition-all">
                Get Started →
              </Link>
            </>
          )}
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setOpen(!open)}
          className="lg:hidden w-9 h-9 flex items-center justify-center rounded-xl hover:bg-mist text-soil transition-colors"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden border-t border-[rgba(44,26,14,0.08)] bg-cream/95 backdrop-blur-md px-6 py-4 flex flex-col gap-1"
          style={{ animation: "fadeDown 0.2s ease both" }}>
          {navLinks.map(({ href, label }) => (
            <Link key={href} href={href} onClick={() => setOpen(false)}
              className={`px-4 py-3 rounded-xl text-[14px] font-medium transition-all
                ${pathname === href ? "bg-sage/10 text-sage font-semibold" : "text-[#7A6550] hover:bg-mist hover:text-soil"}`}>
              {label}
            </Link>
          ))}
          <div className="border-t border-[rgba(44,26,14,0.08)] mt-2 pt-3 flex flex-col gap-2">
            {isAuthenticated ? (
              <Link href="/dashboard/overview" onClick={() => setOpen(false)}
                className="px-4 py-3 rounded-xl text-[14px] font-semibold bg-sage text-white text-center">
                My Dashboard →
              </Link>
            ) : (
              <>
                <Link href="/login" onClick={() => setOpen(false)}
                  className="px-4 py-3 rounded-xl text-[14px] font-semibold text-center text-[#7A6550] hover:bg-mist">
                  Sign In
                </Link>
                <Link href="/register" onClick={() => setOpen(false)}
                  className="px-4 py-3 rounded-xl text-[14px] font-semibold bg-sage text-white text-center">
                  Get Started →
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
