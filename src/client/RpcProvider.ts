import { SorobanRpc, Transaction, xdr } from '@stellar/stellar-sdk';
import { OrionError } from '../errors/OrionError';
import { OrionErrorCode } from '../errors/errorCodes';
import { OrionLogger } from '../utils/logger';

/**
 * Abstraction over Stellar Soroban RPC interactions.
 */
export class RpcProvider {
  private client: SorobanRpc.Server;
  private logger: OrionLogger;

  constructor(rpcUrl: string, logger: OrionLogger) {
    this.client = new SorobanRpc.Server(rpcUrl);
    this.logger = logger;
  }

  /**
   * Simulates a transaction on-chain.
   */
  async simulateTransaction(tx: Transaction): Promise<SorobanRpc.Api.SimulateTransactionResponse> {
    try {
      this.logger.debug('Simulating transaction...');
      const response = await this.client.simulateTransaction(tx);
      
      if (SorobanRpc.Api.isSimulationError(response)) {
        throw new OrionError(
          OrionErrorCode.SIMULATION_FAILURE,
          `Simulation failed: ${response.error}`,
          response
        );
      }
      
      return response;
    } catch (error) {
      throw OrionError.from(error, OrionErrorCode.RPC_FAILURE);
    }
  }

  /**
   * Submits a signed transaction to the network.
   */
  async sendTransaction(tx: Transaction): Promise<SorobanRpc.Api.SendTransactionResponse> {
    try {
      this.logger.debug('Sending transaction...');
      return await this.client.sendTransaction(tx);
    } catch (error) {
      throw OrionError.from(error, OrionErrorCode.RPC_FAILURE);
    }
  }

  /**
   * Fetches the latest state for an account.
   */
  async getAccount(address: string): Promise<SorobanRpc.Api.GetAccountResponse> {
    try {
      return await this.client.getAccount(address);
    } catch (error) {
      throw OrionError.from(error, OrionErrorCode.RPC_FAILURE);
    }
  }

  /**
   * Polls for transaction status until success, failure, or timeout.
   */
  async getTransaction(hash: string): Promise<SorobanRpc.Api.GetTransactionResponse> {
    try {
      return await this.client.getTransaction(hash);
    } catch (error) {
      throw OrionError.from(error, OrionErrorCode.RPC_FAILURE);
    }
  }

  /**
   * Fetches contract events.
   */
  async getEvents(request: SorobanRpc.Api.GetEventsRequest): Promise<SorobanRpc.Api.GetEventsResponse> {
    try {
      return await this.client.getEvents(request);
    } catch (error) {
      throw OrionError.from(error, OrionErrorCode.RPC_FAILURE);
    }
  }
}
