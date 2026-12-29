/** Parse the --fail-on threshold: 60 by default, otherwise an integer from 0 to 100. */
export function parseFailOn(value) {
  if (value === undefined) return 60;
  const n = typeof value === 'string' && value.trim() !== '' ? Number(value) : NaN;
  if (!Number.isInteger(n) || n < 0 || n > 100) throw new Error(`--fail-on must be a number from 0 to 100, got: ${JSON.stringify(value)} (expected an integer from 0 to 100).`);
  return n;
}
