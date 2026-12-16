import { Gallery } from "@/components/Gallery";
import { JsonLd } from "@/components/JsonLd";
import { PageMain } from "@/components/PageMain";
import { routes } from "@/lib/routes";
import { GALLERY_DESCRIPTION, GALLERY_TITLE, breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: GALLERY_TITLE,
  description: GALLERY_DESCRIPTION,
  path: routes.gallery,
});

export default function GalleryPage() {
  return (
    <PageMain>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Početna", path: routes.home },
          { name: "Galerija", path: routes.gallery },
        ])}
      />
      <Gallery />
    </PageMain>
  );
}
