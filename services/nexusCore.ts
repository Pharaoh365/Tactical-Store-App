// SHARED CORE: THE "NEXUS" LIBRARY
// Simulating Kotlin Multiplatform (KMP) shared business logic
// Architecture: Hub-and-Spoke with Centralized State Management

import { MarketItem, CloudDocument, RangeLocation, LegalUpdate } from "../types";

export interface UserIdentity {
  did: string;
  callsign: string;
  rank: string;
  level: number;
  credits: number;
  jurisdiction: string; // e.g., 'CA', 'TX'
  connectedAccounts: {
    google: boolean;
    dropbox: boolean;
    facebook: boolean;
    discord: boolean;
  };
}

export type NexusEventType = 'LEGAL_ALERT' | 'WALLET_UPDATE' | 'SYSTEM_MSG' | 'SYNC_COMPLETE';

export interface NexusEvent {
  type: NexusEventType;
  payload: any;
  timestamp: number;
}

export interface ComplianceResult {
  allowed: boolean;
  requiresFFL: boolean;
  message: string;
  code?: string;
}

// Simulating KMP SharedFlow / EventBus
class NexusEventBus {
  private static instance: NexusEventBus;
  private listeners: ((event: NexusEvent) => void)[] = [];

  static getInstance(): NexusEventBus {
    if (!NexusEventBus.instance) {
      NexusEventBus.instance = new NexusEventBus();
    }
    return NexusEventBus.instance;
  }

  subscribe(callback: (event: NexusEvent) => void): () => void {
    this.listeners.push(callback);
    return () => {
      this.listeners = this.listeners.filter(cb => cb !== callback);
    };
  }

  emit(type: NexusEventType, payload: any) {
    const event: NexusEvent = { type, payload, timestamp: Date.now() };
    this.listeners.forEach(cb => cb(event));
  }
}

// Shared Logic: Legal Compliance Engine
export class LegalComplianceService {
  /**
   * Validates a transaction against local laws (BigCommerce/AmmoReady simulation)
   */
  static async validatePurchase(item: MarketItem, userJurisdiction: string): Promise<ComplianceResult> {
    // Simulate API latency for external compliance check
    await new Promise(r => setTimeout(r, 1200));

    // 1. Check State Restrictions
    if (item.compliance.stateRestricted.includes(userJurisdiction)) {
      NexusEventBus.getInstance().emit('LEGAL_ALERT', {
        level: 'CRITICAL',
        message: `RESTRICTED ITEM: ${item.name} BANNED IN SECTOR ${userJurisdiction}.`,
        code: 'PENAL_CODE_30510'
      });
      return { 
        allowed: false, 
        requiresFFL: false, 
        message: `Restricted in ${userJurisdiction}`, 
        code: 'STATE_BAN' 
      };
    }

    // 2. Check FFL Requirements (Federal Firearms License)
    if (item.compliance.requiresFFL) {
       return { 
         allowed: true, 
         requiresFFL: true, 
         message: 'FFL Transfer Required',
         code: 'FFL_REQ'
       };
    }

    return { allowed: true, requiresFFL: false, message: 'Compliance Verified', code: 'OK' };
  }

  static getActiveLaws(state: string): LegalUpdate[] {
      return [
          { id: 'l1', title: 'Federal: Pistol Brace Ruling Update', jurisdiction: 'FEDERAL', severity: 'WARNING', date: '2025-01-15' },
          { id: 'l2', title: `${state}: High Capacity Mag Ban`, jurisdiction: 'STATE', severity: 'CRITICAL', date: '2024-11-01' },
          { id: 'l3', title: 'CCW Reciprocity Expansion', jurisdiction: 'FEDERAL', severity: 'INFO', date: '2025-02-10' }
      ];
  }

  static runDailyComplianceCheck(): void {
    // Simulate a background check finding a minor issue or just confirming status
    console.log("Executing daily compliance scan protocol...");
    // Occasionally trigger an alert for demonstration
    if (Math.random() > 0.7) {
      NexusEventBus.getInstance().emit('LEGAL_ALERT', {
        level: 'WARNING',
        message: 'ADVISORY: NEW STATE AMMUNITION IMPORT RESTRICTIONS PROPOSED.',
        code: 'LEG_SCAN_DAILY_MATCH'
      });
    }
  }
}

export class ExternalIntegrations {
    static async getNearbyRanges(lat: number, lng: number): Promise<RangeLocation[]> {
        // Mock Range Locator API
        return [
            { id: 'r1', name: 'Tactical Edge Range', type: 'INDOOR', distance: '2.5km', rating: 4.8, coordinates: { lat: 0, lng: 0 } },
            { id: 'r2', name: 'Canyon Sports Club', type: 'OUTDOOR', distance: '12km', rating: 4.5, coordinates: { lat: 0, lng: 0 } },
            { id: 'r3', name: 'Elite Ballistics Lab', type: 'CLUB', distance: '8km', rating: 4.9, coordinates: { lat: 0, lng: 0 } },
        ];
    }

    static async getCloudDocuments(): Promise<CloudDocument[]> {
        return [
            { id: 'd1', name: 'FFL_Copy_03.pdf', type: 'PDF', provider: 'INTERNAL', dateAdded: '2 days ago', secure: true },
            { id: 'd2', name: 'CCW_Permit_Front.jpg', type: 'ID', provider: 'ICLOUD', dateAdded: '1 week ago', secure: true },
            { id: 'd3', name: 'Trust_Revocable.pdf', type: 'PDF', provider: 'GDRIVE', dateAdded: '1 month ago', secure: true },
        ];
    }
}

export class IdentityManager {
  private static instance: IdentityManager;
  private currentUser: UserIdentity | null = null;

  static getInstance(): IdentityManager {
    if (!IdentityManager.instance) {
      IdentityManager.instance = new IdentityManager();
    }
    return IdentityManager.instance;
  }

  // Auth0 SSO Integration Simulation
  async authenticate(): Promise<UserIdentity> {
    if (this.currentUser) return this.currentUser;
    
    // Simulate retrieving user profile associated with Auth0 Token
    await new Promise(resolve => setTimeout(resolve, 800));

    this.currentUser = {
      did: `did:nexus:${Math.random().toString(36).substring(2, 10).toUpperCase()}`,
      callsign: `KILO-ONE`, 
      rank: 'VANGUARD-ELITE',
      level: 55,
      credits: 45200,
      jurisdiction: 'CA',
      connectedAccounts: {
          google: true,
          dropbox: false,
          facebook: true,
          discord: true
      }
    };

    NexusEventBus.getInstance().emit('SYSTEM_MSG', { message: `OPERATOR ${this.currentUser.callsign} AUTHENTICATED VIA AUTH0` });

    return this.currentUser;
  }
  
  async updateCredits(amount: number) {
      if (this.currentUser) {
          this.currentUser.credits += amount;
          NexusEventBus.getInstance().emit('WALLET_UPDATE', { newBalance: this.currentUser.credits });
      }
  }

  getEventBus(): NexusEventBus {
      return NexusEventBus.getInstance();
  }
}
