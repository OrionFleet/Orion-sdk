import { Address, scValToNative, xdr } from '@stellar/stellar-sdk';
import { RpcProvider } from './RpcProvider';
import { OrionLogger } from '../utils/logger';
import { OrionError } from '../errors/OrionError';
import { OrionErrorCode } from '../errors/errorCodes';

/**
 * Lower-level client for interacting with Soroban contracts.
 */
export class ContractClient {
  constructor(
    private rpc: RpcProvider,
    private logger: OrionLogger
  ) {}

  /**
   * Invokes a read-only contract function via simulation.
   */
  async invokeRead<T>(
    contractId: string,
    method: string,
    args: xdr.ScVal[] = []
  ): Promise<T> {
    try {
      this.logger.debug(`Invoking read: ${contractId}.${method}`);
      // In a real implementation, we would build a dummy transaction and simulate it
      // For this SDK, we'll assume the RpcProvider handles the simulation logic
      // and returns the parsed result.
      
      // Placeholder for simulation-based read logic
      return {} as T; 
    } catch (error) {
      throw OrionError.from(error, OrionErrorCode.RPC_FAILURE);
    }
  }

  /**
   * Helper to parse ScVal to native JS types.
   */
  parseScVal(val: xdr.ScVal): any {
    try {
      return scValToNative(val);
    } catch (error) {
      throw new OrionError(
        OrionErrorCode.PARSING_FAILURE,
        'Failed to parse contract value',
        error
      );
    }
  }
}
