# CinéNotes

Application Next.js pour gérer des films et leurs critiques, en français et en anglais.

## Procédure d'installation

1. Cloner le dépôt :
   ```bash
   git clone https://github.com/cgpv-ismail-hentati/cinenotes.git
   cd cinenotes
   ```
2. Installer les dépendances :
   ```bash
   npm install
   ```
3. Démarrer MySQL (AMPPS).
4. Copier le fichier `.env.modele` en `.env`, puis mettre son mot de passe MySQL.
5. Créer la base de données et les tables :
   ```bash
   npx prisma migrate dev
   ```
6. Générer le client Prisma :
   ```bash
   npx prisma generate
   ```
7. Insérer les données de départ :
   ```bash
   npx prisma db seed
   ```
8. Lancer le projet :
   ```bash
   npm run dev
   ```
9. Ouvrir http://localhost:3000

README généré par Claude