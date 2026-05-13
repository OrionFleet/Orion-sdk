import { describe, it, expect } from 'vitest';
import { MockOrionClient } from '../src/mocks/MockOrionClient';
import { SwapType } from '../src/models/quote';

describe('MockOrionClient', () => {
  const client = new MockOrionClient();

  it('returns mock assets', async () => {
    const assets = await client.listSupportedAssets();
    expect(assets.length).toBeGreaterThan(0);
    expect(assets[0].symbol).toBe('XLM');
  });

  it('returns mock pools', async () => {
    const pools = await client.listPools();
    expect(pools.length).toBeGreaterThan(0);
    expect(pools[0].assets.length).toBe(2);
  });

  it('returns a mock quote', async () => {
    const quote = await client.getQuote({
      type: SwapType.EXACT_INPUT,
      assetIn: 'native',
      assetOut: 'CCW...',
      amount: '1000',
    });
    expect(quote.amountIn).toBe('1000');
    expect(quote.id).toBeDefined();
  });

  it('returns a mock transaction result', async () => {
    const quote = await client.getQuote({
      type: SwapType.EXACT_INPUT,
      assetIn: 'native',
      assetOut: 'CCW...',
      amount: '1000',
    });
    const tx = await client.buildSwapTransaction('G...', quote);
    expect(tx.xdr).toContain('MOCKXDR');
  });
});
