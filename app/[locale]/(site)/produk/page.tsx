import { getTranslations, getLocale } from "next-intl/server";
import PageBreadcrumb from "@/components/Breadcrumb";
import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";
import ProductCatalog from "@/components/Menutabs";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = await getTranslations({ locale, namespace: "metadata.products" });

  return buildPageMetadata({
    locale,
    path: "/produk",
    title: t("title"),
    description: t("description"),
  });
}

export default async function ProdukPage() {
  const t = await getTranslations();

  return (
    <div className="w-full min-h-screen bg-slate-50/50">
      {/* Header Banner */}
      <header className="relative h-64 md:h-115 flex items-center justify-center">
        <PageBreadcrumb
          title={t("nav.product")}
          items={[
            { label: t("nav.home"), href: "/" },
            { label: t("nav.about") },
            { label: t("nav.product") },
          ]}
        />
      </header>
      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-15 md:py-24">
        <section id="produk-perusahaan" className="scroll-mt-28">
          <ProductCatalog />
        </section>
      </main>
    </div>
  );
}
