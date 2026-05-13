import { AmountUtils } from './amount';

/**
 * Utility for slippage calculations.
 */
export const SlippageUtils = {
  /**
   * Calculates the minimum amount out given an expected amount and slippage tolerance.
   * minAmountOut = expectedAmount * (1 - slippageBps / 10000)
   */
  calculateMinAmountOut(expectedAmount: string, slippageBps: number): string {
    const slippageAmount = AmountUtils.applyBps(expectedAmount, slippageBps);
    return AmountUtils.subtract(expectedAmount, slippageAmount);
  },

  /**
   * Calculates the maximum amount in given an expected amount and slippage tolerance.
   * maxAmountIn = expectedAmount * (1 + slippageBps / 10000)
   */
  calculateMaxAmountIn(expectedAmount: string, slippageBps: number): string {
    const slippageAmount = AmountUtils.applyBps(expectedAmount, slippageBps);
    return AmountUtils.add(expectedAmount, slippageAmount);
  },
};
