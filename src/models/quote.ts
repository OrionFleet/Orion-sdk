import { OrionAsset } from './asset';
import { OrionRoute } from './route';

/**
 * Execution type for a swap quote.
 */
export enum SwapType {
  EXACT_INPUT = 'exact_input',
  EXACT_OUTPUT = 'exact_output',
}

/**
 * A quote for a potential swap execution.
 */
export interface OrionQuote {
  id: string;
  type: SwapType;
  assetIn: OrionAsset;
  assetOut: OrionAsset;
  amountIn: string;
  amountOut: string;
  minAmountOut?: string; // Only for exact input
  maxAmountIn?: string; // Only for exact output
  route: OrionRoute;
  slippageBps: number;
  priceImpact?: number; // Percentage as decimal (e.g. 0.01 for 1%)
  expiry?: number; // Unix timestamp
  warnings: string[];
}

/**
 * Parameters to request a quote.
 */
export interface QuoteRequest {
  type: SwapType;
  assetIn: string;
  assetOut: string;
  amount: string;
  slippageBps: number;
  maxHops?: number;
}
