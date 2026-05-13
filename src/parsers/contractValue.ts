import { xdr, scValToNative } from '@stellar/stellar-sdk';
import { OrionError } from '../errors/OrionError';
import { OrionErrorCode } from '../errors/errorCodes';

/**
 * Utility for parsing Soroban contract values (ScVal).
 */
export const ContractValueParser = {
  /**
   * Converts ScVal to native JS type.
   */
  toNative(val: xdr.ScVal): any {
    try {
      return scValToNative(val);
    } catch (error) {
      throw new OrionError(
        OrionErrorCode.PARSING_FAILURE,
        'Failed to parse contract value',
        error
      );
    }
  },

  /**
   * Parses a BigInt string from a contract value.
   */
  toString(val: xdr.ScVal): string {
    const native = this.toNative(val);
    return String(native);
  },

  /**
   * Parses a boolean from a contract value.
   */
  toBoolean(val: xdr.ScVal): boolean {
    return Boolean(this.toNative(val));
  },
};
