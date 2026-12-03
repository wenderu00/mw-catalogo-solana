/** Matemática local das ferramentas. Tudo em BigInt quando o valor pode passar de 2^53. */

const ZERO = BigInt(0);
const ONE = BigInt(1);
const TWO = BigInt(2);

export const LAMPORTS_PER_SOL = BigInt(1_000_000_000);

/** Overhead fixo de metadados de toda conta, em bytes, no cálculo de rent. */
export const ACCOUNT_STORAGE_OVERHEAD = 128;
/** 3.480 lamports por byte-ano × 2 anos de isenção = 6.960 lamports por byte. */
export const LAMPORTS_PER_BYTE_YEAR = 3_480;
export const EXEMPTION_YEARS = 2;
export const RENT_LAMPORTS_PER_BYTE = LAMPORTS_PER_BYTE_YEAR * EXEMPTION_YEARS;
/** Tamanho máximo de dados de uma conta: 10 MiB. */
export const MAX_ACCOUNT_DATA = 10 * 1024 * 1024;

export const LAMPORTS_PER_SIGNATURE = 5_000;
export const MAX_CU_PER_TX = 1_400_000;
export const MICRO_LAMPORTS_PER_LAMPORT = BigInt(1_000_000);

export const MAX_TX_BYTES = 1_232;

const integer = new Intl.NumberFormat("pt-BR");

/** Formata inteiros (number ou bigint) no padrão pt-BR: 1.000.000. */
export function formatInt(value: number | bigint) {
  return integer.format(value);
}

/** Converte lamports em SOL com precisão exata, ex.: 890.880 lamports → "0,00089088". */
export function formatSol(lamports: bigint, { trim = true }: { trim?: boolean } = {}) {
  const negative = lamports < ZERO;
  const abs = negative ? -lamports : lamports;
  const whole = abs / LAMPORTS_PER_SOL;
  let fraction = (abs % LAMPORTS_PER_SOL).toString().padStart(9, "0");
  if (trim) fraction = fraction.replace(/0+$/, "");
  return `${negative ? "−" : ""}${integer.format(whole)}${fraction ? `,${fraction}` : ""}`;
}

export type ParsedSol = { ok: true; lamports: bigint } | { ok: false; error: string };

/**
 * Lê um valor em SOL digitado pela pessoa sem passar por float.
 * Aceita "1,5", "1.234,567" (pt-BR) e "1.5" (ponto decimal quando não há vírgula).
 */
export function parseSol(text: string): ParsedSol | null {
  const clean = text.replace(/[\s_]/g, "");
  if (!clean) return null;
  let normalized = clean;
  if (clean.includes(",")) normalized = clean.replace(/\./g, "").replace(",", ".");
  else if ((clean.match(/\./g) ?? []).length > 1) normalized = clean.replace(/\./g, "");
  if (!/^\d*(\.\d*)?$/.test(normalized) || !/\d/.test(normalized)) {
    return { ok: false, error: "Use apenas números, com vírgula para os decimais (ex.: 1,5)." };
  }
  const [whole = "", fraction = ""] = normalized.split(".");
  if (fraction.length > 9) {
    return { ok: false, error: "No máximo 9 casas decimais: 0,000000001 SOL é 1 lamport, a menor unidade." };
  }
  const lamports = BigInt(whole || "0") * LAMPORTS_PER_SOL + BigInt((fraction || "").padEnd(9, "0") || "0");
  return { ok: true, lamports };
}

export function rentExemptMinimum(dataBytes: number) {
  return BigInt(ACCOUNT_STORAGE_OVERHEAD + Math.max(0, Math.floor(dataBytes))) * BigInt(RENT_LAMPORTS_PER_BYTE);
}

export function feeEstimate(signatures: number, cuLimit: number, microLamportsPerCu: number) {
  const base = BigInt(Math.max(0, Math.floor(signatures))) * BigInt(LAMPORTS_PER_SIGNATURE);
  const product = BigInt(Math.max(0, Math.floor(cuLimit))) * BigInt(Math.max(0, Math.floor(microLamportsPerCu)));
  // teto da divisão: ceil(a / b) = (a + b − 1) / b
  const priority = (product + MICRO_LAMPORTS_PER_LAMPORT - ONE) / MICRO_LAMPORTS_PER_LAMPORT;
  return { base, priority, total: base + priority, burned: base / TWO, toLeader: base - base / TWO + priority };
}

export const TX_SIGNATURE_BYTES = 64;
export const TX_ACCOUNT_BYTES = 32;
export const TX_HEADER_AND_BLOCKHASH_BYTES = 35;
export const TX_LOOKUP_INDEX_BYTES = 1;

export function txSizeEstimate({
  signatures,
  accounts,
  dataBytes,
  lookedUp,
}: {
  signatures: number;
  accounts: number;
  dataBytes: number;
  /** Contas carregadas via Address Lookup Table (0 quando a ALT está desligada). */
  lookedUp: number;
}) {
  const staticAccounts = Math.max(0, accounts - lookedUp);
  const parts = {
    header: TX_HEADER_AND_BLOCKHASH_BYTES,
    signatures: signatures * TX_SIGNATURE_BYTES,
    staticAccounts: staticAccounts * TX_ACCOUNT_BYTES,
    lookups: lookedUp > 0 ? TX_ACCOUNT_BYTES + lookedUp * TX_LOOKUP_INDEX_BYTES : 0,
    data: dataBytes,
  };
  const total = parts.header + parts.signatures + parts.staticAccounts + parts.lookups + parts.data;
  return { parts, total, staticAccounts };
}
