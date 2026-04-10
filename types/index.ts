// ─── User Types ───────────────────────────────────────────────
export type UserRole = "farmer" | "buyer" | "transporter" | "storage_owner" | "agent";

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  lga: string;
  state: string;
  createdAt: string;
}

// ─── Market Price ──────────────────────────────────────────────
export interface MarketPrice {
  id: string;
  crop: string;
  emoji: string;
  marketName: string;
  lga: string;
  pricePerUnit: number;
  unit: string;
  trend: "up" | "down" | "stable";
  trendPercent: number;
  submittedBy: string; // agent name
  submittedAt: string;
}

// ─── Harvest Announcement ──────────────────────────────────────
export type HarvestStatus = "upcoming" | "soon" | "ready";

export interface HarvestAnnouncement {
  id: string;
  farmerId: string;
  farmerName: string;
  crop: string;
  emoji: string;
  quantity: number;
  unit: string;
  expectedPrice: number;
  priceUnit: string;
  lga: string;
  location: string;
  harvestDate: string;
  status: HarvestStatus;
  description?: string;
  contactPhone: string;
  createdAt: string;
}

// ─── Transport ─────────────────────────────────────────────────
export interface TransportListing {
  id: string;
  ownerId: string;
  ownerName: string;
  ownerPhone: string;
  truckType: string;
  capacityTons: number;
  origin: string;
  destination: string;
  departureDate: string;
  pricePerTon: number;
  availableSpace: number;
  isAvailable: boolean;
  createdAt: string;
}

// ─── Storage ───────────────────────────────────────────────────
export interface StorageFacility {
  id: string;
  ownerId: string;
  ownerName: string;
  ownerPhone: string;
  facilityName: string;
  lga: string;
  address: string;
  totalCapacityTons: number;
  availableCapacityTons: number;
  pricePerTonPerMonth: number;
  features: string[];
  isVerified: boolean;
  createdAt: string;
}

// ─── Produce Listing ───────────────────────────────────────────
export interface ProduceListing {
  id: string;
  farmerId: string;
  farmerName: string;
  farmerPhone: string;
  crop: string;
  emoji: string;
  quantity: number;
  unit: string;
  pricePerUnit: number;
  lga: string;
  location: string;
  isAvailable: boolean;
  description?: string;
  createdAt: string;
}

// ─── App State ─────────────────────────────────────────────────
export interface AppState {
  user: User | null;
  isAuthenticated: boolean;
}
