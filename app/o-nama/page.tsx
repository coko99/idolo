import { About } from "@/components/About";
import { JsonLd } from "@/components/JsonLd";
import { PageMain } from "@/components/PageMain";
import { WhyIdolo } from "@/components/WhyIdolo";
import { routes } from "@/lib/routes";
import { ABOUT_DESCRIPTION, ABOUT_TITLE, breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: ABOUT_TITLE,
  description: ABOUT_DESCRIPTION,
  path: routes.about,
});

export default function AboutPage() {
  return (
    <PageMain>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Početna", path: routes.home },
          { name: "O nama", path: routes.about },
        ])}
      />
      <About />
      <WhyIdolo />
    </PageMain>
  );
}
