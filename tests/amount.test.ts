import { describe, it, expect } from 'vitest';
import { AmountUtils } from '../src/utils/amount';

describe('AmountUtils', () => {
  it('converts decimal to integer correctly', () => {
    expect(AmountUtils.toInteger('1.23', 7)).toBe('12300000');
    expect(AmountUtils.toInteger(10, 7)).toBe('100000000');
  });

  it('converts integer to decimal correctly', () => {
    expect(AmountUtils.toDecimal('12300000', 7)).toBe('1.23');
    expect(AmountUtils.toDecimal(BigInt(100000000), 7)).toBe('10');
  });

  it('applies basis points correctly', () => {
    expect(AmountUtils.applyBps('1000000', 50)).toBe('5000'); // 0.5% of 1M
    expect(AmountUtils.applyBps('1000000', 100)).toBe('10000'); // 1% of 1M
  });

  it('identifies zero or negative amounts', () => {
    expect(AmountUtils.isZeroOrNegative('0')).toBe(true);
    expect(AmountUtils.isZeroOrNegative('-1')).toBe(true);
    expect(AmountUtils.isZeroOrNegative('100')).toBe(false);
  });
});
