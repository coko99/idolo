"use client";

import { useEffect, useState } from "react";
import { CONSENT_EVENT, readConsent, type ConsentChoice } from "@/lib/consent";

export function useConsent(): ConsentChoice | null | "unknown" {
  const [choice, setChoice] = useState<ConsentChoice | null | "unknown">("unknown");

  useEffect(() => {
    const sync = () => setChoice(readConsent());
    sync();
    window.addEventListener(CONSENT_EVENT, sync);
    return () => window.removeEventListener(CONSENT_EVENT, sync);
  }, []);

  return choice;
}
