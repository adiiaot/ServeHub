import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { seedDemoDataset } from "@/data/seed";
import { DEMO_STORAGE_KEY, DemoPersistenceError, LocalDemoRepository, type StoragePort } from "./repository";

function memoryStorage(): StoragePort {
  const values = new Map<string, string>();
  return {
    getItem: (key) => values.get(key) ?? null,
    setItem: (key, value) => { values.set(key, value); },
    removeItem: (key) => { values.delete(key); },
  };
}

describe("LocalDemoRepository", () => {
  it("returns isolated seed data, persists valid records, and resets to seed", () => {
    const storage = memoryStorage();
    const repository = new LocalDemoRepository(storage);
    const initial = repository.read();
    initial.users.pop();
    assert.equal(repository.read().users.length, seedDemoDataset.users.length);

    repository.save(seedDemoDataset);
    assert.notEqual(storage.getItem(DEMO_STORAGE_KEY), null);
    assert.equal(repository.read().bookings.length, seedDemoDataset.bookings.length);
    assert.equal(repository.reset().users.length, seedDemoDataset.users.length);
    assert.equal(storage.getItem(DEMO_STORAGE_KEY), null);
  });

  it("falls back to seed records for corrupted or structurally invalid browser data", () => {
    const storage = memoryStorage();
    const repository = new LocalDemoRepository(storage);
    storage.setItem(DEMO_STORAGE_KEY, "{broken-json");
    assert.equal(repository.read().version, 1);
    storage.setItem(DEMO_STORAGE_KEY, JSON.stringify({ ...seedDemoDataset, bookings: [{ id: "tampered", status: "magic" }] }));
    assert.equal(repository.read().bookings[0]?.id, seedDemoDataset.bookings[0]?.id);
  });

  it("keeps valid older browser data and initializes its optional notifications list", () => {
    const storage = memoryStorage();
    const repository = new LocalDemoRepository(storage);
    const legacyDataset = JSON.parse(JSON.stringify(seedDemoDataset)) as Record<string, unknown>;
    delete legacyDataset.notifications;
    legacyDataset.providers = (legacyDataset.providers as Array<Record<string, unknown>>).map((provider, index) => ({
        ...provider,
        verificationStatus: index === 0 ? "demo_verified" : "not_reviewed",
      }));
    storage.setItem(DEMO_STORAGE_KEY, JSON.stringify(legacyDataset));
    const restored = repository.read();
    assert.equal(restored.bookings.length, seedDemoDataset.bookings.length);
    assert.deepEqual(restored.notifications, []);
    assert.deepEqual(restored.providers.map((provider) => provider.verificationStatus), ["approved", "pending"]);
  });

  it("refuses invalid data instead of persisting an unvalidated payload", () => {
    const repository = new LocalDemoRepository(memoryStorage());
    assert.throws(() => repository.save({ version: 1 } as never), DemoPersistenceError);
  });
});
