# Transaction Flow

Integrating Orion involves a clear 4-step process to ensure user safety and predictable execution.

## 1. Quote Creation
The application requests a quote via `client.getQuote()`. The SDK:
- Finds the best path.
- Estimates the output amount.
- Calculates the minimum output based on slippage tolerance.

## 2. Transaction Preparation
Using the quote, the application calls `client.buildSwapTransaction()`. The SDK:
- Fetches the current account sequence from the RPC.
- Builds an unsigned Stellar transaction containing the Soroban `InvokeHostFunction` operation.
- Returns the XDR payload.

## 3. External Signing
**This step happens outside the SDK.**
The application presents the transaction details to the user. Once approved, the application signs the XDR using a wallet (e.g., Freighter), a hardware module, or a secure signing service.

## 4. Submission & Polling
The application submits the signed XDR via `client.submitSignedTransaction()`.
The SDK:
- Submits the transaction to the RPC.
- Provides a `pollTransaction()` method to wait for confirmation and parse the final result.
- Returns the transaction hash and execution status.
