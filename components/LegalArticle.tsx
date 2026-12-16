import type { ReactNode } from "react";
import { PageMain } from "@/components/PageMain";

export function LegalArticle({
  accent,
  title,
  children,
}: {
  accent: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <PageMain>
      <article className="section-dark px-5 py-24 md:px-8 md:py-32">
        <div className="mx-auto max-w-2xl">
          <p className="font-body text-[10px] uppercase tracking-[0.22em] text-gold/70">{accent}</p>
          <h1 className="font-heading mt-3 text-4xl uppercase tracking-[0.1em] text-soft-white md:text-5xl">{title}</h1>
          <div className="mt-8 space-y-6 font-body text-sm leading-relaxed text-cream/75 [&_h2]:font-heading [&_h2]:text-lg [&_h2]:uppercase [&_h2]:tracking-[0.12em] [&_h2]:text-soft-white [&_a]:text-grad-peach [&_a]:underline [&_a]:underline-offset-4">
            {children}
          </div>
        </div>
      </article>
    </PageMain>
  );
}
