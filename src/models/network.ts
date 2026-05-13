/**
 * Supported Stellar network names.
 */
export type NetworkName = 'mainnet' | 'testnet' | 'futurenet' | 'standalone';

/**
 * Network configuration for the Orion SDK.
 */
export interface NetworkConfig {
  name: NetworkName;
  rpcUrl: string;
  networkPassphrase: string;
  routerContractId: string;
  registryContractId?: string;
}
