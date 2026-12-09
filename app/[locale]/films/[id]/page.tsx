import { Suspense } from "react";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { Link } from "@/i18n/navigation";
import { supprimerFilm } from "@/app/actions/film.actions";
import CarteCritique from "@/components/CarteCritique";
import { Critique, Film } from "@/generated/prisma/client";
import BoutonRetour from "@/components/BoutonRetour";
import { useFormatter, useTranslations } from "next-intl";
interface DetailsProps {
  params: Promise<{ id: string }>;
}

function calculerMoyenne(critiques: Critique[]) {
  if (critiques.length === 0) {
    return 0;
  }

  let total = 0;
  for (let i = 0; i < critiques.length; i++) {
    total = total + critiques[i].note;
  }

  return total / critiques.length;
}

async function DetailsFilm({ params }: DetailsProps) {
  "use cache";
  const { id } = await params;

  const film = await prisma.film.findUnique({
    where: { id: Number(id) },
    include: {
      critiques: {
        orderBy: { dateVisionnement: "desc" },
      },
    },
  });

  if (!film) {
    notFound();
  }
  return <AffichageFilm film={film} />;
}

function AffichageFilm({ film }: { film: Film & { critiques: Critique[] } }) {
  const t = useTranslations();
  const format = useFormatter();
  const supprimerAvecId = supprimerFilm.bind(null, film.id);

  let texteMoyenne = t("detail.aucuneNote");
  if (film.critiques.length > 0) {
    texteMoyenne = t("detail.moyenne", { moyenne: calculerMoyenne(film.critiques).toFixed(1) });
  }
  return (
    <div>
      <div className="mt-6 rounded-xl border border-zinc-800 bg-zinc-900 p-6">
        <div className="flex items-start justify-between gap-3">
          <h1 className="text-2xl font-bold text-white md:text-3xl">{film.titre}</h1>
          <span className="shrink-0 rounded-full bg-zinc-800 px-2 py-0.5 text-xs text-zinc-200">
            {t("genres." + film.genre)}
          </span>
        </div>

        <p className="mt-3 text-sm text-zinc-400">
          {film.realisateur} - {film.annee} - {film.duree} min
        </p>

        {film.dateSortie && (
          <p className="mt-1 text-sm text-zinc-400">
            {t("detail.sortiLe", {
              date: format.dateTime(film.dateSortie, {
                year: "numeric",
                month: "long",
                day: "numeric",
                timeZone: "UTC",
              }),
            })}
          </p>
        )}

        <p className="mt-3 font-medium text-white">{texteMoyenne}</p>

        <div className="mt-4 flex flex-wrap gap-3">
          <Link
            href={`/films/${film.id}/modifier`}
            className="rounded-lg bg-blue-600 px-3 py-1.5 text-sm font-medium text-white transition duration-300 hover:bg-blue-700 active:scale-95"
          >
            {t("detail.modifier")}
          </Link>

          <form action={supprimerAvecId}>
            <button
              type="submit"
              className="rounded-lg bg-red-600 px-3 py-1.5 text-sm font-medium text-white transition duration-300 hover:bg-red-700 active:scale-95"
            >
              {t("detail.supprimer")}
            </button>
          </form>
        </div>
      </div>

      <div className="mt-8 mb-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="text-lg font-semibold text-white">
          {t("detail.nbCritiques", { nombre: film.critiques.length })}
        </h2>
        <Link
          href={`/films/${film.id}/critique`}
          className="rounded-lg border border-zinc-700 px-3 py-1.5 text-center text-sm text-white transition hover:bg-zinc-800"
        >
          {t("detail.ajouterCritique")}
        </Link>
      </div>

      {film.critiques.length === 0 && (
        <p className="text-sm text-zinc-400">{t("detail.aucuneCritique")}</p>
      )}

      <div className="flex flex-col gap-3">
        {film.critiques.map((c) => (
          <CarteCritique key={c.id} critique={c} />
        ))}
      </div>
    </div>
  );
}

export default function FilmDetailPage({ params }: DetailsProps) {
  const t = useTranslations();
  return (
    <main className="mx-auto w-full max-w-3xl p-4 md:p-8">
      <BoutonRetour href="/films" texte={t("detail.retour")} />

      <Suspense
        //animate, emprunté de Claude
        fallback={<p className="mt-6 animate-pulse text-zinc-400">{t("detail.chargement")}</p>}
      >
        <DetailsFilm params={params} />
      </Suspense>
    </main>
  );
}
