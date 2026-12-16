"use client";

import Link from "next/link";
import { writeConsent } from "@/lib/consent";
import { routes } from "@/lib/routes";
import { useConsent } from "@/components/useConsent";

export function CookieNotice() {
  const choice = useConsent();
  if (choice !== null) return null;

  return (
    <div
      role="region"
      aria-label="Kolačići"
      className="fixed bottom-[calc(5.75rem+env(safe-area-inset-bottom,0px))] left-3 right-[6.5rem] z-[35] rounded-2xl border border-gold/20 bg-espresso/95 p-4 shadow-[0_16px_50px_rgba(0,0,0,0.45)] backdrop-blur-xl md:bottom-6 md:left-6 md:right-auto md:max-w-md"
    >
      <p className="font-body text-sm leading-relaxed text-cream/80">
        Sajt pamti da li prihvatate kolačiće. Google mapa se učitava tek posle prihvatanja. Analitiku ne
        koristimo.
      </p>
      <p className="font-body mt-2 text-xs leading-relaxed text-cream/55">
        <Link href={routes.cookies} className="underline decoration-gold/40 underline-offset-4 hover:text-gold">
          Politika kolačića
        </Link>
        {" · "}
        <Link href={routes.privacy} className="underline decoration-gold/40 underline-offset-4 hover:text-gold">
          Politika privatnosti
        </Link>
      </p>
      <div className="mt-4 flex flex-col gap-2 sm:flex-row">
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
          className="inline-flex min-h-11 items-center justify-center rounded-full border border-cream/25 px-5 font-body text-[11px] font-semibold uppercase tracking-[0.16em] text-cream hover:border-grad-peach hover:text-grad-peach"
        >
          Samo neophodni
        </button>
      </div>
    </div>
  );
}
