/**
 * Utility for parsing ledger-related data.
 */
export const LedgerParser = {
  /**
   * Parses a ledger sequence from a string or number.
   */
  toSequence(val: string | number): number {
    return typeof val === 'string' ? parseInt(val, 10) : val;
  },

  /**
   * Formats a ledger timestamp.
   */
  toTimestamp(val: string): number {
    return Math.floor(new Date(val).getTime() / 1000);
  },
};
