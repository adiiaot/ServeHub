"use client";

import { useState, type FormEvent } from "react";
import { Calculator, Save } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BrowserDemoSessionStore } from "@/modules/authentication/demo-auth";
import { demoRepository } from "@/modules/marketplace/repository";
import { calculateFeeBreakdown } from "@/modules/service-charges/engine";
import { formatMoney } from "@/lib/money";
import type { FeeConfiguration, FeeModel } from "@/types/domain";
import { useDemoData } from "@/hooks/use-demo-data";

function parseMajorAmount(value: string): number | undefined {
  if (!/^\d{1,9}(?:\.\d{1,2})?$/.test(value)) return undefined;
  const [whole, fraction = ""] = value.split(".");
  const minor = Number(whole) * 100 + Number((fraction + "00").slice(0, 2));
  return Number.isSafeInteger(minor) ? minor : undefined;
}

function parseBasisPoints(value: string): number | undefined {
  const minorPercent = parseMajorAmount(value);
  return minorPercent !== undefined && minorPercent <= 10_000 ? minorPercent : undefined;
}

function ruleValue(configuration: FeeConfiguration): string {
  const amount = configuration.rule.kind === "fixed" ? configuration.rule.amountMinor : configuration.rule.basisPoints;
  return `${Math.floor(amount / 100)}.${String(amount % 100).padStart(2, "0")}`;
}

export function AdminFeeSettings() {
  const dataset = useDemoData();
  const [draft, setDraft] = useState<{ model: FeeModel; kind: "percentage" | "fixed"; value: string } | null>(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const model = draft?.model ?? dataset.feeConfiguration.model;
  const kind = draft?.kind ?? dataset.feeConfiguration.rule.kind;
  const value = draft?.value ?? ruleValue(dataset.feeConfiguration);

  function saveSettings(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    const numericValue = kind === "percentage" ? parseBasisPoints(value) : parseMajorAmount(value);
    if (numericValue === undefined) {
      setError(kind === "percentage" ? "Enter a rate from 0.00% to 100.00%." : "Enter a fixed fee with up to two decimal places.");
      return;
    }

    try {
      const current = demoRepository.read();
      const identity = new BrowserDemoSessionStore().read();
      if (identity?.role !== "admin") throw new Error("Administrator demo role required.");
      const lowestActiveListingPrice = current.listings.filter((listing) => listing.isActive).reduce((lowest, listing) => Math.min(lowest, listing.priceMinor), Number.MAX_SAFE_INTEGER);
      if (model === "provider_deducted" && kind === "fixed" && numericValue > lowestActiveListingPrice) {
        setError("A provider-deducted fixed fee must not exceed the lowest active service price.");
        return;
      }
      const configuration: FeeConfiguration = {
        id: `fee_config_${crypto.randomUUID().replaceAll("-", "")}`,
        model,
        currency: "NGN",
        rule: kind === "percentage" ? { kind, basisPoints: numericValue } : { kind, amountMinor: numericValue },
        effectiveAt: new Date().toISOString(),
        updatedBy: identity.userId,
      };
      calculateFeeBreakdown(10_000_000, "NGN", configuration);
      const next = { ...current, feeConfiguration: configuration };
      demoRepository.save(next);
      setDraft(null);
      setMessage("Fee settings saved for future simulated checkouts. Existing transaction snapshots are unchanged.");
    } catch {
      setError("These fee settings are invalid or could not be saved in this browser.");
    }
  }

  let preview: ReturnType<typeof calculateFeeBreakdown> | undefined;
  try { preview = calculateFeeBreakdown(10_000_000, "NGN", dataset.feeConfiguration); } catch { preview = undefined; }

  return (
    <div className="fee-settings-layout" data-tour="admin-fees">
      <Card>
        <CardHeader><CardTitle>Future checkout fee</CardTitle></CardHeader>
        <CardContent>
          <form className="fee-settings-form" onSubmit={saveSettings}>
            <label><span>Calculation model</span><select value={model} onChange={(event) => setDraft({ model: event.target.value as FeeModel, kind, value })}><option value="customer_paid">Customer pays the fee</option><option value="provider_deducted">Deduct from provider earnings</option></select></label>
            <label><span>Fee type</span><select value={kind} onChange={(event) => setDraft({ model, kind: event.target.value as "percentage" | "fixed", value })}><option value="percentage">Percentage</option><option value="fixed">Fixed amount (NGN)</option></select></label>
            <label><span>{kind === "percentage" ? "Rate (%)" : "Fixed fee (NGN)"}</span><input inputMode="decimal" value={value} onChange={(event) => setDraft({ model, kind, value: event.target.value })} aria-describedby="fee-help" /></label>
            <small id="fee-help">Use up to two decimal places. Percentage rates are limited to 100%.</small>
            {error && <p className="form-error" role="alert">{error}</p>}
            {message && <p className="form-success" role="status">{message}</p>}
            <button type="submit" className="primary-action"><Save size={14} /> Save future fee settings</button>
          </form>
        </CardContent>
      </Card>

      <Card className="fee-preview-card">
        <CardHeader><CardTitle><Calculator size={16} /> Example on ₦100,000 service</CardTitle></CardHeader>
        <CardContent>
          {preview ? <dl className="fee-breakdown">
            <div><dt>Service price</dt><dd>{formatMoney(preview.servicePriceMinor, "NGN")}</dd></div>
            <div><dt>Platform fee</dt><dd>{formatMoney(preview.platformFeeMinor, "NGN")}</dd></div>
            <div><dt>Customer pays</dt><dd>{formatMoney(preview.customerTotalMinor, "NGN")}</dd></div>
            <div><dt>Provider receives</dt><dd>{formatMoney(preview.providerEarningsMinor, "NGN")}</dd></div>
          </dl> : <p className="form-error">Current settings cannot produce this example.</p>}
          <p className="dashboard-disclaimer">Changing settings affects future checkouts only. Historical fee snapshots are retained. This preview is simulated and does not process a payment.</p>
        </CardContent>
      </Card>
    </div>
  );
}
