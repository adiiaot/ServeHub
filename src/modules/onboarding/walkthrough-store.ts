import type { DemoIdentity } from "@/modules/authentication/demo-auth";

const WALKTHROUGH_EVENT = "servehub:walkthrough-change";
const memoryProgress = new Map<string, WalkthroughProgress>();

export type WalkthroughProgress = Readonly<{ step: number; dismissed: boolean }>;

function storageKey(identity: DemoIdentity): string {
  return `servehub:walkthrough:v1:${identity.role}:${identity.userId}`;
}

/** Reads the current role tour position, supporting the older dismissed-only marker. */
function readProgress(identity: DemoIdentity): WalkthroughProgress {
  const key = storageKey(identity);
  try {
    const stored = window.sessionStorage.getItem(key);
    if (stored === "dismissed") return { step: 0, dismissed: true };
    if (stored) {
      const parsed: unknown = JSON.parse(stored);
      if (typeof parsed === "object" && parsed !== null && "step" in parsed && "dismissed" in parsed &&
        Number.isSafeInteger(parsed.step) && Number(parsed.step) >= 0 && typeof parsed.dismissed === "boolean") {
        return { step: Number(parsed.step), dismissed: parsed.dismissed };
      }
    }
  } catch {
    // Continue with the in-memory fallback when session storage is disabled.
  }
  return memoryProgress.get(key) ?? { step: 0, dismissed: false };
}

/** Returns a stable serialized snapshot for React external-store subscriptions. */
export function getWalkthroughSnapshot(identity: DemoIdentity): string {
  return JSON.stringify(readProgress(identity));
}

export function subscribeWalkthrough(identity: DemoIdentity, listener: () => void): () => void {
  if (typeof window === "undefined") return () => undefined;
  const key = storageKey(identity);
  const onChange = (event: Event) => {
    if (event instanceof CustomEvent && event.detail === key) listener();
  };
  window.addEventListener(WALKTHROUGH_EVENT, onChange);
  return () => window.removeEventListener(WALKTHROUGH_EVENT, onChange);
}

/** Persists tour state and notifies mounted tour controls in the current browser tab. */
function saveProgress(identity: DemoIdentity, progress: WalkthroughProgress): void {
  const key = storageKey(identity);
  memoryProgress.set(key, progress);
  if (typeof window !== "undefined") {
    try {
      window.sessionStorage.setItem(key, JSON.stringify(progress));
    } catch {
      // The in-memory progress still survives route changes within this app session.
    }
    window.dispatchEvent(new CustomEvent(WALKTHROUGH_EVENT, { detail: key }));
  }
}

/** Saves the current role-specific tour step so navigation and refreshes do not lose progress. */
export function setWalkthroughStep(identity: DemoIdentity, step: number): void {
  const safeStep = Number.isSafeInteger(step) && step >= 0 ? step : 0;
  saveProgress(identity, { step: safeStep, dismissed: false });
}

/** Marks the optional tour as dismissed for this demo role and session. */
export function dismissWalkthrough(identity: DemoIdentity): void {
  saveProgress(identity, { ...readProgress(identity), dismissed: true });
}

/** Restarts a dismissed or partially completed tour at its first step. */
export function resetWalkthrough(identity: DemoIdentity): void {
  saveProgress(identity, { step: 0, dismissed: false });
}
