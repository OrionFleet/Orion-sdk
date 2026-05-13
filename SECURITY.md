# Security Policy

## Responsible Disclosure

If you discover a security vulnerability within this SDK, please send an e-mail to security@orion.network. All security vulnerabilities will be promptly addressed.

## Private Key Handling

**The Orion SDK never stores, transmits, or manages private keys.** 

Developers are responsible for:
- Implementing secure signing logic.
- Using trusted wallet providers or hardware security modules (HSMs).
- Ensuring private keys are never exposed in logs or client-side code.

## Transaction Signing Boundaries

The SDK provides tools to build unsigned transaction XDRs. It is the responsibility of the calling application to:
1. Review the transaction details (assets, amounts, slippage).
2. Sign the transaction using a secure method.
3. Submit the signed transaction via the SDK or a custom RPC client.

## RPC Trust Assumptions

The SDK relies on the provided Soroban RPC endpoint. Ensure you use a trusted RPC provider, as a malicious RPC could return incorrect state or simulation results.

## Quote and Slippage Risks

Always implement slippage checks. The SDK allows setting a `slippageTolerance` in basis points. Setting this too high may result in unfavorable execution prices.

## Disclaimer

This SDK is provided "as is" without warranty of any kind. It has not been formally audited. Do not rely on the SDK alone for high-value transactions without independent code review and testing.
