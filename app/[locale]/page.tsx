import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";

// inspiration de l'IA pour le titre et les paragraphes
export default function Home() {
  const t = useTranslations();

  return (
    <main className="mx-auto w-full max-w-4xl px-6 py-12 md:py-20">
      <section className="text-center">
        <h1 className="text-4xl font-bold text-white md:text-5xl">CinéNotes</h1>
        <p className="mx-auto mt-4 max-w-xl text-lg text-zinc-400">{t("accueil.slogan")}</p>

        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/films"
            className="rounded-lg bg-blue-600 px-6 py-3 text-base font-medium text-white transition duration-300 hover:bg-blue-700 active:scale-95"
          >
            {t("accueil.voirFilms")}
          </Link>
          <Link
            href="/films/nouveau"
            className="rounded-lg border border-zinc-700 px-6 py-3 text-base font-medium text-white transition duration-300 hover:border-zinc-500 hover:bg-zinc-900"
          >
            {t("accueil.ajouterFilm")}
          </Link>
        </div>
      </section>

      <div className="mt-16 grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-5">
          <h2 className="text-lg font-semibold text-white">{t("accueil.filmsTitre")}</h2>
          <p className="mt-2 text-sm text-zinc-400">{t("accueil.filmsTexte")}</p>
        </div>
        <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-5">
          <h2 className="text-lg font-semibold text-white">{t("accueil.critiquesTitre")}</h2>
          <p className="mt-2 text-sm text-zinc-400">{t("accueil.critiquesTexte")}</p>
        </div>
        <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-5">
          <h2 className="text-lg font-semibold text-white">{t("accueil.moyenneTitre")}</h2>
          <p className="mt-2 text-sm text-zinc-400">{t("accueil.moyenneTexte")}</p>
        </div>
      </div>
    </main>
  );
}
