# Orion SDK

The official TypeScript SDK for interacting with **Orion**, a Stellar Soroban-based liquidity routing and execution layer.

Orion helps developers discover optimal asset routes, generate swap quotes, and build transactions for seamless integration into wallets, dashboards, bots, and backend services.

## Features

- 🧩 **Main SDK Client**: Easy-to-use `OrionClient` for all common workflows.
- 🛣️ **Route Discovery**: Multi-hop route finding with pool constraints.
- 📊 **Quote Generation**: Accurate estimation of swap outcomes with slippage protection.
- 🏗️ **Transaction Building**: Prepare unsigned Soroban transactions for external signing.
- 📡 **Event Parsing**: Typed parsing of contract events for history and monitoring.
- 🧪 **Mock Client**: Deterministic mock client for testing without RPC dependencies.
- 🔒 **Security First**: No private key management, focused on safe transaction preparation.

## Installation

```bash
npm install @orion/sdk
```

## Quick Start

### 1. Initialize the Client

```typescript
import { OrionClient, NETWORKS } from '@orion/sdk';

const client = new OrionClient({
  ...NETWORKS.testnet,
  logLevel: 'info',
});
```

### 2. Get a Swap Quote

```typescript
const quote = await client.getQuote({
  type: 'exact_input',
  assetIn: 'native',
  assetOut: 'CCW67Z7XUI3J7COIFXYM2Z7Z3Z7Z3Z7Z3Z7Z3Z7Z3Z7Z3Z7Z3Z7Z3Z7Z', // USDC
  amount: '10000000', // 10 XLM (7 decimals)
  slippageBps: 50, // 0.5%
});

console.log(`Estimated output: ${quote.amountOut}`);
```

### 3. Build a Swap Transaction

```typescript
const sender = 'G...';
const txBuild = await client.buildSwapTransaction(sender, quote);

// Application reviews txBuild.xdr and signs it externally
```

## Documentation

Comprehensive documentation is available in the `docs/` directory:

- [Architecture](./docs/architecture.md)
- [Transaction Flow](./docs/transaction-flow.md)
- [Routing Model](./docs/routing-model.md)
- [Error Handling](./docs/error-handling.md)
- [Browser Usage](./docs/browser-usage.md)

## Development & Testing

```bash
npm install
npm test
npm run build
```

## Security

Please see [SECURITY.md](./SECURITY.md) for security policies and private key handling guidelines.

## License

MIT © Orion Maintainers
