import type { CurrencyCode } from "@/types/domain";

/** Formats safe integer minor units without using floating-point arithmetic for the displayed digits. */
export function formatMoney(minorUnits: number, currency: CurrencyCode, locale = "en-NG"): string {
  if (!Number.isSafeInteger(minorUnits) || minorUnits < 0) {
    throw new RangeError("Money must be a non-negative safe integer in minor units.");
  }
  if (!/^[A-Z]{3}$/.test(currency)) throw new RangeError("Currency must be an uppercase ISO code.");

  const currencyFormatter = new Intl.NumberFormat(locale, { style: "currency", currency });
  const fractionDigits = currencyFormatter.resolvedOptions().maximumFractionDigits ?? 2;
  const scale = 10n ** BigInt(fractionDigits);
  const amount = BigInt(minorUnits);
  const major = amount / scale;
  const fractional = amount % scale;
  const parts = currencyFormatter.formatToParts(major);

  if (fractionDigits === 0) return parts.map((part) => part.value).join("");

  const fractionText = new Intl.NumberFormat(locale, {
    useGrouping: false,
    minimumIntegerDigits: fractionDigits,
    maximumFractionDigits: 0,
  }).format(fractional);

  return parts.map((part) => part.type === "fraction" ? fractionText : part.value).join("");
}

/** Parses a plain decimal input into integer minor units without accepting grouping or exponent notation. */
export function parseMoneyToMinor(input: string, currency: CurrencyCode): number | undefined {
  if (!/^[0-9]{1,12}(?:\.[0-9]{1,4})?$/.test(input)) return undefined;

  let fractionDigits: number;
  try {
    fractionDigits = new Intl.NumberFormat("en", { style: "currency", currency }).resolvedOptions().maximumFractionDigits ?? 2;
  } catch {
    return undefined;
  }

  const [whole = "0", fraction = ""] = input.split(".");
  if (fraction.length > fractionDigits) return undefined;
  const scale = 10n ** BigInt(fractionDigits);
  const fractionalMinor = fractionDigits === 0 ? 0n : BigInt(fraction.padEnd(fractionDigits, "0") || "0");
  const minor = BigInt(whole) * scale + fractionalMinor;
  return minor <= BigInt(Number.MAX_SAFE_INTEGER) ? Number(minor) : undefined;
}
