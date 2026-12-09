"use client";

import { creerFilm } from "@/app/actions/film.actions";
import BoutonRetour from "@/components/BoutonRetour";
import { useRouter } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import { useActionState, useEffect } from "react";

export default function FormulaireFilmAjout() {
  const t = useTranslations();
  const [etat, formAction, enAttente] = useActionState(creerFilm, {});
  const router = useRouter();

  useEffect(() => {
    if (etat.succes) {
      const miniteur = setTimeout(() => {
        router.push("/films");
      }, 1000);
      return () => clearTimeout(miniteur);
    }
  }, [etat.succes, router]);

  return (
    <main className="mx-auto w-full max-w-xl p-8">
      <BoutonRetour href="/films" texte={t("formFilm.retour")} />
      <h1 className="mt-2 mb-6 text-3xl text-white">{t("formFilm.titreAjout")}</h1>
      <form
        action={formAction}
        className="flex flex-col gap-5 rounded-xl border border-zinc-800 bg-zinc-900 p-6"
      >
        <div>
          <label htmlFor="titre" className="mb-2 block text-sm text-zinc-300 ">
            {t("formFilm.titre")}
          </label>
          <input
            type="text"
            name="titre"
            id="titre"
            required
            minLength={2}
            maxLength={200}
            className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm text-white transition-colors focus:border-zinc-500 focus:outline-none "
          />
        </div>
        <div>
          <label htmlFor="realisateur" className="mb-2 block text-sm text-zinc-300">
            {t("formFilm.realisateur")}
          </label>
          <input
            type="text"
            name="realisateur"
            id="realisateur"
            required
            minLength={2}
            maxLength={100}
            className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm text-white transition-colors focus:border-zinc-500 focus:outline-none "
          />
        </div>
        <div>
          <label htmlFor="genre" className="mb-2 block text-sm text-zinc-300">
            {t("formFilm.genre")}
          </label>
          <select
            name="genre"
            id="genre"
            required
            defaultValue={""}
            className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-4 py-2 text-sm"
          >
            <option value="" disabled>
              {t("formFilm.choisirGenre")}
            </option>
            <option value="Action">{t("genres.Action")}</option>
            <option value="Animation">{t("genres.Animation")}</option>
            <option value="Comédie">{t("genres.Comédie")}</option>
            <option value="Drame">{t("genres.Drame")}</option>
            <option value="Horreur">{t("genres.Horreur")}</option>
            <option value="Science-fiction">{t("genres.Science-fiction")}</option>
          </select>
        </div>
        <div>
          <label htmlFor="annee" className="mb-2 block text-sm text-zinc-300">
            {t("formFilm.annee")}
          </label>
          <input
            type="number"
            name="annee"
            id="annee"
            required
            min={1888}
            max={2026}
            className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm text-white transition-colors focus:border-zinc-500 focus:outline-none "
          />
        </div>
        <div>
          <label htmlFor="duree" className="mb-2 block text-sm text-zinc-300">
            {t("formFilm.duree")}
          </label>
          <input
            type="number"
            name="duree"
            id="duree"
            required
            min={1}
            max={200}
            className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm text-white transition-colors focus:border-zinc-500 focus:outline-none "
          />
        </div>
        <div>
          <label htmlFor="dateSortie" className="mb-2 block text-sm text-zinc-300">
            {t("formFilm.dateSortie")}
          </label>
          <input
            type="date"
            name="dateSortie"
            id="dateSortie"
            className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm text-white transition-colors focus:border-zinc-500 focus:outline-none "
          />
        </div>

        {etat?.erreur && (
          <p aria-live="polite" className="rounded-lg bg-red-950/40 px-3 py-2 text-sm text-red-400">
            {t(etat.erreur)}
          </p>
        )}

        {etat?.succes && (
          <p
            aria-live="polite"
            className="rounded-lg bg-green-950/40 px-3 py-2 text-sm text-green-400"
          >
            {t("formFilm.ajoute")}
          </p>
        )}

        <button
          type="submit"
          disabled={enAttente}
          className="w-full rounded-lg bg-white px-4 py-2 text-sm font-medium text-black transition hover:bg-zinc-200 active:scale-95 disabled:opacity-50"
        >
          {enAttente ? t("formFilm.ajoutEnCours") : t("formFilm.ajouter")}
        </button>
      </form>
    </main>
  );
}
