import { Contact } from "@/components/Contact";
import { JsonLd } from "@/components/JsonLd";
import { PageMain } from "@/components/PageMain";
import { routes } from "@/lib/routes";
import { CONTACT_DESCRIPTION, CONTACT_TITLE, breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: CONTACT_TITLE,
  description: CONTACT_DESCRIPTION,
  path: routes.contact,
});

export default function ContactPage() {
  return (
    <PageMain>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Početna", path: routes.home },
          { name: "Kontakt", path: routes.contact },
        ])}
      />
      <Contact />
    </PageMain>
  );
}
