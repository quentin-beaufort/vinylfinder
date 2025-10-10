# 🎵 Vinyl Finder

Une application Next.js pour rechercher des vinyles sur Discogs et sauvegarder vos favoris.

## 🚀 Fonctionnalités

- **Recherche avancée** : Cherchez des vinyles, artistes ou labels via l'API Discogs
- **Pagination complète** : Naviguez à travers tous les résultats avec une interface intuitive
- **Résultats détaillés** : Affichez les pochettes, noms, années, genres, et plus
- **Page détail complète** : Consultez la tracklist complète et les informations de pressage
- **Authentification** : Création de compte et connexion avec email/mot de passe
- **Système de favoris** : Sauvegardez vos vinyles préférés (par utilisateur)
- **Interface moderne** : Design responsive avec Tailwind CSS et mode sombre

## 📋 Prérequis

- Node.js 18+ 
- PostgreSQL (ou tout autre base de données compatible avec Prisma)
- Compte Discogs (optionnel mais recommandé pour obtenir un token API)

## 🛠️ Installation

1. **Cloner le projet**
```bash
git clone <votre-repo>
cd m2-nextjs-project
```

2. **Installer les dépendances**
```bash
npm install
```

3. **Configurer les variables d'environnement**
```bash
cp .env.example .env
```

Puis éditer `.env` avec vos informations :
```env
DATABASE_URL="postgresql://user:password@localhost:5432/vinylfinder?schema=public"
DISCOGS_API_KEY="votre_consumer_key"
DISCOGS_API_SECRET="votre_consumer_secret"
DISCOGS_USER_AGENT="VinylFinder/1.0 +https://votre-site.com"
NEXTAUTH_SECRET="votre_secret_32_caracteres_minimum"
NEXTAUTH_URL="http://localhost:3000"
```

**Générer NEXTAUTH_SECRET :**
```bash
openssl rand -base64 32
```

Pour obtenir vos clés API Discogs :
- Allez sur https://www.discogs.com/settings/developers
- Cliquez sur "Create an App"
- Remplissez les informations de votre application
- Récupérez votre Consumer Key et Consumer Secret
- Ajoutez-les dans votre fichier `.env`

4. **Initialiser la base de données**
```bash
npx prisma generate
npx prisma db push
```

5. **Lancer le serveur de développement**
```bash
npm run dev
```

Ouvrez [http://localhost:3000](http://localhost:3000) dans votre navigateur.

## 🎯 Utilisation

### 1. Créer un compte

1. Cliquez sur "Inscription" dans la navigation
2. Remplissez le formulaire (nom optionnel, email, mot de passe)
3. Vous serez automatiquement connecté après l'inscription

### 2. Se connecter

1. Cliquez sur "Connexion" dans la navigation
2. Entrez votre email et mot de passe
3. Accédez à vos favoris personnels

### 3. Rechercher des vinyles

1. Sur la page d'accueil, entrez un nom d'artiste, d'album ou de label
2. Sélectionnez le type de recherche (Vinyles, Artistes ou Labels)
3. Cliquez sur "Rechercher"
4. Parcourez les résultats avec les pochettes et informations

### 4. Voir les détails

1. Cliquez sur n'importe quel vinyle dans les résultats
2. Consultez la tracklist complète, les formats, labels, etc.
3. Utilisez le bouton "Ajouter aux favoris" (nécessite connexion)

### 5. Gérer vos favoris

1. Accédez à la page "Favoris" via la navigation (nécessite connexion)
2. Consultez tous vos vinyles sauvegardés
3. Survolez un vinyle et cliquez sur ✕ pour le retirer
4. Vos favoris sont isolés - d'autres utilisateurs ne peuvent pas les voir

## 🔧 Scripts disponibles

- `npm run dev` - Démarre le serveur de développement
- `npm run build` - Compile l'application pour la production
- `npm start` - Démarre le serveur de production
- `npm run lint` - Vérifie le code avec Biome
- `npm run format` - Formate le code avec Biome

## 🗄️ Base de données

Le projet utilise Prisma avec PostgreSQL. Le modèle `Vinyl` stocke :
- ID Discogs unique
- Titre, artiste, année
- Genre, style, pays
- Image de couverture
- Label, format
- Tracklist complète (JSON)
- Notes

Pour voir vos données en mode visuel :
```bash
npx prisma studio
```

## 🌐 API Discogs

L'application utilise l'API publique de Discogs avec authentification OAuth. Sans authentification, vous êtes limité à 25 requêtes par minute. Avec une clé API, vous pouvez faire jusqu'à 60 requêtes par minute.

### Configuration OAuth
L'authentification se fait via Consumer Key et Consumer Secret :
```env
DISCOGS_API_KEY="votre_consumer_key"
DISCOGS_API_SECRET="votre_consumer_secret"
```

### Endpoints utilisés :
- `/database/search` - Recherche globale
- `/releases/{id}` - Détails d'un release
- `/artists/{id}` - Infos d'un artiste
- `/artists/{id}/releases` - Releases d'un artiste

Documentation complète : https://www.discogs.com/developers

## 📧 Contact

Quentin Beaufort - YNOV M2 2025/2026 - quentin.beaufort@ynov.com
