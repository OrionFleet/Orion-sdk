import { OrionClient, NETWORKS } from '../src';

/**
 * Example: Initializing the OrionClient
 */
async function main() {
  // 1. Using pre-defined network configuration
  const client = new OrionClient({
    ...NETWORKS.testnet,
    logLevel: 'info',
  });

  console.log('Client initialized:', client.config.name);

  // 2. Custom configuration
  const customClient = new OrionClient({
    name: 'standalone',
    rpcUrl: 'http://localhost:8000/soroban/rpc',
    networkPassphrase: 'Standalone Network ; February 2024',
    routerContractId: 'CAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA',
    timeout: 10000,
    logLevel: 'debug',
  });

  console.log('Custom client initialized:', customClient.config.name);
}

main().catch(console.error);
