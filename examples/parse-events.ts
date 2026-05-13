import { OrionClient, NETWORKS, EventParser } from '../src';

/**
 * Example: Fetching and parsing contract events
 */
async function main() {
  const client = new OrionClient(NETWORKS.testnet);

  console.log('Fetching recent events...');
  const response = await client.rpc.getEvents({
    startLedger: 123456,
    filters: [
      {
        type: 'contract',
        contractIds: [client.config.routerContractId],
      },
    ],
  });

  console.log(`Found ${response.events.length} events.`);

  response.events.forEach((rawEvent) => {
    const parsed = EventParser.parse(rawEvent);
    console.log(`- Event: ${parsed.type} | Ledger: ${parsed.ledger}`);
    
    if (parsed.type === 'swap_executed') {
      console.log(`  Amount In: ${parsed.data.amountIn}`);
      console.log(`  Amount Out: ${parsed.data.amountOut}`);
    }
  });
}

main().catch(console.error);
