import { z } from 'zod';
import { AmountUtils } from '../utils/amount';

export const AmountSchema = z.string().refine((val) => {
  try {
    return !AmountUtils.isZeroOrNegative(val);
  } catch {
    return false;
  }
}, {
  message: 'Amount must be a positive integer string',
});

export const SlippageBpsSchema = z.number().int().min(0).max(10000); // 0% to 100%
