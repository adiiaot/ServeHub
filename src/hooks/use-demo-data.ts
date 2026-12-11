"use client";

import { useSyncExternalStore } from "react";
import {
  getDemoDatasetSnapshot,
  getServerDemoDatasetSnapshot,
  subscribeDemoDataset,
} from "@/modules/marketplace/repository";

/** Reads the browser demo repository with a stable server snapshot to avoid hydration mismatches. */
export function useDemoData() {
  return useSyncExternalStore(subscribeDemoDataset, getDemoDatasetSnapshot, getServerDemoDatasetSnapshot);
}
