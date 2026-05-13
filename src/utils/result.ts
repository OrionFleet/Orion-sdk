/**
 * Type-safe result wrapper for async operations.
 */
export type Result<T, E = Error> = { ok: true; value: T } | { ok: false; error: E };

export const ResultUtils = {
  ok<T>(value: T): Result<T, never> {
    return { ok: true, value };
  },

  error<E>(error: E): Result<never, E> {
    return { ok: false, error };
  },

  async fromPromise<T>(promise: Promise<T>): Promise<Result<T, Error>> {
    try {
      const value = await promise;
      return { ok: true, value };
    } catch (e) {
      return { ok: false, error: e instanceof Error ? e : new Error(String(e)) };
    }
  },
};
