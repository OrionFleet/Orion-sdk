import { describe, it, expect } from 'vitest';
import { AddressUtils } from '../src/utils/address';
import { AmountSchema, SlippageBpsSchema } from '../src/validation/amount';

describe('Validation', () => {
  describe('AddressUtils', () => {
    it('validates public keys correctly', () => {
      expect(AddressUtils.isValidAddress('GAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA')).toBe(true);
      expect(AddressUtils.isValidAddress('INVALID')).toBe(false);
    });

    it('validates contract IDs correctly', () => {
      expect(AddressUtils.isValidContractId('CAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA')).toBe(true);
      expect(AddressUtils.isValidContractId('GAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA')).toBe(false);
    });
  });

  describe('AmountSchema', () => {
    it('accepts positive integer strings', () => {
      expect(AmountSchema.safeParse('100').success).toBe(true);
    });

    it('rejects zero or negative', () => {
      expect(AmountSchema.safeParse('0').success).toBe(false);
      expect(AmountSchema.safeParse('-5').success).toBe(false);
    });
  });

  describe('SlippageBpsSchema', () => {
    it('accepts valid range 0-10000', () => {
      expect(SlippageBpsSchema.safeParse(0).success).toBe(true);
      expect(SlippageBpsSchema.safeParse(500).success).toBe(true);
      expect(SlippageBpsSchema.safeParse(10000).success).toBe(true);
    });

    it('rejects out of range', () => {
      expect(SlippageBpsSchema.safeParse(-1).success).toBe(false);
      expect(SlippageBpsSchema.safeParse(10001).success).toBe(false);
    });
  });
});
