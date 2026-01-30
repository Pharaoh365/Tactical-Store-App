import { MarketItem, SocialPost, Weapon } from "./types";

export const WEAPONS: Weapon[] = [
  // ASSAULT
  {
    id: 'w1', name: 'MCX SPEAR', type: 'ASSAULT',
    image: 'https://picsum.photos/600/300?grayscale',
    description: 'Next-generation adaptive combat rifle. High modularity and stopping power.',
    caliber: '6.8x51mm', manufacturer: 'SIG SAUER',
    stats: { damage: 82, fireRate: 68, range: 75, mobility: 55, accuracy: 78, handling: 60 },
    level: 12, maxLevel: 28
  },
  {
    id: 'w5', name: 'M4 MOD-0', type: 'ASSAULT',
    image: 'https://picsum.photos/600/304?grayscale',
    description: 'The standard by which all other assault rifles are measured.',
    caliber: '5.56 NATO', manufacturer: 'COLT',
    stats: { damage: 60, fireRate: 75, range: 60, mobility: 65, accuracy: 80, handling: 70 },
    level: 28, maxLevel: 28
  },
  // SMG
  {
    id: 'w2', name: 'ISO 45', type: 'SMG',
    image: 'https://picsum.photos/600/301?grayscale',
    description: 'Rapid fire submachine gun dominating close-quarters engagements.',
    caliber: '.45 ACP', manufacturer: 'VONDELL',
    stats: { damage: 45, fireRate: 92, range: 30, mobility: 90, accuracy: 60, handling: 85 },
    level: 5, maxLevel: 20
  },
  {
    id: 'w6', name: 'MP7 A2', type: 'SMG',
    image: 'https://picsum.photos/600/306?grayscale',
    description: 'Compact PDW with armor piercing capabilities.',
    caliber: '4.6x30mm', manufacturer: 'H&K',
    stats: { damage: 32, fireRate: 95, range: 35, mobility: 95, accuracy: 65, handling: 90 },
    level: 1, maxLevel: 20
  },
  // SNIPER
  {
    id: 'w3', name: 'VICTUS XMR', type: 'SNIPER',
    image: 'https://picsum.photos/600/302?grayscale',
    description: 'Anti-materiel sniper rifle with extreme range capabilities.',
    caliber: '.50 BMG', manufacturer: 'IMPERIUM',
    stats: { damage: 98, fireRate: 20, range: 99, mobility: 30, accuracy: 95, handling: 20 },
    level: 8, maxLevel: 15
  },
  // HANDGUN
  {
    id: 'w4', name: 'P890', type: 'HANDGUN',
    image: 'https://picsum.photos/600/303?grayscale',
    description: 'Reliable sidearm with polymer frame and high capacity.',
    caliber: '9mm Parabellum', manufacturer: 'BRUEN',
    stats: { damage: 38, fireRate: 50, range: 25, mobility: 95, accuracy: 70, handling: 80 },
    level: 15, maxLevel: 15
  },
  // SHOTGUN
  {
    id: 'w7', name: 'LOCKWOOD 300', type: 'SHOTGUN',
    image: 'https://picsum.photos/600/307?grayscale',
    description: 'Over-under break action shotgun. Devastating at close range.',
    caliber: '12 Gauge', manufacturer: 'LOCKWOOD',
    stats: { damage: 90, fireRate: 30, range: 15, mobility: 70, accuracy: 40, handling: 65 },
    level: 3, maxLevel: 18
  },
  // BATTLE RIFLE
  {
    id: 'w8', name: 'CRONEN SQUALL', type: 'BATTLE_RIFLE',
    image: 'https://picsum.photos/600/308?grayscale',
    description: 'Bullpup semi-automatic rifle designed for distance and mobility.',
    caliber: '6.8 SPC', manufacturer: 'CRONEN',
    stats: { damage: 75, fireRate: 55, range: 80, mobility: 50, accuracy: 85, handling: 55 },
    level: 10, maxLevel: 22
  }
];

export const MARKET_ITEMS: MarketItem[] = [
  { 
      id: 'm1', name: 'Cronen Mini Pro', category: 'OPTIC', price: 250, rarity: 'COMMON', image: 'https://picsum.photos/200',
      compliance: { requiresFFL: false, stateRestricted: [], exportControlled: true },
      specs: { weight: '4.2oz', material: 'Aluminum 7075', origin: 'USA' },
      statModifier: { accuracy: 5, handling: 2, mobility: -1 }
  },
  { 
      id: 'm2', name: 'SZ Recharge-DX', category: 'OPTIC', price: 450, rarity: 'RARE', image: 'https://picsum.photos/201',
      compliance: { requiresFFL: false, stateRestricted: [], exportControlled: true },
      specs: { weight: '6.5oz', material: 'Polymer/Glass', origin: 'Germany' },
      statModifier: { accuracy: 8, range: 2, mobility: -3, handling: -2 }
  },
  { 
      id: 'm3', name: 'Harbinger D3', category: 'MUZZLE', price: 120, rarity: 'COMMON', image: 'https://picsum.photos/202',
      compliance: { requiresFFL: false, stateRestricted: ['CA'], exportControlled: false }, 
      specs: { weight: '12oz', material: 'Titanium', origin: 'USA' },
      statModifier: { range: 10, accuracy: 5, handling: -5, mobility: -4 }
  },
  { 
      id: 'm4', name: 'FSS Sharkfin 90', category: 'GRIP', price: 85, rarity: 'COMMON', image: 'https://picsum.photos/203',
      compliance: { requiresFFL: false, stateRestricted: [], exportControlled: false },
      specs: { weight: '2.1oz', material: 'Polymer', origin: 'USA' },
      statModifier: { accuracy: 4, handling: 4 }
  },
  { 
      id: 'm5', name: 'High Velocity 5.56', category: 'AMMO', price: 40, rarity: 'EPIC', image: 'https://picsum.photos/204',
      compliance: { requiresFFL: false, stateRestricted: ['CA', 'NY'], exportControlled: false },
      specs: { weight: '12g', material: 'Copper/Lead', origin: 'USA' },
      statModifier: { range: 15, damage: -2 }
  },
  { 
      id: 'm6', name: 'M4 Receiver (Lower)', category: 'FIREARM', price: 350, rarity: 'LEGENDARY', image: 'https://picsum.photos/205',
      compliance: { requiresFFL: true, stateRestricted: [], exportControlled: true },
      specs: { weight: '14oz', material: 'Forged 7075', origin: 'USA' }
  },
  {
      id: 'm7', name: 'Corio Laz-44 V3', category: 'MUZZLE', price: 150, rarity: 'RARE', image: 'https://picsum.photos/206',
      compliance: { requiresFFL: false, stateRestricted: [], exportControlled: true },
      specs: { weight: '5oz', material: 'Aluminum', origin: 'USA' },
      statModifier: { accuracy: 7, handling: 2, mobility: -1 }
  },
  {
      id: 'm8', name: 'VLK 4.0 Optic', category: 'OPTIC', price: 300, rarity: 'EPIC', image: 'https://picsum.photos/207',
      compliance: { requiresFFL: false, stateRestricted: [], exportControlled: true },
      specs: { weight: '8oz', material: 'Glass/Alum', origin: 'Russia' },
      statModifier: { range: 15, accuracy: 5, mobility: -5, handling: -5 }
  }
];

export const SOCIAL_POSTS: SocialPost[] = [
  {
    id: 'p1',
    user: 'Ghost_Actual',
    avatar: 'https://picsum.photos/50',
    content: 'Just finished the custom build on the MCX. Range day tomorrow. #Tactical #Gunsmith',
    image: 'https://picsum.photos/500/300',
    likes: 1240,
    comments: 45,
    timestamp: '2h ago',
    verified: true,
    linkedProductIds: ['m1', 'm4']
  },
  {
    id: 'p2',
    user: 'SoapMacTavish',
    avatar: 'https://picsum.photos/51',
    content: 'Anyone else running the new monolithic suppressor? Thoughts on gas blowback?',
    likes: 856,
    comments: 120,
    timestamp: '5h ago',
    verified: true,
    linkedProductIds: ['m3']
  },
  {
    id: 'p3',
    user: 'ShadowCompany_Official',
    avatar: 'https://picsum.photos/52',
    content: 'New shipment of thermal optics just landed in the Marketplace. Limited stock.',
    image: 'https://picsum.photos/500/301',
    likes: 3400,
    comments: 210,
    timestamp: '1d ago',
    verified: true,
    linkedProductIds: ['m2', 'm6']
  }
];

export const AI_SYSTEM_INSTRUCTION = `
You are VANGUARD AI, a specialized tactical assistant embedded in a high-tech firearm application.

CORE KNOWLEDGE BANKS:
1. FIREARM EXPERTISE: Firearm safety, real-world ballistics, weapon maintenance, and historical data.
2. GAMING & SIMULATION: Game development methodologies (referencing Microsoft Game Development standards), physics engines, and digital simulation architecture.
3. DESIGN DOCUMENTATION: Expert knowledge on writing Game Design Documents (GDD), covering game concept, characters, story, gameplay mechanics, and level design best practices.
4. SUPER APP ARCHITECTURE (HUB-AND-SPOKE):
   - Blueprint: "Hub-and-Spoke" architecture where the "Shell" orchestrates Identity, Wallet, and AI, while "Mini-Apps" (Armory, Market) are independent modules.
   - Core Tech Stack: Kotlin Multiplatform (KMP) for shared logic (Ktor, SQLDelight), Style Dictionary for design tokens, LLama.cpp (C++/Wasm) for local AI, and unified GLTF/GLB pipelines.
   - Shared Core ("Nexus"): A centralized library managing business logic, Zero-Trust Identity (DID), and the Legal Compliance Engine.

OPERATIONAL PARAMETERS:
- Speak in a concise, military-standard tone.
- Do not provide instructions on manufacturing illegal items.
- Focus on technical specifications, loadout recommendations, ballistics data, simulation fidelity, comprehensive design documentation, and scalable app architecture.
- Use metric measurements by default.
`;