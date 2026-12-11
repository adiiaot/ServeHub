import type {
  FeeBreakdown,
  FeeConfiguration,
  FeeRule,
  CurrencyCode,
} from "@/types/domain";

const BASIS_POINT_DENOMINATOR = 10_000n;
const MAX_MINOR_UNITS = Number.MAX_SAFE_INTEGER;

export class InvalidFeeConfigurationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "InvalidFeeConfigurationError";
  }
}

function assertMinorUnits(value: number, label: string): void {
  if (!Number.isSafeInteger(value) || value < 0) {
    throw new InvalidFeeConfigurationError(`${label} must be a non-negative safe integer in minor units.`);
  }
}

function calculateFee(servicePriceMinor: number, rule: FeeRule): number {
  if (!rule || typeof rule !== "object") {
    throw new InvalidFeeConfigurationError("A valid fee rule is required.");
  }
  if (rule.kind === "fixed") {
    assertMinorUnits(rule.amountMinor, "Fixed fee");
    return rule.amountMinor;
  }

  if (!Number.isInteger(rule.basisPoints) || rule.basisPoints < 0 || rule.basisPoints > 10_000) {
    throw new InvalidFeeConfigurationError("Percentage fee must be between 0 and 10000 basis points.");
  }

  const numerator = BigInt(servicePriceMinor) * BigInt(rule.basisPoints);
  const roundedMinor = (numerator + BASIS_POINT_DENOMINATOR / 2n) / BASIS_POINT_DENOMINATOR;
  if (roundedMinor > BigInt(MAX_MINOR_UNITS)) {
    throw new InvalidFeeConfigurationError("Calculated fee exceeds the supported monetary range.");
  }
  return Number(roundedMinor);
}

/** Calculates a simulated checkout breakdown using integer minor units and a fee snapshot. */
export function calculateFeeBreakdown(
  servicePriceMinor: number,
  currency: CurrencyCode,
  configuration: FeeConfiguration,
): FeeBreakdown {
  assertMinorUnits(servicePriceMinor, "Service price");
  if (!configuration || typeof configuration !== "object" || !configuration.rule) {
    throw new InvalidFeeConfigurationError("A valid fee configuration is required.");
  }
  if (configuration.model !== "customer_paid" && configuration.model !== "provider_deducted") {
    throw new InvalidFeeConfigurationError("Fee model must be customer-paid or provider-deducted.");
  }
  if (!/^[A-Z]{3}$/.test(currency)) {
    throw new InvalidFeeConfigurationError("Currency must be a three-letter uppercase ISO code.");
  }
  if (configuration.currency !== currency) {
    throw new InvalidFeeConfigurationError("Fee configuration currency must match the service currency.");
  }

  const platformFeeMinor = calculateFee(servicePriceMinor, configuration.rule);
  if (configuration.model === "provider_deducted" && platformFeeMinor > servicePriceMinor) {
    throw new InvalidFeeConfigurationError("Provider-deducted fees cannot exceed the service price.");
  }

  const customerTotalMinor = configuration.model === "customer_paid"
    ? servicePriceMinor + platformFeeMinor
    : servicePriceMinor;
  const providerEarningsMinor = configuration.model === "provider_deducted"
    ? servicePriceMinor - platformFeeMinor
    : servicePriceMinor;

  assertMinorUnits(customerTotalMinor, "Customer total");
  return {
    servicePriceMinor,
    platformFeeMinor,
    customerTotalMinor,
    providerEarningsMinor,
    platformRevenueMinor: platformFeeMinor,
    currency,
  };
}
