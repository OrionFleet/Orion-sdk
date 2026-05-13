# Browser Usage

The Orion SDK is compatible with modern browsers and can be used in React, Vue, Svelte, or vanilla JS applications.

## Bundling Considerations

The SDK depends on `@stellar/stellar-sdk`, which may require polyfills for Node.js globals in older build environments. If using Vite or Webpack 5+, ensure you handle these dependencies:

- `Buffer`
- `process`

## Wallet Integration

When building browser apps, you typically use a wallet like **Freighter** for signing.

```typescript
import { OrionClient, NETWORKS } from '@orion/sdk';
import { isConnected, getPublicKey, signTransaction } from '@stellar/freighter-api';

const client = new OrionClient(NETWORKS.testnet);

async function handleSwap(quote) {
  const address = await getPublicKey();
  const txResult = await client.buildSwapTransaction(address, quote);
  
  // Sign with Freighter
  const signedXdr = await signTransaction(txResult.xdr, {
    networkPassphrase: txResult.networkPassphrase
  });
  
  // Submit via SDK
  const submission = await client.submitSignedTransaction(signedXdr);
}
```

## Security Note
Never include private keys in your frontend code. Always use a trusted wallet provider or a secure backend service for signing operations.
