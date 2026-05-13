/**
 * Represents the type of asset on Stellar/Soroban.
 */
export enum AssetType {
  NATIVE = 'native',
  SAC = 'sac', // Stellar Asset Contract (wrapped classic asset)
  OTHER = 'other', // Custom Soroban token
}

/**
 * Represents an asset in the Orion ecosystem.
 */
export interface OrionAsset {
  id: string; // Contract ID or 'native'
  symbol: string;
  decimals: number;
  type: AssetType;
  name?: string;
  issuer?: string; // Only for SAC assets
}

/**
 * Metadata for displaying assets in UIs.
 */
export interface AssetMetadata {
  id: string;
  logoUrl?: string;
  website?: string;
  description?: string;
}
