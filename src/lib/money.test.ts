import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { formatMoney, parseMoneyToMinor } from "./money";

describe("formatMoney", () => {
  it("formats minor units using currency-specific decimals without floating calculations", () => {
    assert.match(formatMoney(12_500_000, "NGN", "en-NG"), /125,000\.00/);
    assert.equal(formatMoney(1, "USD", "en-US"), "$0.01");
    assert.match(formatMoney(125, "JPY", "ja-JP"), /125/);
  });

  it("rejects unsafe values and malformed currency codes", () => {
    assert.throws(() => formatMoney(1.25, "NGN"), RangeError);
    assert.throws(() => formatMoney(-1, "NGN"), RangeError);
    assert.throws(() => formatMoney(10, "ngn"), RangeError);
  });

  it("parses plain decimal strings into minor units without accepting ambiguous formatting", () => {
    assert.equal(parseMoneyToMinor("1250.05", "NGN"), 125_005);
    assert.equal(parseMoneyToMinor("1,250.05", "NGN"), undefined);
    assert.equal(parseMoneyToMinor("1e3", "NGN"), undefined);
    assert.equal(parseMoneyToMinor("12.50", "JPY"), undefined);
  });
});
