import assert from "node:assert/strict";
import { afterEach, beforeEach, describe, it } from "node:test";
import type { DemoIdentity } from "@/modules/authentication/demo-auth";
import { dismissWalkthrough, getWalkthroughSnapshot, resetWalkthrough, setWalkthroughStep } from "./walkthrough-store";

const identity: DemoIdentity = {
  role: "customer",
  userId: "user_customer_tour_test",
  displayName: "Tour Test",
};

let previousWindow: PropertyDescriptor | undefined;
let values: Map<string, string>;

beforeEach(() => {
  previousWindow = Object.getOwnPropertyDescriptor(globalThis, "window");
  values = new Map();
  const fakeWindow = {
    sessionStorage: {
      getItem: (key: string) => values.get(key) ?? null,
      setItem: (key: string, value: string) => { values.set(key, value); },
    },
    dispatchEvent: () => true,
  };
  Object.defineProperty(globalThis, "window", { configurable: true, value: fakeWindow });
});

afterEach(() => {
  if (previousWindow) Object.defineProperty(globalThis, "window", previousWindow);
  else Reflect.deleteProperty(globalThis, "window");
});

describe("role tour progress", () => {
  it("starts new users at the first step and keeps progress through route changes", () => {
    assert.deepEqual(JSON.parse(getWalkthroughSnapshot(identity)), { step: 0, dismissed: false });
    setWalkthroughStep(identity, 3);
    assert.deepEqual(JSON.parse(getWalkthroughSnapshot(identity)), { step: 3, dismissed: false });
  });

  it("allows users to dismiss and restart the tour", () => {
    setWalkthroughStep(identity, 2);
    dismissWalkthrough(identity);
    assert.deepEqual(JSON.parse(getWalkthroughSnapshot(identity)), { step: 2, dismissed: true });
    resetWalkthrough(identity);
    assert.deepEqual(JSON.parse(getWalkthroughSnapshot(identity)), { step: 0, dismissed: false });
  });

  it("honors the earlier dismissed marker for returning demo users", () => {
    values.set("servehub:walkthrough:v1:customer:user_customer_tour_test", "dismissed");
    assert.deepEqual(JSON.parse(getWalkthroughSnapshot(identity)), { step: 0, dismissed: true });
  });
});
