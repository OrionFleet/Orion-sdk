/**
 * Represents a reference to a Stellar account.
 */
export interface AccountReference {
  address: string;
}

/**
 * Detailed account state from the RPC.
 */
export interface AccountState extends AccountReference {
  sequence: string;
  balances: AssetBalance[];
}

export interface AssetBalance {
  assetId: string;
  amount: string; // BigInt string
}
