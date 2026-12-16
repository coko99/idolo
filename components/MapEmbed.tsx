"use client";

import { SITE } from "@/lib/constants";
import { writeConsent } from "@/lib/consent";
import { useConsent } from "@/components/useConsent";

export function MapEmbed() {
  const choice = useConsent();
  const showMap = choice === "prihvaceno";

  return (
    <div className="overflow-hidden rounded-2xl border border-grad-peach/15 shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
      {showMap ? (
        <iframe
          title="Mapa — IDOLO Caffe Bistro, Kruševac"
          src={SITE.mapEmbed}
          width="100%"
          height="100%"
          className="min-h-[300px] w-full opacity-90 contrast-[1.05] saturate-[0.85] md:min-h-[420px]"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      ) : (
        <div className="flex min-h-[300px] flex-col items-center justify-center gap-4 bg-black/55 px-6 py-10 text-center md:min-h-[420px]">
          <p className="max-w-xs font-body text-sm leading-relaxed text-cream/75">
            Mapa se učitava sa Google-a tek kada prihvatite kolačiće.
          </p>
          <button
            type="button"
            onClick={() => writeConsent("prihvaceno")}
            className="btn-gradient inline-flex min-h-11 items-center justify-center rounded-full px-5 font-body text-[11px] font-semibold uppercase tracking-[0.16em]"
          >
            Prihvati i prikaži mapu
          </button>
        </div>
      )}
      <a
        href={SITE.mapLink}
        target="_blank"
        rel="noopener noreferrer"
        className="flex min-h-[44px] items-center justify-center border-t border-grad-peach/15 bg-black/40 px-4 py-3 font-body text-[10px] font-semibold uppercase tracking-[0.18em] text-grad-peach transition-colors hover:bg-black/55"
      >
        Otvori u Google Maps
      </a>
    </div>
  );
}
