import { OrionAsset } from './asset';

/**
 * A single hop in a multi-hop route.
 */
export interface RouteLeg {
  poolId: string;
  assetIn: OrionAsset;
  assetOut: OrionAsset;
}

/**
 * A complete path from input asset to output asset.
 */
export interface OrionRoute {
  path: OrionAsset[];
  legs: RouteLeg[];
  totalFeeBps: number;
}

/**
 * Request parameters for finding a route.
 */
export interface FindRouteRequest {
  assetIn: string;
  assetOut: string;
  amount: string;
  maxHops?: number;
  allowedPools?: string[];
  blockedPools?: string[];
}
