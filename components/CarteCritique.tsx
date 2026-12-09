import { supprimerCritique } from "@/app/actions/film.actions";
import { useFormatter, useTranslations } from "next-intl";

interface Critique {
  id: number;
  auteur: string;
  note: number;
  commentaire: string | null;
  dateVisionnement: Date;
}

export default function CarteCritique({ critique }: { critique: Critique }) {
  const t = useTranslations();
  const format = useFormatter();
  const supprimerAvecId = supprimerCritique.bind(null, critique.id);

  return (
    <div className="rounded-lg border border-zinc-800 bg-zinc-900 p-4">
      <div className="flex items-center justify-between gap-3">
        <p className="font-semibold text-white">{critique.auteur}</p>
        <span className="shrink-0 rounded-full bg-zinc-800 px-2 py-0.5 text-xs text-zinc-200">
          {critique.note} / 10
        </span>
      </div>

      {critique.commentaire && <p className="mt-2 text-sm text-zinc-300">{critique.commentaire}</p>}
      <div className="mt-3 flex items-center justify-between">
        <p className="text-xs text-zinc-500">
          {t("carteCritique.vuLe", {
            date: format.dateTime(critique.dateVisionnement, {
              year: "numeric",
              month: "long",
              day: "numeric",
              timeZone: "UTC",
            }),
          })}
        </p>
        <form action={supprimerAvecId}>
          <button type="submit" className="text-xs text-red-400 hover:underline">
            {t("carteCritique.supprimer")}
          </button>
        </form>
      </div>
    </div>
  );
}
