"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

interface ResultAction {
  erreur?: string;
  succes?: boolean;
}

export async function creerFilm(
  etatPrecedent: ResultAction,
  formData: FormData,
): Promise<ResultAction> {
  const titre = formData.get("titre") as string;
  const realisateur = formData.get("realisateur") as string;
  const genre = formData.get("genre") as string;
  const annee = parseInt(formData.get("annee") as string);
  const duree = parseInt(formData.get("duree") as string);
  const texteDate = formData.get("dateSortie") as string;

  if (!titre || titre.trim().length < 2 || titre.trim().length > 200) {
    return { erreur: "erreurs.titre" };
  }

  if (!realisateur || realisateur.trim().length < 2 || realisateur.trim().length > 100) {
    return { erreur: "erreurs.realisateur" };
  }

  const listGenre = ["Action", "Animation", "Comédie", "Drame", "Horreur", "Science-fiction"];
  if (!listGenre.includes(genre)) {
    return { erreur: "erreurs.genre" };
  }

  if (isNaN(annee) || annee < 1888 || annee > 2026) {
    return { erreur: "erreurs.annee" };
  }

  if (isNaN(duree) || duree < 1 || duree > 200) {
    return { erreur: "erreurs.duree" };
  }

  let dateSortie: Date | null = null;
  if (texteDate) {
    dateSortie = new Date(texteDate);
    if (isNaN(dateSortie.getTime())) {
      return { erreur: "erreurs.dateSortie" };
    }
  }

  await prisma.film.create({
    data: { titre, realisateur, genre, annee, duree, dateSortie },
  });

  revalidatePath("/", "layout");
  return { succes: true };
}

export async function modifierFilm(
  id: number,
  etatPrecedent: ResultAction,
  formData: FormData,
): Promise<ResultAction> {
  const titre = formData.get("titre") as string;
  const realisateur = formData.get("realisateur") as string;
  const genre = formData.get("genre") as string;
  const annee = parseInt(formData.get("annee") as string);
  const duree = parseInt(formData.get("duree") as string);
  const texteDate = formData.get("dateSortie") as string;

  if (!titre || titre.trim().length < 2 || titre.trim().length > 200) {
    return { erreur: "erreurs.titre" };
  }

  if (!realisateur || realisateur.trim().length < 2 || realisateur.trim().length > 100) {
    return { erreur: "erreurs.realisateur" };
  }

  const listGenre = ["Action", "Animation", "Comédie", "Drame", "Horreur", "Science-fiction"];
  if (!listGenre.includes(genre)) {
    return { erreur: "erreurs.genre" };
  }

  if (isNaN(annee) || annee < 1888 || annee > 2026) {
    return { erreur: "erreurs.annee" };
  }

  if (isNaN(duree) || duree < 1 || duree > 200) {
    return { erreur: "erreurs.duree" };
  }

  let dateSortie: Date | null = null;
  if (texteDate) {
    dateSortie = new Date(texteDate);
    if (isNaN(dateSortie.getTime())) {
      return { erreur: "erreurs.dateSortie" };
    }
  }

  await prisma.film.update({
    where: { id: id },
    data: {
      titre: titre,
      realisateur: realisateur,
      genre: genre,
      annee: annee,
      duree: duree,
      dateSortie: dateSortie,
    },
  });

  revalidatePath("/", "layout");
  redirect(`/films/${id}`);
}

export async function supprimerFilm(id: number) {
  await prisma.critique.deleteMany({
    where: { filmId: id },
  });

  await prisma.film.delete({
    where: { id },
  });

  revalidatePath("/", "layout");
  redirect("/films");
}

export async function creerCritique(
  filmId: number,
  etatPrecedent: ResultAction,
  formData: FormData,
): Promise<ResultAction> {
  const auteur = formData.get("auteur") as string;
  const note = parseInt(formData.get("note") as string);
  const commentaire = formData.get("commentaire") as string;
  const texteDate = formData.get("dateVisionnement") as string;

  if (!auteur || auteur.trim().length < 2 || auteur.trim().length > 100) {
    return { erreur: "erreursCritique.auteur" };
  }

  if (isNaN(note) || note < 1 || note > 10) {
    return { erreur: "erreursCritique.note" };
  }

  if (commentaire && commentaire.length > 500) {
    return { erreur: "erreursCritique.commentaire" };
  }

  if (!texteDate) {
    return { erreur: "erreursCritique.dateRequise" };
  }
  const dateVisionnement = new Date(texteDate);
  if (isNaN(dateVisionnement.getTime())) {
    return { erreur: "erreursCritique.dateInvalide" };
  }
  if (dateVisionnement > new Date()) {
    return { erreur: "erreursCritique.dateFuture" };
  }

  const film = await prisma.film.findUnique({
    where: { id: filmId },
  });
  if (!film) {
    return { erreur: "erreursCritique.film" };
  }
  let texteCommentaire: string | null = null;
  if (commentaire && commentaire.trim().length > 0) {
    texteCommentaire = commentaire.trim();
  }

  await prisma.critique.create({
    data: {
      auteur,
      note,
      commentaire: texteCommentaire,
      dateVisionnement,
      filmId,
    },
  });

  revalidatePath("/", "layout");
  redirect(`/films/${filmId}`);
}

export async function supprimerCritique(id: number) {
  await prisma.critique.delete({
    where: { id },
  });

  revalidatePath("/", "layout");
}
