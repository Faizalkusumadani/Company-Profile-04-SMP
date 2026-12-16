"use client";

import Image from "next/image";
import { useLocale } from "next-intl";
import { Link } from "@/i18n/navigation";
import logo from "@/public/logo/logo-smp.png";

const copy = {
  id: {
    404: {
      title: "Halaman tidak ditemukan",
      desc: "Halaman yang Anda cari tidak tersedia atau sudah dipindahkan.",
    },
    500: {
      title: "Terjadi kesalahan",
      desc: "Maaf, ada gangguan pada sistem kami. Silakan coba beberapa saat lagi.",
    },
    home: "Kembali ke Beranda",
    retry: "Coba Lagi",
  },
  en: {
    404: {
      title: "Page not found",
      desc: "The page you are looking for does not exist or has been moved.",
    },
    500: {
      title: "Something went wrong",
      desc: "Sorry, something went wrong on our side. Please try again shortly.",
    },
    home: "Back to Home",
    retry: "Try Again",
  },
};

export default function ErrorView({
  code,
  onRetry,
}: {
  code: 404 | 500;
  onRetry?: () => void;
}) {
  const t = copy[useLocale() === "en" ? "en" : "id"];

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background px-4 text-center">
      <Image
        src={logo}
        alt="PT Sinergi Mandiri Perkasa"
        priority
        sizes="208px"
        className="mb-8 h-auto w-52"
      />
      <p className="text-7xl font-semibold text-smp-blue sm:text-8xl">{code}</p>
      <h1 className="mt-4 text-2xl font-semibold text-foreground sm:text-3xl">
        {t[code].title}
      </h1>
      <p className="mt-3 max-w-md text-smp-muted">{t[code].desc}</p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        {onRetry && (
          <button
            type="button"
            onClick={onRetry}
            className="rounded-full border border-smp-blue px-7 py-3 font-semibold text-smp-blue transition-colors hover:bg-smp-blue hover:text-white"
          >
            {t.retry}
          </button>
        )}
        <Link
          href="/"
          className="rounded-full bg-smp-blue px-7 py-3 font-semibold text-white transition-colors hover:bg-foreground"
        >
          {t.home}
        </Link>
      </div>
    </main>
  );
}
