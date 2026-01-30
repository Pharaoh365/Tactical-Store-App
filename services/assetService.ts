import { AssetManifest, LODLevel, ModelMetadata } from '../types';

/**
 * ASSET SERVICE
 * Handles client-side logic for the 3D Asset Pipeline.
 * - Detects Device Tier (High/Med/Low)
 * - Selects appropriate LOD
 * - Parses injected Metadata for Marketplace integration
 */

// Simulated Manifest Data (Result of the Node.js CI script)
const MOCK_MANIFEST: AssetManifest = {
  assetId: 'w1', // MCX SPEAR
  lods: {
    HIGH: { url: '/assets/w1_high.glb', polyCount: 45000, textureCompression: 'BASIS_U', fileSize: '24.5 MB' },
    MEDIUM: { url: '/assets/w1_med.glb', polyCount: 22000, textureCompression: 'BASIS_U', fileSize: '12.1 MB' },
    LOW: { url: '/assets/w1_low.glb', polyCount: 8500, textureCompression: 'BASIS_U', fileSize: '4.2 MB' }
  },
  nodes: [
    { nodeId: 'n1', meshName: 'MUZZLE', skuLink: 'm3', vertexCount: 400, materialRef: 'mat_steel' },
    { nodeId: 'n2', meshName: 'OPTIC', skuLink: 'm1', vertexCount: 1200, materialRef: 'mat_glass' },
    { nodeId: 'n3', meshName: 'MAGAZINE', skuLink: 'm5', vertexCount: 800, materialRef: 'mat_polymer' },
    { nodeId: 'n4', meshName: 'GRIP', skuLink: 'm4', vertexCount: 600, materialRef: 'mat_rubber' },
  ]
};

export const assetService = {
  /**
   * Profiles the client hardware to determine optimal LOD.
   * Simulates checking GPU tier and Network speed.
   */
  detectDeviceTier: async (): Promise<LODLevel> => {
    // Simulation: Randomly assign tier for demo purposes, biased towards High
    const rand = Math.random();
    if (rand > 0.6) return 'HIGH';
    if (rand > 0.3) return 'MEDIUM';
    return 'LOW';
  },

  /**
   * Fetches the processed asset manifest for a weapon.
   */
  loadAssetManifest: async (weaponId: string): Promise<AssetManifest> => {
    // In a real app, fetch(`/assets/${weaponId}_manifest.json`)
    await new Promise(r => setTimeout(r, 600)); // Network delay
    return {
      ...MOCK_MANIFEST,
      assetId: weaponId
    };
  },

  /**
   * Retrieves specific metadata for a mesh node (e.g., when clicked in 3D viewer).
   */
  getNodeMetadata: (manifest: AssetManifest, meshName: string): ModelMetadata | undefined => {
    return manifest.nodes.find(n => n.meshName === meshName);
  }
};