# Version MySQL — Guide d'installation et de démarrage

Ce projet dispose désormais d'une **base de données MySQL complète** et d'une **API REST Node.js / Express** (`server/`), entièrement connectées au site React (pages publiques + Espace Administration).

---

## 1. Structure ajoutée

- **`database/schema.sql`** : Schéma MySQL (`utf8mb4_unicode_ci`, InnoDB) avec 5 tables :
  - `admin_users` (comptes administrateurs avec mot de passe haché bcrypt)
  - `programs` (catalogue des séminaires, formations courtes et missions conseil)
  - `inscriptions_devis` (inscriptions et demandes de devis avec numéro `DUO-YYYY-XXXX` unique et clé étrangère vers `programs`)
  - `contact_messages` (messages du formulaire de contact)
  - `gallery_photos` (photos de la galerie)
- **`database/seed.sql`** : Données initiales des 9 programmes du catalogue.
- **`server/`** : API REST Express + `mysql2/promise` + authentification JWT.
- **`src/lib/apiConfig.ts` & `src/lib/apiClient.ts`** : Client frontend activé automatiquement lorsque `VITE_API_URL` est défini.

---

## 2. Mise en route rapide

### Étape A — Configurer le serveur API & MySQL
1. Assurez-vous que **MySQL 8.0+** (ou MariaDB 10.4+ via XAMPP / WAMP / Laragon / MySQL Server) est démarré.
2. Copiez `server/.env.example` vers `server/.env` et renseignez vos identifiants MySQL (`DB_HOST`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`) ainsi qu'un `JWT_SECRET` sécurisé.
3. Installez les dépendances du serveur et initialisez la base :
   ```bash
   cd server
   npm install
   npm run db:init
   ```
   > `npm run db:init` crée automatiquement la base `duo_formation`, toutes les tables, le catalogue initial et le compte administrateur défini dans `server/.env` (`ADMIN_EMAIL` / `ADMIN_PASSWORD`).
   *(Vous pouvez aussi importer `database/schema.sql` puis `database/seed.sql` manuellement dans phpMyAdmin ou MySQL Workbench.)*

4. Démarrez l'API MySQL :
   ```bash
   npm run dev
   ```
   L'API écoute par défaut sur `http://localhost:4000` (`/api/health` permet de tester la connexion MySQL).

### Étape B — Connecter le Frontend React à MySQL
1. À la racine du projet, créez `.env` à partir de `.env.example` et activez :
   ```env
   VITE_API_URL=http://localhost:4000/api
   ```
2. Lancez le frontend :
   ```bash
   npm run dev
   ```

---

## 3. Endpoints API disponibles

### Publics
- `GET /api/health` — État de la connexion MySQL
- `GET /api/programs` — Liste du catalogue
- `GET /api/gallery` — Photos de la galerie
- `POST /api/inscriptions` — Enregistrer une inscription / devis (`dossierNumber` généré)
- `POST /api/messages` — Enregistrer un message de contact

### Administration (`Authorization: Bearer <token>`)
- `POST /api/admin/login` — Connexion admin (retourne le JWT)
- `GET /api/admin/me` — Vérification de session
- `GET /api/admin/inscriptions`, `PATCH /api/admin/inscriptions/:id/status`, `DELETE /api/admin/inscriptions/:id`
- `GET /api/admin/messages`, `PATCH /api/admin/messages/:id/status`, `DELETE /api/admin/messages/:id`
- `GET /api/admin/programs`, `PUT /api/admin/programs/:id`, `PUT /api/admin/programs/reorder`, `POST /api/admin/programs/reset`, `DELETE /api/admin/programs/:id`
- `POST /api/admin/gallery`, `DELETE /api/admin/gallery/:id`
