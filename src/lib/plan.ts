export type Phase = { share: number; start: number; end: number; days: number };

/** Rounds the running total, not each phase, so the days always add up to `total`. */
export function fitPlan(shares: number[], total: number): Phase[] {
  let sum = 0;
  let last = 0;
  return shares.map((share) => {
    sum += share;
    const start = last + 1;
    last = Math.round(sum * total);
    return { share, start, end: last, days: last - start + 1 };
  });
}
