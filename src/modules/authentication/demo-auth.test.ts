import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { seedDemoDataset } from "@/data/seed";
import { BrowserDemoSessionStore, DemoAccountError, listDemoAccounts, selectDemoIdentity } from "./demo-auth";
import type { StoragePort } from "@/modules/marketplace/repository";

function memoryStorage(): StoragePort {
  const values = new Map<string, string>();
  return {
    getItem: (key) => values.get(key) ?? null,
    setItem: (key, value) => { values.set(key, value); },
    removeItem: (key) => { values.delete(key); },
  };
}

describe("mock demo access", () => {
  it("lists role-specific synthetic accounts without passwords", () => {
    assert.equal(listDemoAccounts(seedDemoDataset).length, 4);
    assert.equal(listDemoAccounts(seedDemoDataset, "admin").length, 1);
    assert.throws(() => selectDemoIdentity(seedDemoDataset, "unknown"), DemoAccountError);
  });

  it("stores and clears only a synthetic role identity in session storage", () => {
    const store = new BrowserDemoSessionStore(memoryStorage());
    const identity = selectDemoIdentity(seedDemoDataset, "user_customer_01");
    store.write(identity);
    assert.deepEqual(store.read(), identity);
    store.clear();
    assert.equal(store.read(), null);
  });
});
