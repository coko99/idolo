import type { Metadata } from "next";
import { SITE } from "@/lib/constants";
import { menuCategories, type MenuItem } from "@/lib/menu-data";

export const HOME_TITLE = "IDOLO Caffe Bistro | Restoran u Kruševcu";
export const HOME_DESCRIPTION =
  "IDOLO Caffe Bistro u Kruševcu: doručak, burgeri i hrana na Kajmakčalanskoj 2. Jelovnik, radno vreme i telefon 069/173-88-00.";

export const MENU_TITLE = "Jelovnik | IDOLO Caffe Bistro Kruševac";
export const MENU_DESCRIPTION =
  "Jelovnik IDOLO Caffe Bistro u Kruševcu: doručak, predjela, pice, paste, tortilje, burgeri, meso, salate, dezerti, kafe i kokteli, sa nazivima i cenama.";

export const CONTACT_TITLE = "Kontakt | IDOLO Caffe Bistro Kruševac";
export const CONTACT_DESCRIPTION =
  "IDOLO Caffe Bistro, Kajmakčalanska 2, Kruševac. Telefon 069/173-88-00, radno vreme i mapa do restorana.";

export const ABOUT_TITLE = "O nama | IDOLO Caffe Bistro Kruševac";
export const ABOUT_DESCRIPTION =
  "IDOLO Caffe Bistro u centru Kruševca spaja doručak, hranu i koktele u bistro ambijentu na Kajmakčalanskoj 2.";

export const GALLERY_TITLE = "Galerija | IDOLO Caffe Bistro Kruševac";
export const GALLERY_DESCRIPTION =
  "Fotografije hrane, doručka, koktela i enterijera IDOLO Caffe Bistro u Kruševcu.";

export const PRIVACY_TITLE = "Politika privatnosti | IDOLO Caffe Bistro Kruševac";
export const PRIVACY_DESCRIPTION =
  "Ko obrađuje podatke na sajtu IDOLO Caffe Bistro, koje kolačiće sajt koristi i kome se možete obratiti.";

export const COOKIES_TITLE = "Politika kolačića | IDOLO Caffe Bistro Kruševac";
export const COOKIES_DESCRIPTION =
  "Neophodni i opcioni kolačići sajta IDOLO Caffe Bistro i način da prihvatite ili povučete saglasnost.";

const shareImage = {
  url: "/images/dishes/lava-piletina.jpg",
  width: 960,
  height: 720,
  alt: "Lava piletina u IDOLO Caffe Bistro, Kruševac",
};

export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      locale: "sr_RS",
      type: "website",
      siteName: SITE.name,
      images: [shareImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [shareImage.url],
    },
  };
}

export function restaurantJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": ["Restaurant", "LocalBusiness"],
    "@id": `${SITE.url}/#restaurant`,
    name: SITE.name,
    url: SITE.url,
    image: [
      `${SITE.url}/images/dishes/lava-piletina.jpg`,
      `${SITE.url}/images/gallery-interior.png`,
      `${SITE.url}/images/menu-breakfast.png`,
    ],
    telephone: "+381691738800",
    hasMenu: `${SITE.url}/meni`,
    servesCuisine: [
      "Doručak",
      "Pice",
      "Paste",
      "Tortilje",
      "Burgeri",
      "Jela od mesa",
      "Salate",
      "Dezerti",
      "Kafe",
      "Kokteli",
    ],
    address: {
      "@type": "PostalAddress",
      streetAddress: "Kajmakčalanska 2",
      addressLocality: "Kruševac",
      addressCountry: "RS",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: SITE.mapCoords.lat,
      longitude: SITE.mapCoords.lng,
    },
    hasMap: SITE.mapLink,
    sameAs: [SITE.instagram],
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"],
        opens: "08:00",
        closes: "00:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Friday", "Saturday"],
        opens: "08:00",
        closes: "01:00",
      },
    ],
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE.url}/#website`,
    url: SITE.url,
    name: SITE.name,
    inLanguage: "sr-Latn",
    publisher: { "@id": `${SITE.url}/#restaurant` },
  };
}

export function breadcrumbJsonLd(crumbs: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: crumb.path === "/" ? SITE.url : new URL(crumb.path, SITE.url).toString(),
    })),
  };
}

function menuItemJsonLd(item: MenuItem) {
  const node: Record<string, unknown> = {
    "@type": "MenuItem",
    name: item.name,
  };
  const description = [item.description, item.priceLabel].filter(Boolean).join(" ");
  if (description) node.description = description;
  if (typeof item.price === "number") {
    node.offers = {
      "@type": "Offer",
      price: item.price,
      priceCurrency: "RSD",
    };
  }
  return node;
}

export function menuJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Menu",
    "@id": `${SITE.url}/meni#menu`,
    name: "Jelovnik IDOLO Caffe Bistro",
    url: `${SITE.url}/meni`,
    inLanguage: "sr-Latn",
    hasMenuSection: menuCategories.map((category) => ({
      "@type": "MenuSection",
      name: category.label,
      hasMenuItem: category.items.map(menuItemJsonLd),
    })),
  };
}
