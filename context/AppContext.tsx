"use client";

import { createContext, useContext, useEffect, useState, useCallback } from "react";
import type {
  User, MarketPrice, HarvestAnnouncement,
  TransportListing, StorageFacility, ProduceListing,
} from "@/types";
import {
  mockMarketPrices, mockHarvests, mockTransport,
  mockStorage, mockListings,
} from "@/data/mockData";

// Types
interface AppContextType {
  // Auth
  user: User | null;
  isAuthenticated: boolean;
  login:  (user: User) => void;
  logout: () => void;

  // Data
  marketPrices: MarketPrice[];
  harvests:     HarvestAnnouncement[];
  transport:    TransportListing[];
  storage:      StorageFacility[];
  listings:     ProduceListing[];

  // Mutations
  addHarvest:   (h: HarvestAnnouncement) => void;
  addTransport: (t: TransportListing)    => void;
  addListing:   (l: ProduceListing)      => void;
  addPrice:     (p: MarketPrice)         => void;
}

const AppContext = createContext<AppContextType | null>(null);

// Helper 
function loadLS<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}
function saveLS(key: string, value: unknown) {
  if (typeof window === "undefined") return;
  localStorage.setItem(key, JSON.stringify(value));
}

// ─── Provider ──────────────────────────────────────────────────
export function AppProvider({ children }: { children: React.ReactNode }) {
  const [user,         setUser]         = useState<User | null>(null);
  const [marketPrices, setMarketPrices] = useState<MarketPrice[]>(mockMarketPrices);
  const [harvests,     setHarvests]     = useState<HarvestAnnouncement[]>(mockHarvests);
  const [transport,    setTransport]    = useState<TransportListing[]>(mockTransport);
  const [storage,      setStorage]      = useState<StorageFacility[]>(mockStorage);
  const [listings,     setListings]     = useState<ProduceListing[]>(mockListings);

  // Hydrate from localStorage on mount
  useEffect(() => {
    const savedUser = loadLS<User | null>("agrotrade_user", null);
    if (savedUser) setUser(savedUser);

    const savedHarvests  = loadLS<HarvestAnnouncement[]>("agrotrade_harvests",  []);
    const savedTransport = loadLS<TransportListing[]>("agrotrade_transport",    []);
    const savedListings  = loadLS<ProduceListing[]>("agrotrade_listings",       []);
    const savedPrices    = loadLS<MarketPrice[]>("agrotrade_prices",            []);

    if (savedHarvests.length)  setHarvests((prev: HarvestAnnouncement[])  => [...savedHarvests,  ...prev.filter((p: HarvestAnnouncement)  => !savedHarvests.find((s: HarvestAnnouncement)  => s.id === p.id))]);
    if (savedTransport.length) setTransport((prev: TransportListing[])    => [...savedTransport, ...prev.filter((p: TransportListing)    => !savedTransport.find((s: TransportListing) => s.id === p.id))]);
    if (savedListings.length)  setListings((prev: ProduceListing[])       => [...savedListings,  ...prev.filter((p: ProduceListing)       => !savedListings.find((s: ProduceListing)  => s.id === p.id))]);
    if (savedPrices.length)    setMarketPrices((prev: MarketPrice[])      => [...savedPrices,    ...prev.filter((p: MarketPrice)          => !savedPrices.find((s: MarketPrice)       => s.id === p.id))]);
  }, []);

  const login = useCallback((u: User) => {
    setUser(u);
    saveLS("agrotrade_user", u);
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem("agrotrade_user");
  }, []);

  const addHarvest = useCallback((h: HarvestAnnouncement) => {
    setHarvests((prev: HarvestAnnouncement[]) => {
      const next = [h, ...prev];
      const userItems = next.filter(i => i.farmerId === h.farmerId);
      saveLS("agrotrade_harvests", userItems);
      return next;
    });
  }, []);

  const addTransport = useCallback((t: TransportListing) => {
    setTransport((prev: TransportListing[]) => {
      const next = [t, ...prev];
      saveLS("agrotrade_transport", [t]);
      return next;
    });
  }, []);

  const addListing = useCallback((l: ProduceListing) => {
    setListings((prev: ProduceListing[]) => {
      const next = [l, ...prev];
      saveLS("agrotrade_listings", [l]);
      return next;
    });
  }, []);

  const addPrice = useCallback((p: MarketPrice) => {
    setMarketPrices((prev: MarketPrice[]) => {
      const next = [p, ...prev];
      saveLS("agrotrade_prices", [p]);
      return next;
    });
  }, []);

  return (
    <AppContext.Provider value={{
      user, isAuthenticated: !!user,
      login, logout,
      marketPrices, harvests, transport, storage, listings,
      addHarvest, addTransport, addListing, addPrice,
    }}>
      {children}
    </AppContext.Provider>
  );
}

// ─── Hook ──────────────────────────────────────────────────────
export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
