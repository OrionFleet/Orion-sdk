# Roadmap

The Orion SDK is actively evolving to support more complex liquidity routing and better developer experience.

## Phase 1: Core Foundation (Current)
- [x] Basic routing and quote generation.
- [x] Unsigned transaction building.
- [x] Event parsing for swaps and liquidity events.
- [x] Mock client for local development.

## Phase 2: Enhanced Routing & DX
- [ ] **Generated Contract Bindings**: Automatic type generation for all Orion contracts.
- [ ] **Quote Caching**: Reduce RPC calls for repeated route requests.
- [ ] **Live Event Subscriptions**: Helpers for real-time monitoring via RPC event streaming.
- [ ] **Richer Wallet Adapters**: Built-in support for popular Stellar wallets.

## Phase 3: Advanced Features
- [ ] **Route Ranking Strategies**: Allow users to prioritize speed, cost, or gas efficiency.
- [ ] **Transaction Status Hooks**: React hooks package for managing swap state in UIs.
- [ ] **Integration Test Harness**: Automated environment for testing against a local Soroban network.
- [ ] **Support for Custom Pool Models**: Easily plug in new AMM designs.
