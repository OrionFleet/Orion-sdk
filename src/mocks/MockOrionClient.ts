import { OrionClient } from '../client/OrionClient';
import { OrionAsset } from '../models/asset';
import { OrionPool } from '../models/pool';
import { OrionQuote, QuoteRequest } from '../models/quote';
import { TransactionBuildResult, TransactionSubmitResult } from '../models/transaction';
import { MOCK_XLM, MOCK_USDC, MOCK_POOL, MOCK_QUOTE } from './fixtures';

/**
 * A mock version of the OrionClient for testing and local development.
 * Does not interact with a real RPC.
 */
export class MockOrionClient extends (OrionClient as any) {
  constructor() {
    super({
      name: 'testnet',
      rpcUrl: 'https://mock.rpc',
      networkPassphrase: 'Mock Passphrase',
      routerContractId: 'CMOCKROUTER1234567890',
      logLevel: 'none',
    });
  }

  async listSupportedAssets(): Promise<OrionAsset[]> {
    return [MOCK_XLM, MOCK_USDC];
  }

  async listPools(): Promise<OrionPool[]> {
    return [MOCK_POOL];
  }

  async getQuote(request: QuoteRequest): Promise<OrionQuote> {
    return {
      ...MOCK_QUOTE,
      type: request.type,
      amountIn: request.amount,
      slippageBps: request.slippageBps || 50,
    };
  }

  async buildSwapTransaction(sender: string, quote: OrionQuote): Promise<TransactionBuildResult> {
    return {
      xdr: 'AAAAAMOCKXDR...',
      networkPassphrase: this.config.networkPassphrase,
      contractId: this.config.routerContractId,
      quote,
      warnings: [],
    };
  }

  async submitSignedTransaction(_xdr: string): Promise<TransactionSubmitResult> {
    return {
      hash: 'mock-tx-hash-' + Math.random().toString(16).substring(2),
      status: 'pending',
    };
  }
}
