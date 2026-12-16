"use client";

import { clearConsent, writeConsent } from "@/lib/consent";
import { useConsent } from "@/components/useConsent";

const labels = {
  prihvaceno: "Prihvaćeno. Mapa može da se učita.",
  neophodno: "Samo neophodni kolačići. Mapa ostaje isključena.",
} as const;

export function ConsentChoice() {
  const choice = useConsent();
  const status = choice === "unknown" || choice === null ? "Izbor još nije sačuvan u ovom pregledaču." : labels[choice];

  return (
    <div className="rounded-2xl border border-gold/20 bg-black/30 p-5">
      <p className="font-body text-sm text-cream/80">{status}</p>
      <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
        <button
          type="button"
          onClick={() => writeConsent("prihvaceno")}
          className="btn-gradient inline-flex min-h-11 items-center justify-center rounded-full px-5 font-body text-[11px] font-semibold uppercase tracking-[0.16em]"
        >
          Prihvatam
        </button>
        <button
          type="button"
          onClick={() => writeConsent("neophodno")}
          className="inline-flex min-h-11 items-center justify-center rounded-full border border-cream/25 px-5 font-body text-[11px] font-semibold uppercase tracking-[0.16em] text-cream"
        >
          Samo neophodni
        </button>
        <button
          type="button"
          onClick={() => clearConsent()}
          className="inline-flex min-h-11 items-center justify-center rounded-full px-5 font-body text-[11px] font-semibold uppercase tracking-[0.16em] text-cream/70 underline-offset-4 hover:text-gold hover:underline"
        >
          Povuci izbor
        </button>
      </div>
    </div>
  );
}
