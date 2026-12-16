import { getLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Pageloader from "@/components/Pageloader";
import CookieConsent from "@/components/Cookie";

export default async function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const locale = (await getLocale()) as Locale;

  return (
    <>
      <Pageloader />
      <Navbar locale={locale} />
      <main className="bg-background scroll-smooth">{children}</main>
      <Footer />
      <CookieConsent gaId={process.env.NEXT_PUBLIC_GA_ID} />
    </>
  );
}
