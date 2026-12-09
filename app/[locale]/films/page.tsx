import BoutonRetour from "@/components/BoutonRetour";
import CarteFilm from "@/components/CarteFilm";
import { prisma } from "@/lib/prisma";
import { useTranslations } from "next-intl";
import { Critique, Film } from "@/generated/prisma/client";

export default async function FilmsPage() {
  "use cache";
  const films = await prisma.film.findMany({
    include: { critiques: true },
    orderBy: { titre: "asc" },
  });

  return <ListeFilms films={films} />;
}

function ListeFilms({ films }: { films: (Film & { critiques: Critique[] })[] }) {
  const t = useTranslations();

  return (
    <main className="mx-auto w-full max-w-5xl p-4 md:p-8">
      <BoutonRetour href="/" texte={t("films.retour")} />
      <h1 className="mt-4 text-3xl font-bold text-white">{t("films.titre")}</h1>
      <h2 className="mb-8 text-sm text-zinc-400">{t("films.nbFilms", { nombre: films.length })}</h2>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {films.map((f) => (
          <CarteFilm key={f.id} film={f} />
        ))}
      </div>
    </main>
  );
}
