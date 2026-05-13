/**
 * Utility for time and timestamp handling.
 */
export const TimeUtils = {
  /**
   * Returns current unix timestamp in seconds.
   */
  now(): number {
    return Math.floor(Date.now() / 1000);
  },

  /**
   * Adds seconds to a timestamp.
   */
  addSeconds(timestamp: number, seconds: number): number {
    return timestamp + seconds;
  },

  /**
   * Formats a timestamp to ISO string.
   */
  formatISO(timestamp: number): string {
    return new Date(timestamp * 1000).toISOString();
  },

  /**
   * Sleeps for a given duration.
   */
  async sleep(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
  },
};
