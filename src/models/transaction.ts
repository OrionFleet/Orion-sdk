import { OrionQuote } from './quote';

/**
 * Result of building a swap transaction.
 */
export interface TransactionBuildResult {
  xdr: string; // Unsigned transaction XDR
  networkPassphrase: string;
  contractId: string;
  quote: OrionQuote;
  warnings: string[];
}

/**
 * Result of submitting a transaction to the network.
 */
export interface TransactionSubmitResult {
  hash: string;
  status: 'pending' | 'success' | 'failed';
  ledger?: number;
  resultXdr?: string;
  error?: string;
}

/**
 * Configuration for polling transaction status.
 */
export interface PollConfig {
  intervalMs?: number;
  timeoutMs?: number;
}
