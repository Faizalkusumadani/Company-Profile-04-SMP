import type { Metadata } from "next";
import { routing } from "@/i18n/routing";

export const SITE_URL = "https://sinergimandiriperkasa.co.id";
export const SITE_NAME = "Sinergi Mandiri Perkasa";
export const DEFAULT_OG_IMAGE = "/logo/og-image.png";

const HREFLANG: Record<string, string> = {
  id: "id-ID",
  en: "en-US",
};

const OG_LOCALE: Record<string, string> = {
  id: "id_ID",
  en: "en_US",
};

/** URL absolut dari path (spasi dan karakter khusus di-encode). */
export function absoluteUrl(path = ""): string {
  return `${SITE_URL}${encodeURI(path)}`;
}

/** Path publik per locale: bahasa default tanpa prefix (localePrefix "as-needed"). */
export function localePath(locale: string, path = ""): string {
  return locale === routing.defaultLocale ? path : `/${locale}${path}`;
}

type PageMetadataInput = {
  locale: string;
  /** Path tanpa locale, contoh: "" (beranda) atau "/tentang-kami/visi-misi" */
  path: string;
  title: string;
  description: string;
  /** Path gambar OG (relatif ke domain). Default: og-image global. */
  image?: string;
  type?: "website" | "article";
  noIndex?: boolean;
};

export function buildPageMetadata({
  locale,
  path,
  title,
  description,
  image = DEFAULT_OG_IMAGE,
  type = "website",
  noIndex = false,
}: PageMetadataInput): Metadata {
  const url = absoluteUrl(localePath(locale, path));
  const ogImage = absoluteUrl(image);
  const socialTitle = `${SITE_NAME} | ${title}`;

  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: {
        ...Object.fromEntries(
          routing.locales.map((l) => [
            HREFLANG[l] ?? l,
            absoluteUrl(localePath(l, path)),
          ]),
        ),
        "x-default": absoluteUrl(localePath(routing.defaultLocale, path)),
      },
    },
    openGraph: {
      title: socialTitle,
      description,
      url,
      siteName: SITE_NAME,
      type,
      locale: OG_LOCALE[locale] ?? "id_ID",
      images: [{ url: ogImage, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [ogImage],
    },
    ...(noIndex && { robots: { index: false, follow: false } }),
  };
}
