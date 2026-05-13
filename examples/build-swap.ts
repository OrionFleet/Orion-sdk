import { OrionClient, NETWORKS, SwapType } from '../src';

/**
 * Example: Building a swap transaction for external signing
 */
async function main() {
  const client = new OrionClient(NETWORKS.testnet);
  const sender = 'GAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA';

  // 1. Get a quote first
  const quote = await client.getQuote({
    type: SwapType.EXACT_INPUT,
    assetIn: 'native',
    assetOut: 'CCW67Z7XUI3J7COIFXYM2Z7Z3Z7Z3Z7Z3Z7Z3Z7Z3Z7Z3Z7Z3Z7Z3Z7Z',
    amount: '10000000',
    slippageBps: 50,
  });

  // 2. Build the transaction
  console.log('Building transaction...');
  const txResult = await client.buildSwapTransaction(sender, quote);

  console.log('Transaction ready for signing:');
  console.log(`- XDR: ${txResult.xdr}`);
  console.log(`- Network: ${txResult.networkPassphrase}`);
  console.log('\nNote: This XDR should be passed to a wallet for signing.');
}

main().catch(console.error);
