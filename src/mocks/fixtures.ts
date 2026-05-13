import { OrionAsset, AssetType } from '../models/asset';
import { OrionPool, PoolType } from '../models/pool';
import { OrionQuote, SwapType } from '../models/quote';
import { OrionRoute } from '../models/route';

export const MOCK_XLM: OrionAsset = {
  id: 'native',
  symbol: 'XLM',
  decimals: 7,
  type: AssetType.NATIVE,
  name: 'Stellar Lumens',
};

export const MOCK_USDC: OrionAsset = {
  id: 'CCW67Z7XUI3J7COIFXYM2Z7Z3Z7Z3Z7Z3Z7Z3Z7Z3Z7Z3Z7Z3Z7Z3Z7Z',
  symbol: 'USDC',
  decimals: 7,
  type: AssetType.SAC,
  name: 'USD Coin',
};

export const MOCK_POOL: OrionPool = {
  id: 'CP111111111111111111111111111111111111111111111111111111',
  type: PoolType.CONSTANT_PRODUCT,
  assets: [MOCK_XLM, MOCK_USDC],
  reserves: ['10000000000', '1000000000'],
  feeBps: 30,
  status: 'active',
};

export const MOCK_ROUTE: OrionRoute = {
  path: [MOCK_XLM, MOCK_USDC],
  legs: [
    {
      poolId: MOCK_POOL.id,
      assetIn: MOCK_XLM,
      assetOut: MOCK_USDC,
    },
  ],
  totalFeeBps: 30,
};

export const MOCK_QUOTE: OrionQuote = {
  id: 'mock-quote-123',
  type: SwapType.EXACT_INPUT,
  assetIn: MOCK_XLM,
  assetOut: MOCK_USDC,
  amountIn: '10000000',
  amountOut: '990000',
  minAmountOut: '985000',
  route: MOCK_ROUTE,
  slippageBps: 50,
  priceImpact: 0.001,
  warnings: [],
};
