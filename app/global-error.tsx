"use client";

import { useEffect } from "react";
import Image from "next/image";
import { Poppins } from "next/font/google";
import { usePathname } from "next/navigation";
import logo from "@/public/logo/logo-smp.png";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "600"],
});

const copy = {
  id: {
    title: "Terjadi kesalahan",
    desc: "Maaf, ada gangguan pada sistem kami. Silakan coba beberapa saat lagi.",
    home: "Kembali ke Beranda",
    retry: "Coba Lagi",
  },
  en: {
    title: "Something went wrong",
    desc: "Sorry, something went wrong on our side. Please try again shortly.",
    home: "Back to Home",
    retry: "Try Again",
  },
};

export default function GlobalError({
  error,
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  const locale = usePathname()?.split("/")[1] === "en" ? "en" : "id";
  const t = copy[locale];

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang={locale} className={`${poppins.variable} h-full antialiased`}>
      <body className="font-sans">
        <title>{t.title}</title>
        <main className="flex min-h-screen flex-col items-center justify-center bg-background px-4 text-center">
          <Image
            src={logo}
            alt="PT Sinergi Mandiri Perkasa"
            priority
            sizes="208px"
            className="mb-8 h-auto w-52"
          />
          <p className="text-7xl font-semibold text-smp-blue sm:text-8xl">500</p>
          <h1 className="mt-4 text-2xl font-semibold text-foreground sm:text-3xl">
            {t.title}
          </h1>
          <p className="mt-3 max-w-md text-smp-muted">{t.desc}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={retry}
              className="rounded-full border border-smp-blue px-7 py-3 font-semibold text-smp-blue transition-colors hover:bg-smp-blue hover:text-white"
            >
              {t.retry}
            </button>
            <a
              href={locale === "en" ? "/en" : "/"}
              className="rounded-full bg-smp-blue px-7 py-3 font-semibold text-white transition-colors hover:bg-foreground"
            >
              {t.home}
            </a>
          </div>
        </main>
      </body>
    </html>
  );
}
