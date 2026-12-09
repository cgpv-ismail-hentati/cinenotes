"use client";

import { modifierFilm } from "@/app/actions/film.actions";
import { useTranslations } from "next-intl";
import { useActionState } from "react";

interface Film {
  id: number;
  titre: string;
  realisateur: string;
  genre: string;
  annee: number;
  duree: number;
  dateSortie: Date | null;
}

function DateForm(date: Date | null) {
  if (date === null) {
    return "";
  } else {
    return date.toLocaleDateString("fr-CA", { timeZone: "UTC" });
  }
}

export default function FormulaireModifier({ film }: { film: Film }) {
  const t = useTranslations();
  const modiferAvecId = modifierFilm.bind(null, film.id);
  const [etat, formAction, enAttente] = useActionState(modiferAvecId, {});

  return (
    <form
      action={formAction}
      className="flex flex-col gap-5 rounded-xl border border-zinc-800 bg-zinc-900 p-6"
    >
      <div>
        <label htmlFor="titre" className="mb-2 block text-sm text-zinc-300 ">
          {t("formmodifier.titre")}
        </label>
        <input
          type="text"
          name="titre"
          id="titre"
          required
          defaultValue={film.titre}
          minLength={2}
          maxLength={200}
          className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm text-white transition-colors focus:border-zinc-500 focus:outline-none "
        />
      </div>
      <div>
        <label htmlFor="realisateur" className="mb-2 block text-sm text-zinc-300">
          {t("formmodifier.realisateur")}
        </label>
        <input
          type="text"
          name="realisateur"
          id="realisateur"
          required
          defaultValue={film.realisateur}
          minLength={2}
          maxLength={100}
          className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm text-white transition-colors focus:border-zinc-500 focus:outline-none "
        />
      </div>
      <div>
        <label htmlFor="genre" className="mb-2 block text-sm text-zinc-300">
          {t("formmodifier.genre")}
        </label>
        <select
          name="genre"
          id="genre"
          required
          defaultValue={film.genre}
          className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-4 py-2 text-sm"
        >
          <option value="" disabled>
            {t("formmodifier.optionoption")}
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
          {t("formmodifier.annee")}
        </label>
        <input
          type="number"
          name="annee"
          id="annee"
          required
          defaultValue={film.annee}
          min={1888}
          max={2026}
          className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm text-white transition-colors focus:border-zinc-500 focus:outline-none "
        />
      </div>
      <div>
        <label htmlFor="duree" className="mb-2 block text-sm text-zinc-300">
          {t("formmodifier.duree")}
        </label>
        <input
          type="number"
          name="duree"
          id="duree"
          required
          defaultValue={film.duree}
          min={1}
          max={200}
          className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm text-white transition-colors focus:border-zinc-500 focus:outline-none "
        />
      </div>
      <div>
        <label htmlFor="dateSortie" className="mb-2 block text-sm text-zinc-300">
          {t("formmodifier.datesortie")}
        </label>
        <input
          type="date"
          name="dateSortie"
          id="dateSortie"
          defaultValue={DateForm(film.dateSortie)}
          className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm text-white transition-colors focus:border-zinc-500 focus:outline-none "
        />
      </div>

      {etat?.erreur && (
        <p aria-live="polite" className="rounded-lg bg-red-950/40 px-3 py-2 text-sm text-red-400">
          {t(etat.erreur)}
        </p>
      )}

      <button
        type="submit"
        disabled={enAttente}
        className="w-full rounded-lg bg-white px-4 py-2 text-sm font-medium text-black transition hover:bg-zinc-200 active:scale-95 disabled:opacity-50"
      >
        {enAttente ? t("formmodifier.modificationencours") : t("formmodifier.modifierbtn")}
      </button>
    </form>
  );
}
