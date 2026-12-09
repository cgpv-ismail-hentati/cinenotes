-- CreateTable
CREATE TABLE `Film` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `titre` VARCHAR(200) NOT NULL,
    `realisateur` VARCHAR(100) NOT NULL,
    `genre` VARCHAR(50) NOT NULL,
    `annee` INTEGER NOT NULL,
    `duree` INTEGER NOT NULL,
    `dateSortie` DATE NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Critique` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `auteur` VARCHAR(100) NOT NULL,
    `note` INTEGER NOT NULL,
    `commentaire` VARCHAR(500) NULL,
    `dateVisionnement` DATE NOT NULL,
    `filmId` INTEGER NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `Critique` ADD CONSTRAINT `Critique_filmId_fkey` FOREIGN KEY (`filmId`) REFERENCES `Film`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
