export { gather, assess, parseBatchMints, toCsv } from "./lib/assess.js";
export { isAddress, usd, price, age } from "./lib/core.js";
import { gather, assess } from "./lib/assess.js";

/** Fetch on-chain + market data for a mint and return its full rug risk assessment. */
export async function check(mint, { now = Date.now() } = {}) {
  const data = await gather(mint);
  return assess({ ...data, now });
}
