/**
 * Format a date as "2026-12-11".
 * Uses UTC so the output matches the stored calendar date.
 */
export function formatDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}
