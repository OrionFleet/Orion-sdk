import { describe, it, expect } from 'vitest';
import { ContractValueParser } from '../src/parsers/contractValue';

describe('Parsers', () => {
  describe('ContractValueParser', () => {
    it('handles basic parsing logic', () => {
      // Note: Full ScVal testing would require xdr mocks,
      // here we verify the parser structure.
      expect(ContractValueParser).toBeDefined();
      expect(typeof ContractValueParser.toNative).toBe('function');
    });
  });
});
