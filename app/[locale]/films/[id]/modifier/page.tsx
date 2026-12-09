import BoutonRetour from "@/components/BoutonRetour";
import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import FormulaireModifier from "./FormModifier";
import { useTranslations } from "next-intl";
import { Film } from "@/generated/prisma/client";

interface ModifierProps {
  params: Promise<{ id: string }>;
}

async function ChargerFilm({ params }: ModifierProps) {
  "use cache";
  const { id } = await params;

  const film = await prisma.film.findUnique({
    where: { id: Number(id) },
  });

  if (!film) {
    notFound();
  }

  return <AffichageModifier film={film} />;
}

function AffichageModifier({ film }: { film: Film }) {
  const t = useTranslations();

  return (
    <div>
      <BoutonRetour href={`/films/${film.id}`} texte={t("modifier.retour")} />
      <h1 className="mt-4 mb-6 text-3xl font-bold text-white">{t("modifier.titre")}</h1>
      <FormulaireModifier film={film} />
    </div>
  );
}

export default function ModifierPage({ params }: ModifierProps) {
  const t = useTranslations();

  return (
    <main className="mx-auto w-full max-w-xl p-4 md:p-8">
      <Suspense fallback={<p className="text-zinc-400">{t("modifier.chargement")}</p>}>
        <ChargerFilm params={params} />
      </Suspense>
    </main>
  );
}
