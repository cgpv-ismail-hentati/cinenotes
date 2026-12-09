import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import { Suspense } from "react";
import SelecteurLangue from "./SelecteurLangue";

export default function Menu() {
  const t = useTranslations();

  return (
    <header className="flex flex-col items-center justify-between gap-3 border-b border-zinc-800 px-6 py-4 sm:flex-row">
      <Link href="/" className="text-2xl font-bold text-white md:text-3xl">
        CINÉNOTES
      </Link>
      <nav className="flex flex-wrap items-center justify-center gap-4 text-sm md:gap-6">
        <Link href="/films" className="text-zinc-400 transition-colors hover:text-white">
          {t("menu.films")}
        </Link>
        <Link href="/films/nouveau" className="text-zinc-400 transition-colors hover:text-white">
          {t("menu.ajouter")}
        </Link>
        <Suspense fallback={<span className="text-sm text-zinc-500">FR</span>}>
          <SelecteurLangue />
        </Suspense>
      </nav>
    </header>
  );
}
