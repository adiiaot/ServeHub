import { Badge } from "@/components/ui/badge";

const positive = new Set(["completed", "successful"]);
const danger = new Set(["rejected", "failed"]);
const warning = new Set(["cancelled", "refunded"]);
const info = new Set(["accepted", "confirmed", "in_progress"]);

export function StatusBadge({ status }: { status: string }) {
  const variant = positive.has(status) ? "positive" : danger.has(status) ? "danger" : warning.has(status) ? "warning" : info.has(status) ? "info" : "neutral";
  const label = status.replaceAll("_", " ");
  return <Badge variant={variant}>{label}</Badge>;
}
