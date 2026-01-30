export type WeaponClass = 'ASSAULT' | 'BATTLE_RIFLE' | 'SMG' | 'SHOTGUN' | 'LMG' | 'MARKSMAN' | 'SNIPER' | 'HANDGUN' | 'LAUNCHER' | 'MELEE';

export type PartSlot = 'OPTIC' | 'MUZZLE' | 'GRIP' | 'BARREL' | 'STOCK' | 'MAGAZINE' | 'AMMO' | 'RECEIVER';

export interface Weapon {
  id: string;
  name: string;
  type: WeaponClass;
  image: string;
  stats: {
    damage: number;
    fireRate: number;
    range: number;
    mobility: number;
    accuracy: number;
    handling: number;
  };
  description: string;
  caliber: string;
  manufacturer: string;
  level: number;
  maxLevel: number;
  // Default configuration
  defaultParts?: Partial<Record<PartSlot, string>>; 
}

export interface MarketItem {
  id: string;
  name: string;
  price: number;
  category: PartSlot | 'GEAR' | 'FIREARM';
  rarity: 'COMMON' | 'RARE' | 'EPIC' | 'LEGENDARY';
  image: string;
  compliance: {
    requiresFFL: boolean; // Requires shipping to Federal Firearms Licensee
    stateRestricted: string[]; // e.g. ['CA', 'NY']
    exportControlled: boolean; // ITAR
  };
  specs?: {
    weight: string;
    material: string;
    origin: string;
  };
  statModifier?: {
      damage?: number;
      accuracy?: number;
      range?: number;
      mobility?: number;
      handling?: number;
      fireRate?: number;
  }
}

export interface SocialPost {
  id: string;
  user: string;
  avatar: string;
  content: string;
  image?: string;
  likes: number;
  comments: number;
  timestamp: string;
  verified: boolean;
  linkedProductIds?: string[]; // IDs of items in the Marketplace for Social Commerce
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
  isTyping?: boolean;
}

// ASSET PIPELINE TYPES
export type LODLevel = 'HIGH' | 'MEDIUM' | 'LOW';

export interface ModelMetadata {
  nodeId: string;
  meshName: string;
  skuLink?: string; // Injected by CI/CD script
  vertexCount: number;
  materialRef: string;
}

export interface AssetManifest {
  assetId: string;
  lods: {
    [key in LODLevel]: {
      url: string;
      polyCount: number;
      textureCompression: 'BASIS_U' | 'LZ4' | 'NONE';
      fileSize: string;
    }
  };
  nodes: ModelMetadata[];
}

// NEW: CLOUD STORAGE & RANGE TYPES
export interface CloudDocument {
  id: string;
  name: string;
  type: 'PDF' | 'IMG' | 'ID';
  provider: 'INTERNAL' | 'GDRIVE' | 'DROPBOX' | 'ICLOUD' | 'ONEDRIVE';
  dateAdded: string;
  secure: boolean;
}

export interface RangeLocation {
  id: string;
  name: string;
  type: 'INDOOR' | 'OUTDOOR' | 'CLUB';
  distance: string;
  rating: number;
  coordinates: { lat: number; lng: number };
}

export interface LegalUpdate {
  id: string;
  title: string;
  jurisdiction: 'FEDERAL' | 'STATE';
  severity: 'INFO' | 'WARNING' | 'CRITICAL';
  date: string;
}