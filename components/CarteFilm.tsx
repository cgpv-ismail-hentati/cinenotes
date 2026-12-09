import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import { supprimerFilm } from "@/app/actions/film.actions";

interface Critique {
  note: number;
}

interface Film {
  id: number;
  titre: string;
  realisateur: string;
  genre: string;
  annee: number;
  duree: number;
  critiques: Critique[];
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

export default function CarteFilm({ film }: { film: Film }) {
  const t = useTranslations();
  const supprimerAvecId = supprimerFilm.bind(null, film.id);

  let texteMoyenne = t("detail.aucuneNote");
  if (film.critiques.length > 0) {
    texteMoyenne = t("detail.moyenne", { moyenne: calculerMoyenne(film.critiques).toFixed(1) });
  }

  return (
    <div>
      <Link
        href={`/films/${film.id}`}
        className="group block rounded-xl border border-zinc-800 bg-zinc-900 p-5 transition duration-300 hover:-translate-y-1 hover:border-zinc-600"
      >
        <div className="flex items-start justify-between gap-3">
          <h2 className="text-lg font-semibold text-white group-hover:underline">{film.titre}</h2>
          <span className="shrink-0 rounded-full bg-zinc-800 px-2 py-0.5 text-xs text-zinc-200">
            {t("genres." + film.genre)}
          </span>
        </div>

        <p className="mt-2 text-sm text-zinc-400">{film.realisateur}</p>
        <p className="mt-2 text-sm text-zinc-400">
          {film.annee} · {film.duree} min
        </p>
        <p className="mt-3 text-sm font-medium text-white">{texteMoyenne}</p>
      </Link>

      <div className="mt-4 flex justify-end border-t border-zinc-800 pt-3">
        <form action={supprimerAvecId}>
          <button
            type="submit"
            className="rounded-lg bg-red-600 px-3 py-1.5 text-sm font-medium text-white transition duration-300 hover:bg-red-700 active:scale-95"
          >
            {t("carteFilm.supprimer")}
          </button>
        </form>
      </div>
    </div>
  );
}
