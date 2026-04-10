import type {
  MarketPrice,
  HarvestAnnouncement,
  TransportListing,
  StorageFacility,
  ProduceListing,
} from "@/types";

// ─── Market Prices ─────────────────────────────────────────────
export const mockMarketPrices: MarketPrice[] = [
  { id: "mp1", crop: "Maize", emoji: "🌽", marketName: "Wurukum Market", lga: "Makurdi", pricePerUnit: 18500, unit: "100kg bag", trend: "up", trendPercent: 4.2, submittedBy: "Agent Terlumun", submittedAt: "2026-03-13T08:00:00Z" },
  { id: "mp2", crop: "Yam", emoji: "🍠", marketName: "North Bank Market", lga: "Makurdi", pricePerUnit: 2200, unit: "tuber", trend: "down", trendPercent: 1.8, submittedBy: "Agent Nguvan", submittedAt: "2026-03-13T07:45:00Z" },
  { id: "mp3", crop: "Soybeans", emoji: "🌱", marketName: "Modern Market", lga: "Makurdi", pricePerUnit: 32000, unit: "100kg bag", trend: "up", trendPercent: 7.1, submittedBy: "Agent Terlumun", submittedAt: "2026-03-13T09:00:00Z" },
  { id: "mp4", crop: "Groundnut", emoji: "🥜", marketName: "Gboko Market", lga: "Gboko", pricePerUnit: 45000, unit: "100kg bag", trend: "up", trendPercent: 2.5, submittedBy: "Agent Aondover", submittedAt: "2026-03-13T08:30:00Z" },
  { id: "mp5", crop: "Sorghum", emoji: "🌾", marketName: "Otukpo Market", lga: "Otukpo", pricePerUnit: 16800, unit: "100kg bag", trend: "stable", trendPercent: 0, submittedBy: "Agent Iorlamen", submittedAt: "2026-03-13T07:00:00Z" },
  { id: "mp6", crop: "Cowpea", emoji: "🫘", marketName: "Katsina-Ala Market", lga: "Katsina-Ala", pricePerUnit: 28000, unit: "100kg bag", trend: "up", trendPercent: 3.3, submittedBy: "Agent Msugh", submittedAt: "2026-03-13T09:15:00Z" },
  { id: "mp7", crop: "Rice", emoji: "🍚", marketName: "Gboko Market", lga: "Gboko", pricePerUnit: 52000, unit: "100kg bag", trend: "down", trendPercent: 0.9, submittedBy: "Agent Aondover", submittedAt: "2026-03-13T08:00:00Z" },
  { id: "mp8", crop: "Cassava", emoji: "🥔", marketName: "Wurukum Market", lga: "Makurdi", pricePerUnit: 12000, unit: "100kg bag", trend: "up", trendPercent: 1.4, submittedBy: "Agent Terlumun", submittedAt: "2026-03-13T08:45:00Z" },
];

// ─── Harvest Announcements ─────────────────────────────────────
export const mockHarvests: HarvestAnnouncement[] = [
  { id: "h1", farmerId: "f1", farmerName: "Aondoaver Farms", crop: "White Maize", emoji: "🌽", quantity: 200, unit: "bags", expectedPrice: 18000, priceUnit: "bag", lga: "Gwer-East", location: "Aliade town", harvestDate: "2026-03-18", status: "soon", contactPhone: "08012345678", createdAt: "2026-03-10T00:00:00Z" },
  { id: "h2", farmerId: "f2", farmerName: "Terhemba Agro", crop: "Groundnut", emoji: "🥜", quantity: 80, unit: "bags", expectedPrice: 44000, priceUnit: "bag", lga: "Gboko", location: "Gboko town", harvestDate: "2026-03-13", status: "ready", contactPhone: "08023456789", createdAt: "2026-03-08T00:00:00Z" },
  { id: "h3", farmerId: "f3", farmerName: "Msugh Farms", crop: "Soybeans", emoji: "🌱", quantity: 150, unit: "bags", expectedPrice: 30000, priceUnit: "bag", lga: "Ushongo", location: "Lessel", harvestDate: "2026-04-03", status: "upcoming", contactPhone: "08034567890", createdAt: "2026-03-12T00:00:00Z" },
  { id: "h4", farmerId: "f4", farmerName: "Orpin Cooperative", crop: "Yam", emoji: "🍠", quantity: 500, unit: "tubers", expectedPrice: 2100, priceUnit: "tuber", lga: "Otukpo", location: "Otukpo town", harvestDate: "2026-03-15", status: "soon", contactPhone: "08045678901", createdAt: "2026-03-11T00:00:00Z" },
  { id: "h5", farmerId: "f5", farmerName: "Ikyaaven Farms", crop: "Sorghum", emoji: "🌾", quantity: 300, unit: "bags", expectedPrice: 16500, priceUnit: "bag", lga: "Kwande", location: "Adikpo", harvestDate: "2026-04-10", status: "upcoming", contactPhone: "08056789012", createdAt: "2026-03-12T00:00:00Z" },
  { id: "h6", farmerId: "f6", farmerName: "Nom Farms", crop: "Cassava", emoji: "🥔", quantity: 400, unit: "bags", expectedPrice: 11500, priceUnit: "bag", lga: "Logo", location: "Ugba", harvestDate: "2026-03-13", status: "ready", contactPhone: "08067890123", createdAt: "2026-03-09T00:00:00Z" },
];

// ─── Transport Listings ────────────────────────────────────────
export const mockTransport: TransportListing[] = [
  { id: "t1", ownerId: "tr1", ownerName: "Denen Haulage", ownerPhone: "08011112222", truckType: "10-Ton Lorry", capacityTons: 10, origin: "Makurdi", destination: "Abuja", departureDate: "2026-03-15", pricePerTon: 15000, availableSpace: 6, isAvailable: true, createdAt: "2026-03-12T00:00:00Z" },
  { id: "t2", ownerId: "tr2", ownerName: "Terfa Transport", ownerPhone: "08022223333", truckType: "5-Ton Pickup", capacityTons: 5, origin: "Gboko", destination: "Makurdi", departureDate: "2026-03-14", pricePerTon: 8000, availableSpace: 3, isAvailable: true, createdAt: "2026-03-12T00:00:00Z" },
  { id: "t3", ownerId: "tr3", ownerName: "Agber Logistics", ownerPhone: "08033334444", truckType: "20-Ton Trailer", capacityTons: 20, origin: "Otukpo", destination: "Lagos", departureDate: "2026-03-17", pricePerTon: 22000, availableSpace: 12, isAvailable: true, createdAt: "2026-03-11T00:00:00Z" },
  { id: "t4", ownerId: "tr4", ownerName: "Ugber Haulage", ownerPhone: "08044445555", truckType: "10-Ton Lorry", capacityTons: 10, origin: "Katsina-Ala", destination: "Makurdi", departureDate: "2026-03-16", pricePerTon: 12000, availableSpace: 8, isAvailable: true, createdAt: "2026-03-10T00:00:00Z" },
];

// ─── Storage Facilities ────────────────────────────────────────
export const mockStorage: StorageFacility[] = [
  { id: "s1", ownerId: "so1", ownerName: "BenueStore Ltd", ownerPhone: "08055556666", facilityName: "Makurdi Central Warehouse", lga: "Makurdi", address: "High Level, Makurdi", totalCapacityTons: 500, availableCapacityTons: 180, pricePerTonPerMonth: 3500, features: ["Pest control", "24hr security", "Loading dock", "Moisture control"], isVerified: true, createdAt: "2026-01-01T00:00:00Z" },
  { id: "s2", ownerId: "so2", ownerName: "Gboko Grain Store", ownerPhone: "08066667777", facilityName: "Gboko Silos", lga: "Gboko", address: "Gboko town, opposite market", totalCapacityTons: 200, availableCapacityTons: 75, pricePerTonPerMonth: 2800, features: ["Pest control", "Security", "Ventilation"], isVerified: true, createdAt: "2026-01-15T00:00:00Z" },
  { id: "s3", ownerId: "so3", ownerName: "Otukpo Stores", ownerPhone: "08077778888", facilityName: "Otukpo Cold Store", lga: "Otukpo", address: "Old township, Otukpo", totalCapacityTons: 100, availableCapacityTons: 40, pricePerTonPerMonth: 4200, features: ["Cold storage", "Security", "Loading bay"], isVerified: false, createdAt: "2026-02-01T00:00:00Z" },
];

// ─── Produce Listings ──────────────────────────────────────────
export const mockListings: ProduceListing[] = [
  { id: "l1", farmerId: "f2", farmerName: "Terhemba Agro", farmerPhone: "08023456789", crop: "Groundnut", emoji: "🥜", quantity: 80, unit: "bags", pricePerUnit: 44000, lga: "Gboko", location: "Gboko town", isAvailable: true, createdAt: "2026-03-12T00:00:00Z" },
  { id: "l2", farmerId: "f6", farmerName: "Nom Farms", farmerPhone: "08067890123", crop: "Cassava", emoji: "🥔", quantity: 400, unit: "bags", pricePerUnit: 11500, lga: "Logo", location: "Ugba", isAvailable: true, createdAt: "2026-03-12T00:00:00Z" },
  { id: "l3", farmerId: "f7", farmerName: "Iorlamen Estate", farmerPhone: "08078901234", crop: "Maize", emoji: "🌽", quantity: 120, unit: "bags", pricePerUnit: 17500, lga: "Makurdi", location: "Wadata", isAvailable: true, createdAt: "2026-03-11T00:00:00Z" },
  { id: "l4", farmerId: "f8", farmerName: "Zaki Farms", farmerPhone: "08089012345", crop: "Soybeans", emoji: "🌱", quantity: 60, unit: "bags", pricePerUnit: 31000, lga: "Buruku", location: "Tse-Agberagba", isAvailable: true, createdAt: "2026-03-10T00:00:00Z" },
];

// ─── Benue LGAs ────────────────────────────────────────────────
export const BENUE_LGAS = [
  "Ado", "Agatu", "Apa", "Buruku", "Gboko", "Guma", "Gwer-East",
  "Gwer-West", "Katsina-Ala", "Konshisha", "Kwande", "Logo",
  "Makurdi", "Obi", "Ogbadibo", "Ohimini", "Oju", "Okpokwu",
  "Otukpo", "Tarka", "Ukum", "Ushongo", "Vandeikya",
];

// ─── Crop options ──────────────────────────────────────────────
export const CROPS = [
  { name: "Maize",     emoji: "🌽" },
  { name: "Yam",       emoji: "🍠" },
  { name: "Soybeans",  emoji: "🌱" },
  { name: "Groundnut", emoji: "🥜" },
  { name: "Sorghum",   emoji: "🌾" },
  { name: "Cowpea",    emoji: "🫘" },
  { name: "Rice",      emoji: "🍚" },
  { name: "Cassava",   emoji: "🥔" },
  { name: "Sesame",    emoji: "🌿" },
  { name: "Cotton",    emoji: "☁️"  },
];
