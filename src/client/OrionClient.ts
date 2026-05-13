import { Transaction } from '@stellar/stellar-sdk';
import { NetworkConfig, NetworkName } from '../models/network';
import { OrionLogger, LogLevel } from '../utils/logger';
import { RpcProvider } from './RpcProvider';
import { ContractClient } from './ContractClient';
import { RouteEngine } from './RouteEngine';
import { TransactionBuilder } from './TransactionBuilder';
import { FindRouteRequest, OrionRoute } from '../models/route';
import { OrionQuote, SwapType, QuoteRequest } from '../models/quote';
import { TransactionBuildResult, TransactionSubmitResult, PollConfig } from '../models/transaction';
import { OrionAsset } from '../models/asset';
import { OrionPool } from '../models/pool';
import { OrionError } from '../errors/OrionError';
import { OrionErrorCode } from '../errors/errorCodes';
import { OrionClientConfigSchema } from '../validation/config';
import { DEFAULT_TIMEOUT, DEFAULT_SLIPPAGE_BPS } from '../config/defaults';

/**
 * Configuration for the Orion SDK Client.
 */
export interface OrionClientConfig extends NetworkConfig {
  timeout?: number;
  retryConfig?: {
    maxRetries: number;
    delayMs: number;
  };
  logLevel?: LogLevel;
  customRpcProvider?: RpcProvider;
}

/**
 * Main entry point for interacting with the Orion liquidity layer.
 */
export class OrionClient {
  public readonly config: OrionClientConfig;
  public readonly logger: OrionLogger;
  public readonly rpc: RpcProvider;
  public readonly contracts: ContractClient;
  public readonly routes: RouteEngine;
  public readonly tx: TransactionBuilder;

  constructor(config: OrionClientConfig) {
    // Validate configuration
    const validatedConfig = OrionClientConfigSchema.parse(config);
    this.config = validatedConfig as OrionClientConfig;

    this.logger = new OrionLogger(this.config.logLevel);
    this.rpc = this.config.customRpcProvider || new RpcProvider(this.config.rpcUrl, this.logger);
    this.contracts = new ContractClient(this.rpc, this.logger);
    this.routes = new RouteEngine(this.contracts, this.logger);
    this.tx = new TransactionBuilder(
      this.config.routerContractId,
      this.config.networkPassphrase,
      this.logger
    );

    this.logger.info(`OrionClient initialized for network: ${this.config.name}`);
  }

  /**
   * Fetches all assets supported by Orion.
   */
  async listSupportedAssets(): Promise<OrionAsset[]> {
    return this.contracts.invokeRead<OrionAsset[]>(
      this.config.registryContractId || '',
      'get_assets'
    );
  }

  /**
   * Fetches all liquidity pools.
   */
  async listPools(): Promise<OrionPool[]> {
    return this.contracts.invokeRead<OrionPool[]>(
      this.config.registryContractId || '',
      'get_pools'
    );
  }

  /**
   * Gets a specific pool by ID.
   */
  async getPool(poolId: string): Promise<OrionPool> {
    return this.contracts.invokeRead<OrionPool>(poolId, 'get_pool_state');
  }

  /**
   * Finds the best route and returns a quote.
   */
  async getQuote(request: QuoteRequest): Promise<OrionQuote> {
    const routeRequest: FindRouteRequest = {
      assetIn: request.assetIn,
      assetOut: request.assetOut,
      amount: request.amount,
      maxHops: request.maxHops,
    };

    return this.routes.getQuote(
      routeRequest,
      request.type,
      request.slippageBps || DEFAULT_SLIPPAGE_BPS
    );
  }

  /**
   * Builds an unsigned transaction for a swap based on a quote.
   */
  async buildSwapTransaction(
    sender: string,
    quote: OrionQuote
  ): Promise<TransactionBuildResult> {
    const account = await this.rpc.getAccount(sender);
    return this.tx.buildSwapTransaction(sender, quote, account.sequence);
  }

  /**
   * Submits a signed transaction XDR to the network.
   */
  async submitSignedTransaction(xdrString: string): Promise<TransactionSubmitResult> {
    try {
      const tx = new Transaction(xdrString, this.config.networkPassphrase);
      const response = await this.rpc.sendTransaction(tx);
      
      return {
        hash: response.hash,
        status: 'pending',
      };
    } catch (error) {
      throw OrionError.from(error, OrionErrorCode.TRANSACTION_FAILURE);
    }
  }

  /**
   * Polls for the result of a submitted transaction.
   */
  async pollTransaction(
    hash: string,
    config: PollConfig = {}
  ): Promise<TransactionSubmitResult> {
    const interval = config.intervalMs || 2000;
    const timeout = config.timeoutMs || DEFAULT_TIMEOUT;
    const startTime = Date.now();

    while (Date.now() - startTime < timeout) {
      const response = await this.rpc.getTransaction(hash);
      
      if (response.status === 'SUCCESS') {
        return {
          hash,
          status: 'success',
          ledger: response.ledger,
          resultXdr: response.resultXdr,
        };
      } else if (response.status === 'FAILED') {
        return {
          hash,
          status: 'failed',
          error: response.errorResultXdr,
        };
      }

      await new Promise((resolve) => setTimeout(resolve, interval));
    }

    throw new OrionError(OrionErrorCode.TIMEOUT, 'Transaction polling timed out');
  }
}
