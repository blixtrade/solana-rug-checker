export interface RiskReason {
  points: number;
  level: "danger" | "warn" | "ok";
  text: string;
}

export interface RiskAssessment {
  mint: string;
  symbol?: string | null;
  name?: string | null;
  score: number;
  level: "low" | "caution" | "high";
  priceUsd?: number | null;
  liquidityUsd?: number | null;
  marketCapUsd?: number | null;
  ageMs?: number | null;
  reasons: RiskReason[];
  [key: string]: unknown;
}

export interface GatherResult {
  mint: string;
  mintInfo: unknown;
  report: unknown;
  pair: unknown;
}

export declare function gather(mint: string): Promise<GatherResult>;
export declare function assess(input: GatherResult & { now?: number }): RiskAssessment;
export declare function check(mint: string, options?: { now?: number }): Promise<RiskAssessment>;
export declare function isAddress(value: string): boolean;
export declare function usd(value: number | null | undefined): string;
export declare function price(value: number | null | undefined): string;
export declare function age(ms: number | null | undefined): string;
