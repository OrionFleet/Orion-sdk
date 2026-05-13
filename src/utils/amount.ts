import BigNumber from 'bignumber.js';

/**
 * Utility for handling token amounts with high precision.
 * Avoids floating point issues by using BigNumber and integer strings.
 */
export const AmountUtils = {
  /**
   * Converts a decimal amount (e.g. 1.23) to a stroop/integer amount (e.g. 12300000).
   */
  toInteger(amount: string | number, decimals: number): string {
    return new BigNumber(amount)
      .multipliedBy(new BigNumber(10).pow(decimals))
      .integerValue(BigNumber.ROUND_FLOOR)
      .toString();
  },

  /**
   * Converts a stroop/integer amount (e.g. 12300000) to a decimal amount (e.g. 1.23).
   */
  toDecimal(amount: string | bigint, decimals: number): string {
    return new BigNumber(amount.toString())
      .dividedBy(new BigNumber(10).pow(decimals))
      .toString();
  },

  /**
   * Calculates a percentage of an amount.
   * @param amount The base amount
   * @param bps Basis points (1 bps = 0.01%)
   */
  applyBps(amount: string | bigint, bps: number): string {
    return new BigNumber(amount.toString())
      .multipliedBy(bps)
      .dividedBy(10000)
      .integerValue(BigNumber.ROUND_FLOOR)
      .toString();
  },

  /**
   * Adds two amounts.
   */
  add(a: string | bigint, b: string | bigint): string {
    return new BigNumber(a.toString()).plus(b.toString()).toString();
  },

  /**
   * Subtracts two amounts.
   */
  subtract(a: string | bigint, b: string | bigint): string {
    return new BigNumber(a.toString()).minus(b.toString()).toString();
  },

  /**
   * Checks if an amount is zero or negative.
   */
  isZeroOrNegative(amount: string | bigint): boolean {
    return new BigNumber(amount.toString()).isLessThanOrEqualTo(0);
  },
};
