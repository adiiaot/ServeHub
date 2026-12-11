"use client";

import { useSyncExternalStore } from "react";
import {
  getDemoSessionSnapshot,
  getServerDemoSessionSnapshot,
  subscribeDemoSession,
} from "@/modules/authentication/demo-auth";

/** Observes only the current synthetic browser-session identity; not production authentication. */
export function useDemoSession() {
  return useSyncExternalStore(subscribeDemoSession, getDemoSessionSnapshot, getServerDemoSessionSnapshot);
}
