import type { Metadata, Viewport } from "next";
import { Poppins } from "next/font/google";
import { routing, type Locale } from "@/i18n/routing";
import { NextIntlClientProvider } from "next-intl";
import { getLocale, getMessages } from "next-intl/server";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Pageloader from "@/components/Pageloader";
import CookieConsent from "@/components/Cookie";
import { SITE_URL } from "@/lib/seo";
import "../globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700", "800"],
});

// ─── Site Config ──────────────────────────────────────────────────────────────
const siteConfig = {
  url: SITE_URL,
  name: "Sinergi Mandiri Perkasa",
  shortName: "Sinergi Mandiri Perkasa",
  description:
    "Sinergi Mandiri Perkasa hadir sebagai distributor bahan bangunan terpercaya yang berfokus pada penyediaan produk-produk berkualitas tinggi untuk kebutuhan proyek di wilayah Jabodetabek",
  ogImage: "/logo/og-image.png",
  themeColor: "#ffffff",
} as const;

// ─── Static Params (tetap wajib untuk static generation per locale) ──────────
export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

// ─── Viewport (dipisah dari metadata sejak Next.js 14) ───────────────────────
export function generateViewport(): Viewport {
  return {
    width: "device-width",
    initialScale: 1,
    themeColor: siteConfig.themeColor,
  };
}

// ─── Metadata ─────────────────────────────────────────────────────────────────
export async function generateMetadata(): Promise<Metadata> {
  const locale = (await getLocale()) as Locale;

  return {
    metadataBase: new URL(siteConfig.url),

    title: {
      default: `${siteConfig.name} | Distributor Bahan Bangunan untuk kebutuhan proyek di wilayah Jabodetabek`,
      template: `${siteConfig.name} | %s`,
    },

    description: siteConfig.description,

    keywords: [
      "Sinergi Mandiri Perkasa",
      "Distributor bahan bangunan",
      "Distributor bahan bangunan Proyek",
      "Distributor 2 divisi",
      "Trading & Distribution",
      "Distributor Semen",
    ],

    authors: [{ name: siteConfig.name, url: siteConfig.url }],
    creator: siteConfig.name,
    publisher: siteConfig.name,

    // Hindari nomor telepon otomatis jadi link di mobile browser
    formatDetection: {
      telephone: false,
      email: false,
      address: false,
    },

    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },

    // Kode verifikasi Google Search Console (opsional, dari env)
    ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION && {
      verification: {
        google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
      },
    }),

    openGraph: {
      type: "website",
      locale: locale === "id" ? "id_ID" : "en_US",
      alternateLocale: locale === "id" ? ["en_US"] : ["id_ID"],
      url: `${siteConfig.url}/${locale}`,
      siteName: siteConfig.name,
      title: `${siteConfig.name} | Distributor Bahan Bangunan untuk kebutuhan proyek di wilayah Jabodetabek`,
      description: siteConfig.description,
      images: [
        {
          url: siteConfig.ogImage,
          width: 1200,
          height: 630,
          alt: `Banner ${siteConfig.name}`,
          type: "image/png",
        },
      ],
    },

    twitter: {
      card: "summary_large_image",
      title: `${siteConfig.name} | Distributor Bahan Bangunan untuk kebutuhan proyek di wilayah Jabodetabek`,
      description: siteConfig.description,
      images: [siteConfig.ogImage],
    },

    alternates: {
      canonical: `${siteConfig.url}/${locale}`,
      languages: {
        "id-ID": `${siteConfig.url}/id`,
        "en-US": `${siteConfig.url}/en`,
        // fallback untuk locale yang tidak match id/en
        "x-default": `${siteConfig.url}/id`,
      },
    },

    manifest: "/manifest.webmanifest",
    icons: {
      icon: [
        { url: "/logo/favicon.ico", sizes: "any" },
        { url: "/logo/icon.png", type: "image/png" },
      ],
      apple: [{ url: "/logo/apple-touch-icon.png" }],
    },

    appleWebApp: {
      capable: true,
      statusBarStyle: "default",
      title: siteConfig.name,
    },
  };
}

// ─── Layout ───────────────────────────────────────────────────────────────────
export default async function LocaleLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Validasi locale (404 untuk /fr/... dsb.) sudah ditangani di i18n/request.ts
  const locale = (await getLocale()) as Locale;

  // Dynamic Schema JSON-LD per Locale
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    "@id": `${siteConfig.url}/#organization`,
    description: siteConfig.description,
    name: siteConfig.name,
    alternateName: siteConfig.shortName,
    url: siteConfig.url,
    logo: `${siteConfig.url}/logo/logo-smp.png`,
    image: `${siteConfig.url}${siteConfig.ogImage}`,
    telephone: "+62-21-550-3019",
    email: "sales@smp-merahputih.com",
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Rukan CBD Blok M No.51 Green Lake City Tangerang",
      addressLocality: "Tangerang Kota",
      addressRegion: "Banten",
      postalCode: "15147",
      addressCountry: "ID",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: -6.183925463337667,
      longitude: 106.69935959559166,
    },
    // Sesuai cakupan bisnis (Jabodetabek), bukan cuma Banten
    areaServed: [
      { "@type": "AdministrativeArea", name: "DKI Jakarta" },
      { "@type": "AdministrativeArea", name: "Banten" },
      { "@type": "AdministrativeArea", name: "Jawa Barat" },
    ],
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "08:00",
      closes: "16:30",
    },
    sameAs: [
      "https://www.instagram.com/sinergi.mp?utm_source=qr&igsh=MTljOTdwc2p0NjdzYw==",
    ],
  };

  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteConfig.url}/#website`,
    url: siteConfig.url,
    name: siteConfig.name,
    inLanguage: locale === "id" ? "id-ID" : "en-US",
    publisher: { "@id": `${siteConfig.url}/#organization` },
  };

  const messages = await getMessages();

  return (
    <html lang={locale} className={`${poppins.variable} h-full antialiased`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
      </head>
      <body>
        <NextIntlClientProvider locale={locale} messages={messages}>
          <Pageloader />
          <Navbar locale={locale} />
          <main className="bg-background scroll-smooth">{children}</main>
          <Footer />
          <CookieConsent gaId={process.env.NEXT_PUBLIC_GA_ID} />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
