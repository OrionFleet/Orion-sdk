# Testing

The Orion SDK is built with testability in mind, providing both unit tests and a robust mock client.

## Unit Tests
Unit tests cover individual components like validation, amount formatting, and slippage logic.
Run them with:
```bash
npm test
```

## Mock Client
The `MockOrionClient` allows you to develop and test your application without needing a live Stellar network or RPC endpoint.

```typescript
import { MockOrionClient } from '@orion/sdk';

const client = new MockOrionClient();
const assets = await client.listSupportedAssets(); // Returns mock assets
```

## Adding Fixtures
New test fixtures can be added to `src/mocks/fixtures.ts` to simulate different network states or edge cases.

## Integration Testing
For testing against a live network:
1. Copy `.env.example` to `.env`.
2. Configure a valid Testnet RPC URL and contract IDs.
3. Run integration tests (optional, if implemented).
