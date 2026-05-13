import { z } from 'zod';
import { AddressUtils } from '../utils/address';

export const NetworkConfigSchema = z.object({
  name: z.enum(['mainnet', 'testnet', 'futurenet', 'standalone']),
  rpcUrl: z.string().url(),
  networkPassphrase: z.string().min(1),
  routerContractId: z.string().refine(AddressUtils.isValidContractId, {
    message: 'Invalid router contract ID',
  }),
  registryContractId: z.string().refine(AddressUtils.isValidContractId, {
    message: 'Invalid registry contract ID',
  }).optional(),
});

export const OrionClientConfigSchema = NetworkConfigSchema.extend({
  timeout: z.number().positive().optional().default(30000),
  retryConfig: z.object({
    maxRetries: z.number().nonnegative(),
    delayMs: z.number().nonnegative(),
  }).optional(),
  logLevel: z.enum(['debug', 'info', 'warn', 'error', 'none']).optional().default('info'),
});
