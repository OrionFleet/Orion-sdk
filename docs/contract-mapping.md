# Contract Mapping

This document maps SDK methods to the underlying Orion Soroban contract functions.

## Router Contract

| SDK Method | Contract Function | Notes |
|------------|-------------------|-------|
| `buildSwapTransaction` (Exact In) | `swap_exact_in` | Takes path, amount_in, and min_amount_out |
| `buildSwapTransaction` (Exact Out) | `swap_exact_out` | Takes path, amount_out, and max_amount_in |

## Registry Contract

| SDK Method | Contract Function | Notes |
|------------|-------------------|-------|
| `listSupportedAssets` | `get_assets` | Returns array of asset identifiers |
| `listPools` | `get_pools` | Returns array of pool contract IDs |

## Pool Contract

| SDK Method | Contract Function | Notes |
|------------|-------------------|-------|
| `getPool` | `get_pool_state` | Returns reserves, fee, and status |

## Event Mapping

| Contract Event | SDK Event Type |
|----------------|----------------|
| `swap` | `SWAP_EXECUTED` |
| `pool_created` | `POOL_REGISTERED` |
| `reserves_updated`| `POOL_UPDATED` |
