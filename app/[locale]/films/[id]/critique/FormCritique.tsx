"use client";

import { useTranslations } from "next-intl";
import { creerCritique } from "@/app/actions/film.actions";
import { useActionState } from "react";

export default function FormulaireCritique({ filmId }: { filmId: number }) {
  const creerAvecFilm = creerCritique.bind(null, filmId);
  const [etat, formAction, enAttente] = useActionState(creerAvecFilm, {});
  const t = useTranslations();

  const aujourdhui = new Date().toLocaleDateString("fr-CA");
  return (
    <form
      action={formAction}
      className="flex flex-col gap-5 rounded-xl border border-zinc-800 bg-zinc-900 p-6"
    >
      <div>
        <label htmlFor="auteur" className="mb-2 block text-sm text-zinc-300">
          {t("formcritique.nom")}
        </label>
        <input
          type="text"
          name="auteur"
          id="auteur"
          required
          minLength={2}
          maxLength={100}
          className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm text-white transition-colors focus:border-zinc-500 focus:outline-none"
        />
      </div>

      <div>
        <label htmlFor="note" className="mb-2 block text-sm text-zinc-300">
          {t("formcritique.note")}
        </label>
        <input
          type="number"
          name="note"
          id="note"
          required
          min={1}
          max={10}
          className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm text-white transition-colors focus:border-zinc-500 focus:outline-none"
        />
      </div>

      <div>
        <label htmlFor="commentaire" className="mb-2 block text-sm text-zinc-300">
          {t("formcritique.commentaire")}
        </label>
        <textarea
          name="commentaire"
          id="commentaire"
          maxLength={500}
          rows={4}
          className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm text-white transition-colors focus:border-zinc-500 focus:outline-none"
        />
      </div>

      <div>
        <label htmlFor="dateVisionnement" className="mb-2 block text-sm text-zinc-300">
          {t("formcritique.date")}
        </label>
        <input
          type="date"
          name="dateVisionnement"
          id="dateVisionnement"
          required
          max={aujourdhui}
          className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm text-white transition-colors focus:border-zinc-500 focus:outline-none"
        />
      </div>
      {etat.erreur && (
        <p aria-live="polite" className="rounded-lg bg-red-950/40 px-3 py-2 text-sm text-red-400">
          {t(etat.erreur)}
        </p>
      )}

      <button
        type="submit"
        disabled={enAttente}
        className="w-full rounded-lg bg-white px-4 py-2 text-sm font-medium text-black transition hover:bg-zinc-200 active:scale-95 disabled:opacity-50"
      >
        {enAttente ? t("formcritique.ajoutEnCours") : t("formcritique.ajouter")}
      </button>
    </form>
  );
}
