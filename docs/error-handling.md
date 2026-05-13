# Error Handling

The Orion SDK uses a structured error system to help developers diagnose and handle issues gracefully.

## `OrionError` Class

All SDK-specific errors are instances of `OrionError`, which includes:
- `code`: A string constant from `OrionErrorCode`.
- `message`: A human-readable description.
- `details`: (Optional) Underlying error or context data.

## Common Error Codes

| Code | Description | Recommended Action |
|------|-------------|--------------------|
| `INVALID_AMOUNT` | Provided amount is zero or negative. | Check user input validation. |
| `ROUTE_NOT_FOUND` | No path exists between assets. | Notify user of lack of liquidity. |
| `SLIPPAGE_TOO_HIGH` | Estimated slippage exceeds threshold. | Suggest user adjust tolerance. |
| `RPC_FAILURE` | Network communication error. | Check RPC status or retry with backoff. |
| `TIMEOUT` | Polling for transaction result timed out. | Check transaction hash manually on an explorer. |

## Example Usage

```typescript
try {
  const quote = await client.getQuote(request);
} catch (error) {
  if (error instanceof OrionError) {
    console.error(`Error ${error.code}: ${error.message}`);
    // Handle specific codes
    if (error.code === 'ROUTE_NOT_FOUND') {
       // ...
    }
  }
}
```
