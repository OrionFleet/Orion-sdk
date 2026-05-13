/**
 * Types of contract events emitted by Orion.
 */
export enum OrionEventType {
  ROUTE_REGISTERED = 'route_registered',
  POOL_REGISTERED = 'pool_registered',
  POOL_UPDATED = 'pool_updated',
  SWAP_EXECUTED = 'swap_executed',
  LIQUIDITY_ADDED = 'liquidity_added',
  LIQUIDITY_REMOVED = 'liquidity_removed',
  FEE_UPDATED = 'fee_updated',
  ROUTE_DISABLED = 'route_disabled',
  ROUTE_ENABLED = 'route_enabled',
  UNKNOWN = 'unknown',
}

/**
 * Base structure for a parsed Orion event.
 */
export interface OrionEvent {
  type: OrionEventType;
  contractId: string;
  ledger: number;
  ledgerClosedAt: string;
  data: any;
}

/**
 * Specific data for a swap event.
 */
export interface SwapExecutedEvent extends OrionEvent {
  type: OrionEventType.SWAP_EXECUTED;
  data: {
    swapper: string;
    assetIn: string;
    assetOut: string;
    amountIn: string;
    amountOut: string;
    route: string[];
  };
}
