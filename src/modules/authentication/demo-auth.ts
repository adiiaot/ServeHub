import type { DemoDataset, DemoUser, UserRole } from "@/types/domain";
import { isUserRole, type StoragePort } from "@/modules/marketplace/repository";

export const DEMO_SESSION_KEY = "servehub:demo-session:v1";

export interface DemoIdentity {
  userId: string;
  displayName: string;
  role: UserRole;
}

export interface DemoSessionStore {
  read(): DemoIdentity | null;
  write(identity: DemoIdentity): void;
  clear(): void;
}

export interface DemoSessionSnapshot {
  ready: boolean;
  identity: DemoIdentity | null;
}

const serverDemoSessionSnapshot: DemoSessionSnapshot = { ready: false, identity: null };
const demoSessionListeners = new Set<() => void>();
let cachedDemoSessionSnapshot: DemoSessionSnapshot | null = null;

function publishDemoSession(identity: DemoIdentity | null): void {
  cachedDemoSessionSnapshot = { ready: true, identity };
  for (const listener of demoSessionListeners) listener();
}

export function subscribeDemoSession(listener: () => void): () => void {
  demoSessionListeners.add(listener);
  const onStorage = (event: StorageEvent) => {
    if (event.key === DEMO_SESSION_KEY) {
      cachedDemoSessionSnapshot = null;
      listener();
    }
  };
  if (typeof window !== "undefined") window.addEventListener("storage", onStorage);
  return () => {
    demoSessionListeners.delete(listener);
    if (typeof window !== "undefined") window.removeEventListener("storage", onStorage);
  };
}

export function getDemoSessionSnapshot(): DemoSessionSnapshot {
  cachedDemoSessionSnapshot ??= { ready: true, identity: new BrowserDemoSessionStore().read() };
  return cachedDemoSessionSnapshot;
}

export function getServerDemoSessionSnapshot(): DemoSessionSnapshot {
  return serverDemoSessionSnapshot;
}

export class DemoAccountError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "DemoAccountError";
  }
}

/** Returns synthetic demo accounts for role selection; this does not authenticate a real user. */
export function listDemoAccounts(dataset: DemoDataset, role?: UserRole): DemoUser[] {
  return dataset.users.filter((user) => user.isActive && (user.role !== "admin" || role === "admin"))
    .filter((user) => role === undefined || user.role === role);
}

/** Selects a preconfigured synthetic account without requesting a password or personal data. */
export function selectDemoIdentity(dataset: DemoDataset, userId: string): DemoIdentity {
  const account = dataset.users.find((user) => user.id === userId);
  if (!account || !account.isActive) throw new DemoAccountError("The selected demo account is unavailable.");
  return { userId: account.id, displayName: account.displayName, role: account.role };
}

function resolveSessionStorage(provided?: StoragePort): StoragePort | undefined {
  if (provided) return provided;
  if (typeof window === "undefined") return undefined;
  try {
    return window.sessionStorage;
  } catch {
    return undefined;
  }
}

/** Stores only a synthetic role and account ID in this browser session; never a credential. */
export class BrowserDemoSessionStore implements DemoSessionStore {
  constructor(private readonly storage?: StoragePort) {}

  read(): DemoIdentity | null {
    const storage = resolveSessionStorage(this.storage);
    if (!storage) return null;
    try {
      const value: unknown = JSON.parse(storage.getItem(DEMO_SESSION_KEY) ?? "null");
      if (
        typeof value === "object" && value !== null &&
        "userId" in value && typeof value.userId === "string" &&
        "displayName" in value && typeof value.displayName === "string" &&
        "role" in value && isUserRole(value.role)
      ) {
        return { userId: value.userId, displayName: value.displayName, role: value.role };
      }
      return null;
    } catch {
      return null;
    }
  }

  write(identity: DemoIdentity): void {
    const storage = resolveSessionStorage(this.storage);
    if (!storage) throw new DemoAccountError("Session storage is unavailable in this browser.");
    if (!identity.userId || !identity.displayName || !isUserRole(identity.role)) {
      throw new DemoAccountError("Cannot store an invalid demo identity.");
    }
    try {
      storage.setItem(DEMO_SESSION_KEY, JSON.stringify(identity));
      publishDemoSession(identity);
    } catch {
      throw new DemoAccountError("Unable to save the demo role in this browser session.");
    }
  }

  clear(): void {
    const storage = resolveSessionStorage(this.storage);
    if (!storage) {
      publishDemoSession(null);
      return;
    }
    try {
      storage.removeItem(DEMO_SESSION_KEY);
      publishDemoSession(null);
    } catch {
      throw new DemoAccountError("Unable to clear the demo session in this browser.");
    }
  }
}
