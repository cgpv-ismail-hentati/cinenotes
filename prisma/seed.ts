import { PrismaClient } from "../generated/prisma/client";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";

const adapter = new PrismaMariaDb(process.env.DATABASE_URL!);

const prisma = new PrismaClient({ adapter });

async function main() {
  console.log("Création des données de la BD");
  console.log("suppression des données avant insertion");
  await prisma.critique.deleteMany();
  await prisma.film.deleteMany();
  console.log("Insertion des données");

  // donner générée par IA
  const film1 = await prisma.film.create({
    data: {
      titre: "The Fast and the Furious",
      realisateur: "Rob Cohen",
      genre: "Action",
      annee: 2001,
      duree: 106,
      dateSortie: new Date("2001-06-22"),
    },
  });

  const film2 = await prisma.film.create({
    data: {
      titre: "Furious 7",
      realisateur: "James Wan",
      genre: "Action",
      annee: 2015,
      duree: 137,
      dateSortie: new Date("2015-04-03"),
    },
  });

  await prisma.film.create({
    data: {
      titre: "Cars",
      realisateur: "John Lasseter",
      genre: "Animation",
      annee: 2006,
      duree: 117,
      dateSortie: new Date("2006-06-09"),
    },
  });

  const film4 = await prisma.film.create({
    data: {
      titre: "Cars 2",
      realisateur: "John Lasseter",
      genre: "Animation",
      annee: 2011,
      duree: 106,
      dateSortie: new Date("2011-06-24"),
    },
  });

  const film5 = await prisma.film.create({
    data: {
      titre: "Fast Five",
      realisateur: "Justin Lin",
      genre: "Action",
      annee: 2011,
      duree: 130,
      dateSortie: new Date("2011-04-29"),
    },
  });

  await prisma.critique.createMany({
    data: [
      {
        auteur: "Marc Tremblay",
        note: 8,
        commentaire: "Un classique, les courses de nuit sont mémorables.",
        dateVisionnement: new Date("2026-03-14"),
        filmId: film1.id,
      },
      {
        auteur: "Julie Gagnon",
        note: 10,
        commentaire: "Un bel hommage à Paul Walker, la fin est émouvante.",
        dateVisionnement: new Date("2026-05-01"),
        filmId: film2.id,
      },
      {
        auteur: "Sophie Lavoie",
        note: 5,
        commentaire: "De belles cascades, mais une histoire trop compliquée.",
        dateVisionnement: new Date("2026-05-08"),
        filmId: film2.id,
      },
      {
        auteur: "Émilie Roy",
        note: 2,
        commentaire: "Le pire film de Pixar, l'histoire d'espion ne marche pas.",
        dateVisionnement: new Date("2026-07-05"),
        filmId: film4.id,
      },
      {
        auteur: "Simon Côté",
        note: 9,
        commentaire: "Le meilleur de la série, le braquage final est incroyable.",
        dateVisionnement: new Date("2026-08-19"),
        filmId: film5.id,
      },
    ],
  });

  console.log("Données de seed insérées avec succès!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
