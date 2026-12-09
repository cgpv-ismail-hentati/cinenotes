import BoutonRetour from "@/components/BoutonRetour";
import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { useTranslations } from "next-intl";
import { Film } from "@/generated/prisma/client";
import FormulaireCritique from "./FormCritique";

interface CritiqueProps {
  params: Promise<{ id: string }>;
}

async function ChargerFilm({ params }: CritiqueProps) {
  "use cache";
  const { id } = await params;

  const film = await prisma.film.findUnique({
    where: { id: Number(id) },
  });

  if (!film) {
    notFound();
  }

  return <AffichageCritique film={film} />;
}

function AffichageCritique({ film }: { film: Film }) {
  const t = useTranslations();

  return (
    <div>
      <BoutonRetour href={`/films/${film.id}`} texte={t("critique.retour")} />
      <h1 className="mt-4 mb-6 text-3xl font-bold text-white">
        {t("critique.titre", { titre: film.titre })}
      </h1>
      <FormulaireCritique filmId={film.id} />
    </div>
  );
}

export default function CritiquePage({ params }: CritiqueProps) {
  const t = useTranslations();

  return (
    <main className="mx-auto w-full max-w-xl p-4 md:p-8">
      <Suspense fallback={<p className="text-zinc-400">{t("critique.chargement")}</p>}>
        <ChargerFilm params={params} />
      </Suspense>
    </main>
  );
}
