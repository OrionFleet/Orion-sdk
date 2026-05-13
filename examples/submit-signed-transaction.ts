import { OrionClient, NETWORKS } from '../src';

/**
 * Example: Submitting a signed transaction and polling for result
 */
async function main() {
  const client = new OrionClient(NETWORKS.testnet);
  
  // This XDR would normally come from a wallet after signing
  const signedXdr = 'AAAAAgAAA...'; 

  console.log('Submitting signed transaction...');
  const submission = await client.submitSignedTransaction(signedXdr);
  console.log(`Transaction submitted! Hash: ${submission.hash}`);

  console.log('Polling for result...');
  const result = await client.pollTransaction(submission.hash, {
    timeoutMs: 60000,
    intervalMs: 3000,
  });

  if (result.status === 'success') {
    console.log(`Swap successful in ledger ${result.ledger}`);
  } else {
    console.error('Swap failed:', result.error);
  }
}

main().catch(console.error);
