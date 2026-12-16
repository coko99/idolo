import type { Metadata } from "next";
import { PageMain } from "@/components/PageMain";
import { routes } from "@/lib/routes";

export const metadata: Metadata = {
  title: { absolute: "Stranica nije pronađena | IDOLO Caffe Bistro" },
  robots: { index: false, follow: false },
};

const links = [
  { href: routes.home, label: "Početna" },
  { href: routes.menu, label: "Jelovnik" },
  { href: routes.contact, label: "Kontakt" },
];

export default function NotFound() {
  return (
    <PageMain>
      <section className="section-dark px-5 py-28 md:py-36">
        <div className="mx-auto max-w-xl text-center">
          <p className="font-heading text-6xl tracking-[0.14em] text-grad-peach md:text-8xl">404</p>
          <h1 className="font-heading mt-6 text-3xl uppercase tracking-[0.12em] text-soft-white md:text-4xl">
            Stranica nije pronađena
          </h1>
          <p className="font-body mt-5 text-cream/70">
            Ovaj link ne vodi na stranicu IDOLO Caffe Bistro u Kruševcu. Jelovnik, telefon i adresa su i
            dalje na sajtu.
          </p>
          <div className="gold-line mx-auto my-8 w-24" />
          <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="inline-flex min-h-11 min-w-36 items-center justify-center rounded-full border border-cream/25 px-6 font-body text-[11px] font-semibold uppercase tracking-[0.16em] text-cream transition-colors hover:border-grad-peach hover:text-grad-peach"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </section>
    </PageMain>
  );
}
