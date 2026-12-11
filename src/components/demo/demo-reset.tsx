"use client";

import { useState } from "react";
import { RotateCcw } from "lucide-react";
import { demoRepository } from "@/modules/marketplace/repository";

/** Restores the browser-local sample records so a client can repeat the demo route. */
export function DemoResetButton() {
  const [message, setMessage] = useState("");

  function resetDemo() {
    try {
      demoRepository.reset();
      setMessage("Sample data restored. You can start the recommended route again.");
    } catch {
      setMessage("Demo data could not be reset because browser storage is unavailable in this browser.");
    }
  }

  return (
    <div className="demo-reset">
      <button type="button" className="quiet-action" onClick={resetDemo}><RotateCcw size={14} /> Reset demo data</button>
      {message && <p role="status">{message}</p>}
    </div>
  );
}
