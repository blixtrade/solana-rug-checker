export interface Finding {
  level: "danger" | "warn" | "ok";
  points: number;
  title: string;
  detail: string;
}

export interface RiskAssessment {
  score: number;
  verdict: "LOW RISK" | "CAUTION" | "HIGH RISK";
  findings: Finding[];
  [key: string]: unknown;
}

export interface GatherResult {
  mint: string;
  mintInfo: unknown;
  report: unknown;
  pair: unknown;
  unavailable?: string[];
}

export declare function gather(mint: string): Promise<GatherResult>;
export declare function assess(input: GatherResult & { now?: number }): RiskAssessment;
export declare function check(mint: string, options?: { now?: number }): Promise<RiskAssessment>;
export declare function parseBatchMints(text: string): string[];
export declare function toCsv(results: Array<Record<string, unknown>>): string;
export declare function isAddress(value: string): boolean;
export declare function usd(value: number | null | undefined): string;
export declare function price(value: number | null | undefined): string;
export declare function age(ms: number | null | undefined): string;
