# SDK Architecture

The Orion SDK is designed to be modular, predictable, and easy to integrate into both frontend and backend environments.

## Layered Design

1. **Public Client (`OrionClient`)**: The high-level entry point that orchestrates all sub-systems.
2. **Logic Layer**:
   - `RouteEngine`: Handles pathfinding and outcome estimation.
   - `TransactionBuilder`: Constructs unsigned XDR payloads.
3. **Communication Layer**:
   - `RpcProvider`: Abstraction over Soroban RPC for simulations and submissions.
   - `ContractClient`: Low-level contract invocation logic.
4. **Data Layer**:
   - `Models`: Strong TypeScript interfaces for assets, pools, quotes, etc.
   - `Parsers`: Utilities to convert contract data into SDK models.
   - `Validation`: Input checking for addresses, amounts, and configs.

## Key Principles

### Separation of Concerns
Business logic (routing, quote math) is decoupled from communication (RPC calls). This allows for easy testing and the ability to swap out providers if needed.

### Signing Boundaries
The SDK intentionally keeps signing responsibility outside its core. It provides the tools to build and validate transactions, but the actual signing must be handled by the application or a wallet adapter.

### Integer Safety
All token amounts are handled as integer strings (stroops) to avoid floating-point precision issues common in financial applications.
