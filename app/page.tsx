import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PriceRow } from "@/components/shared/PriceRow";
import { HarvestCard } from "@/components/shared/HarvestCard";
import { mockMarketPrices, mockHarvests } from "@/data/mockData";
import {
  Wheat, Truck, Warehouse, ShoppingBasket,
  Radio, BarChart3, ArrowRight, MoveRight,
  ClipboardList, Megaphone, Handshake, TrendingUp,
  Tractor, Users, Store, SquarePercent,
  type LucideIcon,
} from "lucide-react";

const features = [
  { icon: Radio,         color: "bg-[rgba(212,112,10,0.1)]",  iconColor: "text-amber", title: "Harvest Radar",    desc: "Farmers announce upcoming harvests so buyers can plan and secure produce in advance.", href: "/harvest-radar" },
  { icon: BarChart3,     color: "bg-[rgba(90,122,58,0.1)]",   iconColor: "text-sage",  title: "Market Prices",   desc: "Real-time crop prices from field agents across all major markets in Benue State.",    href: "/market-prices" },
  { icon: Truck,         color: "bg-[rgba(44,26,14,0.08)]",   iconColor: "text-bark",  title: "Transport Pool",  desc: "Truck owners list routes and capacity. Connect with transporters without middlemen.",    href: "/transport-pool" },
  { icon: Warehouse,     color: "bg-[rgba(90,122,58,0.1)]",   iconColor: "text-sage",  title: "Storage Finder",  desc: "Locate verified storage facilities near your farm to prevent post-harvest losses.",      href: "/storage-finder" },
  { icon: ShoppingBasket,color: "bg-[rgba(212,112,10,0.1)]",  iconColor: "text-amber", title: "Produce Listings",desc: "List crops for direct sale to buyers. No middlemen, no guesswork. Transparent prices.", href: "/farmer-dashboard" },
  { icon: Wheat,         color: "bg-[rgba(44,26,14,0.08)]",   iconColor: "text-bark",  title: "Farmer Dashboard",desc: "Manage all your listings, track harvest announcements, and coordinate from one hub.",  href: "/farmer-dashboard" },
];

const howSteps: { num: string; Icon: LucideIcon; title: string; desc: string }[] = [
  { num: "01", Icon: ClipboardList, title: "Register Free",     desc: "Create your account as a farmer, buyer, transporter, or storage owner in under 2 minutes." },
  { num: "02", Icon: Megaphone,     title: "Post or Browse",    desc: "Farmers post harvests and produce. Buyers browse listings. Transporters list routes." },
  { num: "03", Icon: Handshake,     title: "Connect Directly",  desc: "Buyers contact farmers directly. No middlemen inflating prices between seller and buyer." },
  { num: "04", Icon: TrendingUp,    title: "Trade & Grow",      desc: "Complete deals with confidence — real prices, verified transport, and secured storage." },
];

const userTypes: { Icon: LucideIcon; role: string; name: string; desc: string; bg: string; tag: string }[] = [
  { Icon: Tractor,       role: "Primary User",    name: "The Farmer",  desc: "Post harvests, list produce, find storage and transport.",        bg: "from-[#3d5c1e] to-[#5a7a3a]",  tag: "Grow & Sell" },
  { Icon: Users,         role: "Buyer / Offtaker",name: "The Buyer",   desc: "Browse listings, track harvests, buy direct from the source.",    bg: "from-[#7a4510] to-[#d4700a]",  tag: "Buy Direct" },
  { Icon: Truck,         role: "Transporter",     name: "The Hauler",  desc: "List your trucks, routes, and capacity to connect with farmers.",  bg: "from-[#1a3a5c] to-[#2e6fad]",  tag: "Move Produce" },
  { Icon: Store,         role: "Storage Owner",   name: "The Store",   desc: "List facilities and available space for farmers to reserve.",      bg: "from-[#4a2c12] to-[#8a5a28]",  tag: "Preserve Value" },
];

const stats = [
  { num: "23", label: "LGAs Covered" },
  { num: "5",  label: "Core Features" },
  { num: "4",  label: "User Types" },
  { num: "8+", label: "Major Markets" },
];

const marqueeItems: { name: string; price: string }[] = [
  { name: "Maize",     price: "₦18,500/bag" },
  { name: "Yam",       price: "₦2,200/tuber" },
  { name: "Soybeans",  price: "₦32,000/bag" },
  { name: "Groundnut", price: "₦45,000/bag" },
  { name: "Sorghum",   price: "₦16,800/bag" },
  { name: "Cowpea",    price: "₦28,000/bag" },
  { name: "Rice",      price: "₦52,000/bag" },
  { name: "Cassava",   price: "₦12,000/bag" },
];

export default function HomePage() {
  return (
    <>
      <Navbar />

      {/* ── HERO ── */}
      <section className="min-h-screen pt-16 grid grid-cols-1 lg:grid-cols-2 items-center gap-12 max-w-7xl mx-auto px-6 lg:px-10 py-24 relative overflow-hidden">
        {/* BG blobs */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-[radial-gradient(circle,rgba(122,182,72,0.12)_0%,transparent_70%)] pointer-events-none" />
        <div className="absolute bottom-0 left-1/4 w-[350px] h-[350px] rounded-full bg-[radial-gradient(circle,rgba(212,112,10,0.07)_0%,transparent_70%)] pointer-events-none" />

        {/* Left */}
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 bg-[rgba(90,122,58,0.1)] border border-[rgba(90,122,58,0.2)] text-sage text-[11.5px] font-semibold px-4 py-1.5 rounded-full mb-7 mt-3 animate-fade-up delay-100">
            Benue State · Food Basket of the Nation
          </div>

          <h1 className="font-serif text-[clamp(40px,5.5vw,70px)] font-black leading-[1.04] tracking-[-2px] text-soil mb-6 animate-fade-up delay-200">
            Where Benue&apos;s<br />harvest meets
            <em className="not-italic text-amber block">its market.</em>
          </h1>

          <p className="text-[16.5px] text-[#7A6550] leading-[1.8] max-w-[440px] mb-9 animate-fade-up delay-300">
            agrotrade connects farmers, buyers, transporters, and storage facilities — making agricultural trade in Benue State transparent, efficient, and profitable for everyone.
          </p>

          <div className="flex gap-3 flex-wrap animate-fade-up delay-400">
            <Link href="/farmer-dashboard"
              className="inline-flex items-center gap-2 bg-amber text-white font-semibold text-[15px] px-8 py-3.5 rounded-xl shadow-[0_4px_18px_rgba(212,112,10,0.4)] hover:bg-[#c06008] hover:-translate-y-px hover:shadow-[0_6px_26px_rgba(212,112,10,0.5)] transition-all">
              Start for Free <ArrowRight size={16} />
            </Link>
            <Link href="#how"
              className="inline-flex items-center gap-2 border-2 border-sage text-sage font-semibold text-[15px] px-7 py-3.5 rounded-xl hover:bg-sage hover:text-white transition-all">
              See How It Works
            </Link>
          </div>

          {/* Stats */}
          <div className="flex gap-8 mt-12 animate-fade-up delay-500">
            {stats.map((s, i) => (
              <div key={i} className="flex flex-col gap-0.5">
                <span className="font-serif text-[28px] font-bold text-soil tracking-[-1px]">{s.num}</span>
                <span className="text-[11.5px] text-[#7A6550] font-medium">{s.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right — price card */}
        <div className="relative hidden lg:flex items-center justify-center animate-fade-up delay-300">
          {/* Floating transport card */}
          <div className="absolute -top-5 -right-6 bg-white rounded-2xl px-4 py-3 shadow-[0_8px_30px_rgba(44,26,14,0.1)] z-20 animate-float-2">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-[rgba(44,26,14,0.06)] flex items-center justify-center flex-shrink-0">
                <Truck size={16} className="text-bark" />
              </div>
              <div>
                <div className="text-[12px] font-bold text-soil">Truck Available</div>
                <div className="text-[11px] text-[#7A6550]">Makurdi → Abuja · 5T</div>
              </div>
            </div>
          </div>

          {/* Main price card */}
          <div className="w-full max-w-[400px] bg-white rounded-3xl p-7 shadow-[0_20px_60px_rgba(44,26,14,0.13)] z-10">
            <div className="flex items-center gap-1.5 text-[10px] font-bold tracking-[2px] uppercase text-[#7A6550] mb-4">
              <BarChart3 size={11} /> Live Market Prices · Makurdi
            </div>
            {mockMarketPrices.slice(0, 4).map(p => (
              <PriceRow key={p.id} price={p} />
            ))}
          </div>

          {/* Floating storage card */}
          <div className="absolute -bottom-6 -left-8 bg-white rounded-2xl px-4 py-3 shadow-[0_8px_30px_rgba(44,26,14,0.1)] z-20 animate-float-1">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-[rgba(90,122,58,0.08)] flex items-center justify-center flex-shrink-0">
                <Warehouse size={16} className="text-sage" />
              </div>
              <div>
                <div className="text-[12px] font-bold text-soil">Storage Found</div>
                <div className="text-[11px] text-[#7A6550]">Otukpo · 20T available</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── MARQUEE ── */}
      <div className="bg-soil py-3.5 overflow-hidden">
        <div className="flex animate-marquee whitespace-nowrap">
          {[...marqueeItems, ...marqueeItems].map((item, i) => (
            <span key={i} className="inline-flex items-center gap-2 px-8 text-[13px] font-medium text-white/60">
              <Wheat size={12} className="text-harvest/60 flex-shrink-0" />
              {item.name} <span className="text-harvest font-bold">{item.price}</span>
              <span className="w-1 h-1 rounded-full bg-amber/50 ml-4" />
            </span>
          ))}
        </div>
      </div>

      {/* ── FEATURES ── */}
      <section className="py-24 max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-end mb-16">
          <div>
            <div className="text-[11px] font-bold tracking-[2.5px] uppercase text-amber mb-3">✦ What We Offer</div>
            <h2 className="font-serif text-[clamp(32px,4vw,48px)] font-black leading-[1.1] tracking-[-1.5px] text-soil">
              Everything the Benue<br />farmer needs, in one place.
            </h2>
          </div>
          <p className="text-[15.5px] text-[#7A6550] leading-[1.75] max-w-[440px]">
            From knowing today&apos;s price in Gboko market to finding a truck heading to Abuja — agrotrade brings the whole agricultural value chain into your hands.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map(({ icon: Icon, color, iconColor, title, desc, href }) => (
            <Link key={title} href={href}
              className="group bg-white rounded-2xl p-7 border border-[rgba(44,26,14,0.06)] shadow-[0_2px_16px_rgba(44,26,14,0.05)] hover:-translate-y-2 hover:shadow-[0_16px_48px_rgba(44,26,14,0.1)] transition-all duration-300 relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-sage to-leaf opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className={`w-12 h-12 rounded-2xl ${color} flex items-center justify-center mb-5`}>
                <Icon size={22} className={iconColor} />
              </div>
              <h3 className="font-serif text-[19px] font-bold text-soil mb-2.5 tracking-tight">{title}</h3>
              <p className="text-[13.5px] text-[#7A6550] leading-[1.7]">{desc}</p>
              <div className="flex items-center gap-1.5 mt-5 text-[13px] font-semibold text-sage group-hover:gap-3 transition-all">
                Explore <MoveRight size={14} />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section id="how" className="bg-soil py-24 relative overflow-hidden">
        <div className="absolute top-[-150px] right-[-150px] w-[500px] h-[500px] rounded-full bg-[radial-gradient(circle,rgba(122,182,72,0.07)_0%,transparent_70%)] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="text-[11px] font-bold tracking-[2.5px] uppercase text-harvest mb-3">✦ Simple Process</div>
          <h2 className="font-serif text-[clamp(32px,4vw,48px)] font-black leading-[1.1] tracking-[-1.5px] text-white mb-3">
            From farm to market<br />in four steps.
          </h2>
          <p className="text-[15px] text-white/50 max-w-[420px] leading-[1.75] mb-14">
            No complicated forms. No agents taking cuts. Just a simple, direct flow that puts money in the right hands.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-white/[0.05] rounded-2xl overflow-hidden">
            {howSteps.map((step, i) => (
              <div key={i} className="p-9 bg-white/[0.03] hover:bg-white/[0.07] transition-colors">
                <div className="font-serif text-[52px] font-black text-white/[0.06] leading-none mb-4 tracking-[-3px]">{step.num}</div>
                <div className="w-10 h-10 rounded-xl bg-white/[0.06] flex items-center justify-center mb-3">
                  <step.Icon size={20} className="text-harvest/70" />
                </div>
                <h3 className="font-serif text-[18px] font-bold text-white mb-2.5">{step.title}</h3>
                <p className="text-[13px] text-white/45 leading-[1.65]">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHO IT SERVES ── */}
      <section className="py-24 bg-mist">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="text-[11px] font-bold tracking-[2.5px] uppercase text-amber mb-3">✦ Built For Everyone</div>
          <h2 className="font-serif text-[clamp(32px,4vw,48px)] font-black leading-[1.1] tracking-[-1.5px] text-soil mb-12">
            Four players.<br />One platform.
          </h2>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {userTypes.map(u => (
              <div key={u.name}
                className={`relative rounded-2xl overflow-hidden aspect-[3/4] bg-gradient-to-br ${u.bg} flex flex-col justify-end group hover:scale-[1.02] transition-transform cursor-pointer`}>
                <div className="absolute inset-0 flex items-center justify-center opacity-10 select-none">
                  <u.Icon size={120} className="text-white" />
                </div>
                <div className="relative z-10 p-5 bg-gradient-to-t from-black/70 to-transparent">
                  <div className="text-[10px] font-bold tracking-[1.5px] uppercase text-white/55 mb-1">{u.role}</div>
                  <div className="font-serif text-[21px] font-bold text-white mb-2">{u.name}</div>
                  <div className="text-[12.5px] text-white/65 leading-[1.5]">{u.desc}</div>
                  <div className="inline-flex items-center gap-1.5 mt-3 bg-white/15 backdrop-blur-sm text-white text-[11px] font-semibold px-3 py-1.5 rounded-full">
                    <u.Icon size={11} /> {u.tag}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── LIVE PREVIEW ── */}
      <section className="py-24 max-w-7xl mx-auto px-6 lg:px-10">
        <div className="text-[11px] font-bold tracking-[2.5px] uppercase text-amber mb-3">✦ Live Platform Data</div>
        <h2 className="font-serif text-[clamp(32px,4vw,48px)] font-black leading-[1.1] tracking-[-1.5px] text-soil mb-14">
          See what&apos;s happening<br />right now.
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Market prices */}
          <div className="bg-white rounded-3xl p-7 shadow-[0_8px_40px_rgba(44,26,14,0.07)] border border-[rgba(44,26,14,0.05)]">
            <div className="flex items-center justify-between mb-5">
              <h3 className="font-serif text-[18px] font-bold text-soil flex items-center gap-2"><BarChart3 size={16} className="text-sage" /> Market Prices</h3>
              <Link href="/market-prices" className="text-[12.5px] font-semibold text-sage hover:text-[#4a6830] flex items-center gap-1">
                View all <ArrowRight size={13} />
              </Link>
            </div>
            {mockMarketPrices.slice(0, 5).map(p => <PriceRow key={p.id} price={p} />)}
          </div>

          {/* Harvest radar */}
          <div className="bg-white rounded-3xl p-7 shadow-[0_8px_40px_rgba(44,26,14,0.07)] border border-[rgba(44,26,14,0.05)]">
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-2">
                <h3 className="font-serif text-[18px] font-bold text-soil flex items-center gap-2"><Radio size={16} className="text-sage" /> Harvest Radar</h3>
                <span className="flex items-center gap-1 text-[10.5px] font-semibold text-sage bg-[rgba(90,122,58,0.1)] px-2 py-0.5 rounded-full">
                  <span className="w-1.5 h-1.5 rounded-full bg-sage animate-pulse-dot inline-block" /> Live
                </span>
              </div>
              <Link href="/harvest-radar" className="text-[12.5px] font-semibold text-sage hover:text-[#4a6830] flex items-center gap-1">
                View all <ArrowRight size={13} />
              </Link>
            </div>
            <div className="flex flex-col gap-3">
              {mockHarvests.slice(0, 4).map(h => {
                const statusStyle = h.status === "ready" ? "bg-[rgba(90,122,58,0.1)] text-sage" : h.status === "soon" ? "bg-[rgba(212,112,10,0.1)] text-amber" : "bg-[rgba(44,26,14,0.07)] text-[#7A6550]";
                return (
                  <div key={h.id} className="flex items-center justify-between py-3 border-b border-dashed border-[rgba(44,26,14,0.08)] last:border-0">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-[rgba(90,122,58,0.08)] flex items-center justify-center flex-shrink-0">
                        <Wheat size={15} className="text-sage" />
                      </div>
                      <div>
                        <div className="text-[13.5px] font-semibold text-soil">{h.crop} — {h.quantity} {h.unit}</div>
                        <div className="text-[11.5px] text-[#7A6550]">{h.farmerName} · {h.lga}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-serif text-[16px] font-bold text-soil">₦{h.expectedPrice.toLocaleString()}</div>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${statusStyle}`}>
                        {h.status.toUpperCase()}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-24 bg-gradient-to-br from-sage to-[#3d5c1e] relative overflow-hidden text-center">
        <div className="absolute top-[-80px] left-1/2 -translate-x-1/2 w-[700px] h-[350px] rounded-full bg-white/[0.04]" />
        <div className="relative z-10 max-w-2xl mx-auto px-6">
          <div className="text-[11px] font-bold tracking-[2.5px] uppercase text-white/50 mb-4">✦ Join agrotrade Today</div>
          <h2 className="font-serif text-[clamp(36px,5vw,60px)] font-black leading-[1.1] tracking-[-2px] text-white mb-5">
            Ready to trade<br /><em className="not-italic text-harvest">smarter?</em>
          </h2>
          <p className="text-[16px] text-white/60 leading-[1.75] mb-10">
            Whether you grow it, buy it, move it, or store it — agrotrade is your platform. Free to join. Built for Benue.
          </p>
          <div className="flex gap-3 justify-center flex-wrap">
            <Link href="/farmer-dashboard"
              className="inline-flex items-center gap-2 bg-white text-sage font-bold text-[15px] px-9 py-4 rounded-xl shadow-[0_4px_18px_rgba(0,0,0,0.15)] hover:-translate-y-1 hover:shadow-[0_8px_28px_rgba(0,0,0,0.2)] transition-all">
              Create Free Account <ArrowRight size={16} />
            </Link>
            <Link href="#features"
              className="inline-flex items-center gap-2 bg-transparent text-white font-semibold text-[15px] px-7 py-4 rounded-xl border border-white/30 hover:bg-white/10 hover:border-white/60 transition-all">
              Explore Features
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
