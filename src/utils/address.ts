import { StrKey } from '@stellar/stellar-sdk';

/**
 * Utility for Stellar address and contract ID validation.
 */
export const AddressUtils = {
  /**
   * Validates if a string is a valid Stellar public key (G...).
   */
  isValidAddress(address: string): boolean {
    return StrKey.isValidEd25519PublicKey(address);
  },

  /**
   * Validates if a string is a valid Soroban contract ID (C...).
   */
  isValidContractId(contractId: string): boolean {
    return StrKey.isValidContractId(contractId);
  },

  /**
   * Validates if a string is either a valid public key or contract ID.
   */
  isValidAccountId(id: string): boolean {
    return this.isValidAddress(id) || this.isValidContractId(id);
  },

  /**
   * Shortens an address for display (e.g. GABC...XYZ).
   */
  shorten(address: string, chars = 4): string {
    if (!address) return '';
    return `${address.substring(0, chars)}...${address.substring(address.length - chars)}`;
  },
};
