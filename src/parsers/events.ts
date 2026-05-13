import { SorobanRpc } from '@stellar/stellar-sdk';
import { OrionEvent, OrionEventType, SwapExecutedEvent } from '../models/event';
import { ContractValueParser } from './contractValue';

/**
 * Utility for parsing contract events.
 */
export const EventParser = {
  /**
   * Parses a raw RPC event into a typed SDK event.
   */
  parse(rawEvent: SorobanRpc.Api.EventResponse): OrionEvent {
    const type = this.getEventType(rawEvent);
    const base: OrionEvent = {
      type,
      contractId: rawEvent.contractId,
      ledger: rawEvent.ledger,
      ledgerClosedAt: rawEvent.ledgerClosedAt,
      data: rawEvent.value,
    };

    switch (type) {
      case OrionEventType.SWAP_EXECUTED:
        return this.parseSwapExecuted(base, rawEvent);
      default:
        return base;
    }
  },

  private getEventType(event: SorobanRpc.Api.EventResponse): OrionEventType {
    const topic = event.topic[0]; // Usually first topic is event name
    const name = ContractValueParser.toNative(topic);
    
    const mapping: Record<string, OrionEventType> = {
      'swap': OrionEventType.SWAP_EXECUTED,
      'pool_created': OrionEventType.POOL_REGISTERED,
      // ... add other mappings
    };

    return mapping[name] || OrionEventType.UNKNOWN;
  },

  private parseSwapExecuted(base: OrionEvent, event: SorobanRpc.Api.EventResponse): SwapExecutedEvent {
    // In a real implementation, we would extract data from event.value
    return {
      ...base,
      type: OrionEventType.SWAP_EXECUTED,
      data: {
        swapper: '',
        assetIn: '',
        assetOut: '',
        amountIn: '0',
        amountOut: '0',
        route: [],
      },
    };
  },
};
