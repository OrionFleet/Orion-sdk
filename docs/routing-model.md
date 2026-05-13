# Routing Model

Orion uses a graph-based routing model to find the most efficient path between any two assets.

## Path Types

### Direct Routes
A swap between two assets that share a common liquidity pool.
- `A -> B`

### Multi-hop Routes
A swap that traverses multiple pools to reach the destination asset.
- `A -> Pool1 -> B -> Pool2 -> C`
- The SDK defaults to a maximum of 3 hops to balance gas costs and execution speed.

## Route Legs
Each hop in a route is represented as a `RouteLeg`, containing:
- `poolId`: The contract ID of the liquidity source.
- `assetIn`: The input asset for this specific leg.
- `assetOut`: The output asset for this specific leg.

## Quote Calculations
All calculations are performed using BigInt-safe math. 
- **Exact Input**: You specify the amount you want to spend; the SDK estimates the output.
- **Exact Output**: You specify the amount you want to receive; the SDK estimates the cost.

## Slippage Handling
Slippage tolerance is expressed in basis points (BPS).
- 1 BPS = 0.01%
- 50 BPS = 0.5%
- 100 BPS = 1%

The SDK calculates a `minAmountOut` (for exact input) or `maxAmountIn` (for exact output) which is enforced by the smart contract at execution time.
