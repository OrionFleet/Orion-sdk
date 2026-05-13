import { OrionAsset } from './asset';

/**
 * Types of liquidity pools supported by Orion.
 */
export enum PoolType {
  CONSTANT_PRODUCT = 'constant_product',
  STABLE = 'stable',
  OTHER = 'other',
}

/**
 * Represents a liquidity pool.
 */
export interface OrionPool {
  id: string; // Contract ID of the pool
  type: PoolType;
  assets: OrionAsset[];
  reserves: string[]; // BigInt strings
  feeBps: number;
  status: 'active' | 'disabled';
}

/**
 * Reserves for a specific pool.
 */
export interface PoolReserves {
  poolId: string;
  reserves: {
    assetId: string;
    amount: string;
  }[];
  lastUpdated: number;
}
