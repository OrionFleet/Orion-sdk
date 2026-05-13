import { z } from 'zod';
import { AddressUtils } from '../utils/address';

export const AssetIdSchema = z.string().refine((val) => {
  return val === 'native' || AddressUtils.isValidContractId(val);
}, {
  message: 'Invalid asset ID. Must be "native" or a valid contract ID.',
});
