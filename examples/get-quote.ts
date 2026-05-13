import { OrionClient, NETWORKS, SwapType } from '../src';

/**
 * Example: Fetching a swap quote
 */
async function main() {
  const client = new OrionClient(NETWORKS.testnet);

  const quoteRequest = {
    type: SwapType.EXACT_INPUT,
    assetIn: 'native', // XLM
    assetOut: 'CCW67Z7XUI3J7COIFXYM2Z7Z3Z7Z3Z7Z3Z7Z3Z7Z3Z7Z3Z7Z3Z7Z3Z7Z', // USDC
    amount: '10000000', // 10 XLM
    slippageBps: 50, // 0.5%
  };

  console.log('Fetching quote...');
  const quote = await client.getQuote(quoteRequest);

  console.log('Quote received:');
  console.log(`- Expected output: ${quote.amountOut}`);
  console.log(`- Minimum output: ${quote.minAmountOut}`);
  console.log(`- Price impact: ${quote.priceImpact}%`);
  console.log(`- Route hops: ${quote.route.legs.length}`);
}

main().catch(console.error);
