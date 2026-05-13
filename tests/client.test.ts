import { describe, it, expect } from 'vitest';
import { OrionClient, NETWORKS } from '../src';

describe('OrionClient', () => {
  it('initializes with testnet config', () => {
    const client = new OrionClient(NETWORKS.testnet);
    expect(client.config.name).toBe('testnet');
    expect(client.config.routerContractId).toBeDefined();
  });

  it('fails with invalid config', () => {
    expect(() => {
      new OrionClient({
        name: 'testnet',
        rpcUrl: 'not-a-url',
        networkPassphrase: '',
        routerContractId: 'invalid',
      } as any);
    }).toThrow();
  });
});
